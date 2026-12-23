export const refundStatuses = {
  unfiled: { zh: "尚未申请", en: "Not requested" },
  pending: { zh: "等待回复", en: "Awaiting reply" },
  denied: { zh: "拒绝退款", en: "Denied" },
  partial: { zh: "部分退款", en: "Partially refunded" },
  full: { zh: "全额退款", en: "Fully refunded" },
} as const;

export const refundKinds = {
  account: { zh: "账号停用", en: "Account suspension" },
  subscription: { zh: "订阅或续费", en: "Subscription or renewal" },
  billing: { zh: "扣费争议", en: "Billing dispute" },
  other: { zh: "其他", en: "Other" },
} as const;

export type RefundStatus = keyof typeof refundStatuses;
export type RefundKind = keyof typeof refundKinds;

export function isRefundStatus(value: unknown): value is RefundStatus {
  return typeof value === "string" && Object.hasOwn(refundStatuses, value);
}

export function isRefundKind(value: unknown): value is RefundKind {
  return typeof value === "string" && Object.hasOwn(refundKinds, value);
}

export type RefundEntry = {
  version: number;
  status: RefundStatus;
  refundedCents: number | null;
  body: string;
  createdAt: string;
};

export type RefundCase = {
  id: string;
  author: string;
  kind: RefundKind;
  occurredOn: string;
  requestedCents: number | null;
  updatedAt: string;
  latest: RefundEntry;
};

export type RefundTotals = {
  count: number;
  amountCount: number;
  outstandingCents: number;
};

export function outstandingCents(refund: RefundCase) {
  if (refund.requestedCents === null || refund.latest.refundedCents === null) return null;
  return refund.requestedCents - refund.latest.refundedCents;
}
