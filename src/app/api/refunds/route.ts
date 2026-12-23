import { randomUUID } from "node:crypto";
import { requireUser } from "@/lib/auth";
import { jsonError, readJson, rejectCrossSite } from "@/lib/http";
import { consumeRateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { isRefundKind, isRefundStatus } from "@/lib/refund-ledger";
import { appendRefundEntry, createRefund, getRefund } from "@/lib/refunds";
import { normalizeBody, parseLostCents, validatePostBody } from "@/lib/validate";

export async function POST(request: Request) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;
  const user = await requireUser(request);
  if (user instanceof Response) return user;
  const limited = await consumeRateLimit(`refund:${user.id}`, 12, 10 * 60 * 1000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  const fields = await readJson(request);
  if (!fields || !isRefundStatus(fields.status)) return jsonError("请选择退款状态", 400);
  const body = normalizeBody(fields.body);
  const bodyError = validatePostBody(body);
  if (bodyError) return jsonError(body.length < 2 ? "请填写具体经过" : bodyError, 400);

  const editing = fields.id !== undefined;
  if (editing && (typeof fields.id !== "string" || fields.id.length > 40)) return jsonError("记录不存在", 404);
  const current = typeof fields.id === "string" ? await getRefund(fields.id, user.id) : null;
  if (editing && !current?.mine) return jsonError("记录不存在或无权更新", 404);
  for (const amount of [fields.requestedUsd, fields.refundedUsd]) {
    if (amount != null && typeof amount !== "string" && typeof amount !== "number") {
      return jsonError("请填写有效的美元金额", 400);
    }
  }
  const requested = parseLostCents(fields.requestedUsd);
  if (!current && requested.error) return jsonError(requested.error, 400);
  const requestedCents = current ? current.refund.requestedCents : requested.cents;

  let refundedCents = requestedCents === null ? null : current?.refund.latest.refundedCents ?? 0;
  if (fields.status === "full") refundedCents = requestedCents;
  if (fields.status === "partial" && requestedCents !== null) {
    const refunded = parseLostCents(fields.refundedUsd);
    if (refunded.error || refunded.cents === null || refunded.cents >= requestedCents) {
      return jsonError("累计已退金额须大于 0 且小于申请退款金额", 400);
    }
    refundedCents = refunded.cents;
  }

  const entry = { status: fields.status, refundedCents, body };
  if (current) {
    const version = current.refund.latest.version;
    if (fields.version !== version || !await appendRefundEntry(current.refund.id, user.id, version, entry)) {
      return jsonError("这条记录已有新进展，请刷新后再追加", 409);
    }
    return Response.json({ id: current.refund.id });
  }

  const { kind, occurredOn } = fields;
  if (!isRefundKind(kind) || typeof occurredOn !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(occurredOn)) {
    return jsonError("请填写问题类型与发生日期", 400);
  }
  const date = new Date(occurredOn);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== occurredOn || occurredOn.startsWith("0000")) {
    return jsonError("发生日期无效", 400);
  }
  const submissionId = fields.submissionId ?? randomUUID();
  if (typeof submissionId !== "string" || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(submissionId)) {
    return jsonError("登记请求编号无效", 400);
  }
  const id = await createRefund({ ...entry, id: submissionId, userId: user.id, kind, occurredOn, requestedCents });
  if (id === null) return jsonError("登记请求编号已被使用", 409);
  return Response.json({ id }, { status: 201 });
}
