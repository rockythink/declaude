import "server-only";

import { sql, sqlOne, withTx } from "./db";
import type { RefundCase, RefundEntry, RefundKind, RefundStatus, RefundTotals } from "./refund-ledger";

export const refundPageSize = 20;

const refundSelect = `
  select c.id, u.username as author, c.kind, c.occurred_on::text as "occurredOn",
         c.requested_cents as "requestedCents", c.updated_at::text as "updatedAt",
         json_build_object('version', e.version, 'status', e.status,
           'refundedCents', e.refunded_cents, 'body', e.body, 'createdAt', e.created_at) as latest
  from refund_cases c
  join refund_entries e on e.case_id = c.id and e.version = c.version
  join users u on u.id = c.user_id
`;

export async function listRefunds({ kind = null, status = null, page = 1, limit = refundPageSize }: {
  kind?: RefundKind | null;
  status?: RefundStatus | null;
  page?: number;
  limit?: number;
} = {}) {
  return sql<RefundCase>(
    `${refundSelect}
      where ($1::text is null or c.kind = $1) and ($2::text is null or e.status = $2)
      order by c.updated_at desc, c.id desc limit $3 offset $4`,
    [kind, status, limit + 1, (page - 1) * limit],
  );
}

export async function getRefundTotals(): Promise<RefundTotals> {
  const row = await sqlOne<{ count: number; amountCount: number; outstanding: string }>(`
    select count(*)::int as count,
           count(c.requested_cents)::int as "amountCount",
           coalesce(sum(c.requested_cents - e.refunded_cents), 0)::text as outstanding
    from refund_cases c join refund_entries e on e.case_id = c.id and e.version = c.version
  `);
  return { count: row?.count ?? 0, amountCount: row?.amountCount ?? 0, outstandingCents: Number(row?.outstanding ?? 0) };
}

export async function listRefundSitemapEntries() {
  return sql<{ id: string; updatedAt: string }>(
    `select id, updated_at::text as "updatedAt" from refund_cases order by updated_at desc limit 5000`,
  );
}

export async function getRefund(id: string, viewerId: string | null) {
  // Read the current snapshot and its history together so a concurrent update
  // cannot show an entry newer than the page's status or outstanding balance.
  return sqlOne<{ refund: RefundCase; entries: RefundEntry[]; mine: boolean }>(`
    select row_to_json(record) as refund, coalesce(c.user_id = $2, false) as mine,
           (select json_agg(json_build_object('version', h.version, 'status', h.status,
             'refundedCents', h.refunded_cents, 'body', h.body, 'createdAt', h.created_at) order by h.version)
            from refund_entries h where h.case_id = c.id) as entries
    from (${refundSelect} where c.id = $1) record
    join refund_cases c on c.id = record.id
  `, [id, viewerId]);
}

type Entry = Pick<RefundEntry, "status" | "refundedCents" | "body">;

export async function createRefund(input: Entry & {
  id: string;
  userId: string;
  kind: RefundKind;
  occurredOn: string;
  requestedCents: number | null;
}) {
  const { id } = input;
  return withTx(async (query) => {
    const inserted = await query<{ id: string }>(
      `insert into refund_cases (id, user_id, kind, occurred_on, requested_cents)
       values ($1, $2, $3, $4, $5) on conflict (id) do nothing returning id`,
      [id, input.userId, input.kind, input.occurredOn, input.requestedCents],
    );
    if (inserted.length === 0) {
      const existing = await query<{ id: string }>(
        "select id from refund_cases where id = $1 and user_id = $2", [id, input.userId],
      );
      return existing[0]?.id ?? null;
    }
    await query(
      "insert into refund_entries (case_id, version, status, refunded_cents, body) values ($1, 1, $2, $3, $4)",
      [id, input.status, input.refundedCents, input.body],
    );
    return id;
  });
}

export async function appendRefundEntry(id: string, userId: string, version: number, entry: Entry) {
  const rows = await sql<{ case_id: string }>(`
    with updated as (
      update refund_cases set version = version + 1, updated_at = now()
      where id = $1 and user_id = $2 and version = $3
      returning id, version, updated_at
    )
    insert into refund_entries (case_id, version, status, refunded_cents, body, created_at)
    select id, version, $4, $5, $6, updated_at from updated returning case_id
  `, [id, userId, version, entry.status, entry.refundedCents, entry.body]);
  return rows.length === 1;
}
