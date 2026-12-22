import "server-only";

import { randomUUID } from "node:crypto";
import { sql, sqlOne } from "./db";

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const hops = forwarded
      .split(",")
      .map((hop) => hop.trim())
      .filter(Boolean);
    const trusted = hops[hops.length - 1];
    if (trusted) return trusted.slice(0, 64);
  }
  const real = request.headers.get("x-real-ip")?.trim();
  if (real) return real.slice(0, 64);
  return "unknown";
}

export async function consumeRateLimit(
  bucket: string,
  limit: number,
  windowMs: number,
): Promise<{ ok: true } | { ok: false; retryAfterSec: number }> {
  const since = new Date(Date.now() - windowMs).toISOString();
  await sql(`delete from rate_events where created_at < $1`, [
    new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  ]);
  const row = await sqlOne<{ count: string | number }>(
    `select count(*)::int as count from rate_events where bucket = $1 and created_at >= $2`,
    [bucket, since],
  );
  const count = Number(row?.count ?? 0);
  if (count >= limit) {
    return { ok: false, retryAfterSec: Math.ceil(windowMs / 1000) };
  }
  await sql(`insert into rate_events (id, bucket) values ($1, $2)`, [randomUUID(), bucket]);
  return { ok: true };
}

export function rateLimitResponse(retryAfterSec: number): Response {
  return Response.json(
    { error: "操作太频繁，请稍后再试" },
    { status: 429, headers: { "retry-after": String(retryAfterSec) } },
  );
}
