import "server-only";

import { randomUUID } from "node:crypto";
import { LIMITS, TAGS, type ReactionKind, type Tag } from "./constants";
import { sql, sqlOne, withTx } from "./db";
import { applyStatsBaseline } from "./stats-baseline";
import type { FeedSort, LossBucket, PostCard, ReplyCard, Stats, TagCount } from "./types";

export type { FeedSort, PostCard, ReplyCard };

type PostRow = {
  id: string;
  body: string;
  tag: string | null;
  upvote_count: number;
  reply_count: number;
  is_pinned: boolean;
  created_at: string | Date;
  username: string;
  user_id: string;
  upvoted: boolean | null;
  lost_cents: number | null;
  unused_days: number | null;
};

type ReplyRow = {
  id: string;
  body: string;
  created_at: string | Date;
  username: string;
  user_id: string;
};

function toIso(value: string | Date): string {
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function mapPost(row: PostRow, viewerId: string | null): PostCard {
  return {
    id: row.id,
    body: row.body,
    tag: row.tag,
    upvoteCount: Number(row.upvote_count),
    replyCount: Number(row.reply_count),
    createdAt: toIso(row.created_at),
    pinned: Boolean(row.is_pinned),
    author: row.username,
    authorId: row.user_id,
    mine: Boolean(viewerId && viewerId === row.user_id),
    upvoted: Boolean(row.upvoted),
    reactions: {},
    myReactions: [],
    lostCents: row.lost_cents == null ? null : Number(row.lost_cents),
    unusedDays: row.unused_days == null ? null : Number(row.unused_days),
  };
}

async function attachReactions(posts: PostCard[], viewerId: string | null): Promise<PostCard[]> {
  if (posts.length === 0) return posts;
  const ids = posts.map((post) => post.id);
  const placeholders = ids.map((_, index) => `$${index + 1}`).join(", ");
  const rows = await sql<{ post_id: string; kind: string; user_id: string }>(
    `select post_id, kind, user_id from reactions where post_id in (${placeholders})`,
    ids,
  );
  const byPost = new Map<string, PostCard>();
  for (const post of posts) byPost.set(post.id, post);
  for (const row of rows) {
    const post = byPost.get(row.post_id);
    if (!post) continue;
    post.reactions[row.kind] = (post.reactions[row.kind] ?? 0) + 1;
    if (viewerId && row.user_id === viewerId) post.myReactions.push(row.kind);
  }
  return posts;
}

export async function getStats(): Promise<Stats> {
  const row = await sqlOne<{
    users: number;
    posts: number;
    upvotes: number;
    banned_posts: number;
    refund_posts: number;
    reactions: number;
    lost_cents: number;
    victims: number;
  }>(
    `select
       (select count(*)::int from users where is_system = false) as users,
       (select count(*)::int from posts where is_pinned = false) as posts,
       (select count(*)::int from upvotes) as upvotes,
       (select count(*)::int from posts where tag in ('无故封号', '封号不退钱')) as banned_posts,
       (select count(*)::int from posts where tag in ('拒不退款', '封号不退钱')) as refund_posts,
       (select count(*)::int from reactions) as reactions,
       (select least(coalesce(sum(lost_cents), 0), 2000000000)::bigint from posts where lost_cents is not null) as lost_cents,
       (select count(distinct user_id)::int from posts
          where is_pinned = false and (lost_cents is not null or tag = '封号不退钱')) as victims`,
  );
  const tagRows = await sql<{ tag: string; count: number }>(
    `select tag, count(*)::int as count
     from posts
     where is_pinned = false and tag is not null
     group by tag`,
  );
  const bucketRows = await sql<{ bucket: number; count: number; cents: number }>(
    `select
       case
         when lost_cents < 5000 then 0
         when lost_cents < 10000 then 1
         when lost_cents < 25000 then 2
         when lost_cents < 50000 then 3
         else 4
       end as bucket,
       count(*)::int as count,
       least(coalesce(sum(lost_cents), 0), 2000000000)::bigint as cents
     from posts
     where lost_cents is not null
     group by 1`,
  );
  const since = new Date();
  since.setUTCHours(0, 0, 0, 0);
  since.setUTCDate(since.getUTCDate() - 6);
  const sparkRows = await sql<{ day: string; cents: number }>(
    `select to_char(created_at at time zone 'utc', 'YYYY-MM-DD') as day,
            least(coalesce(sum(lost_cents), 0), 2000000000)::bigint as cents
     from posts
     where is_pinned = false and lost_cents is not null and created_at >= $1
     group by 1`,
    [since.toISOString()],
  );

  return applyStatsBaseline({
    users: Number(row?.users ?? 0),
    posts: Number(row?.posts ?? 0),
    upvotes: Number(row?.upvotes ?? 0),
    bannedPosts: Number(row?.banned_posts ?? 0),
    refundPosts: Number(row?.refund_posts ?? 0),
    reactions: Number(row?.reactions ?? 0),
    lostCents: Math.min(2_000_000_000, Number(row?.lost_cents ?? 0)),
    victims: Number(row?.victims ?? 0),
    tagCounts: countTags(tagRows),
    lossBuckets: bucketLosses(bucketRows),
    spark: sparkDays(sparkRows, since),
  });
}

function countTags(rows: { tag: string; count: number }[]): TagCount[] {
  const counts = new Map(rows.map((row) => [row.tag, Number(row.count)]));
  return TAGS.map((tag) => ({ tag, count: counts.get(tag) ?? 0 }));
}

function bucketLosses(rows: { bucket: number; count: number; cents: number }[]): LossBucket[] {
  const buckets: LossBucket[] = [
    { label: "<$50", count: 0, cents: 0 },
    { label: "$50–99", count: 0, cents: 0 },
    { label: "$100–249", count: 0, cents: 0 },
    { label: "$250–499", count: 0, cents: 0 },
    { label: "$500+", count: 0, cents: 0 },
  ];
  for (const row of rows) {
    const bucket = buckets[Number(row.bucket)];
    if (!bucket) continue;
    bucket.count = Number(row.count);
    bucket.cents = Number(row.cents);
  }
  return buckets;
}

function sparkDays(rows: { day: string; cents: number }[], since: Date): number[] {
  const counts = new Map(rows.map((row) => [row.day, Number(row.cents)]));
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(since);
    day.setUTCDate(since.getUTCDate() + index);
    return counts.get(day.toISOString().slice(0, 10)) ?? 0;
  });
}

export async function listPosts(input: {
  tag: Tag | null;
  sort: FeedSort;
  viewerId: string | null;
  offset?: number;
}): Promise<PostCard[]> {
  const offset = Math.max(0, input.offset ?? 0);
  const order =
    input.sort === "top"
      ? "p.is_pinned desc, p.upvote_count desc, p.created_at desc"
      : "p.is_pinned desc, p.created_at desc";
  const params: unknown[] = [input.viewerId, LIMITS.feedPageSize, offset];
  let tagClause = "";
  if (input.tag) {
    params.push(input.tag);
    tagClause = `and p.tag = $4`;
  }
  const rows = await sql<PostRow>(
    `select p.id, p.body, p.tag, p.upvote_count, p.reply_count, p.is_pinned, p.created_at,
            p.lost_cents, p.unused_days,
            u.username, u.id as user_id,
            case when $1::text is null then false
                 else exists(select 1 from upvotes v where v.post_id = p.id and v.user_id = $1)
            end as upvoted
     from posts p
     join users u on u.id = p.user_id
     where 1=1 ${tagClause}
     order by ${order}
     limit $2 offset $3`,
    params,
  );
  return attachReactions(
    rows.map((row) => mapPost(row, input.viewerId)),
    input.viewerId,
  );
}

export async function listPostSitemapEntries() {
  return sql<{ id: string; createdAt: string }>(
    `select id, created_at::text as "createdAt" from posts where is_pinned = false order by created_at desc limit 5000`,
  );
}

export async function getPost(id: string, viewerId: string | null): Promise<PostCard | null> {
  const row = await sqlOne<PostRow>(
    `select p.id, p.body, p.tag, p.upvote_count, p.reply_count, p.is_pinned, p.created_at,
            p.lost_cents, p.unused_days,
            u.username, u.id as user_id,
            case when $2::text is null then false
                 else exists(select 1 from upvotes v where v.post_id = p.id and v.user_id = $2)
            end as upvoted
     from posts p
     join users u on u.id = p.user_id
     where p.id = $1`,
    [id, viewerId],
  );
  if (!row) return null;
  const [post] = await attachReactions([mapPost(row, viewerId)], viewerId);
  return post ?? null;
}

export async function listReplies(postId: string, viewerId: string | null): Promise<ReplyCard[]> {
  const rows = await sql<ReplyRow>(
    `select r.id, r.body, r.created_at, u.username, u.id as user_id
     from replies r
     join users u on u.id = r.user_id
     where r.post_id = $1
     order by r.created_at asc
     limit 200`,
    [postId],
  );
  return rows.map((row) => ({
    id: row.id,
    body: row.body,
    createdAt: toIso(row.created_at),
    author: row.username,
    authorId: row.user_id,
    mine: Boolean(viewerId && viewerId === row.user_id),
  }));
}

export async function createPost(input: {
  userId: string;
  body: string;
  tag: Tag | null;
  lostCents: number | null;
  unusedDays: number | null;
}): Promise<string> {
  const id = randomUUID();
  await sql(
    `insert into posts (id, user_id, body, tag, lost_cents, unused_days)
     values ($1, $2, $3, $4, $5, $6)`,
    [id, input.userId, input.body, input.tag, input.lostCents, input.unusedDays],
  );
  return id;
}

export async function createReply(input: {
  userId: string;
  postId: string;
  body: string;
}): Promise<string | null> {
  const post = await sqlOne<{ id: string }>(`select id from posts where id = $1`, [input.postId]);
  if (!post) return null;
  const id = randomUUID();
  await withTx(async (query) => {
    await query(`insert into replies (id, post_id, user_id, body) values ($1, $2, $3, $4)`, [
      id,
      input.postId,
      input.userId,
      input.body,
    ]);
    await query(`update posts set reply_count = reply_count + 1 where id = $1`, [input.postId]);
  });
  return id;
}

export async function deleteOwnPost(postId: string, userId: string): Promise<boolean> {
  const row = await sqlOne<{ id: string }>(
    `delete from posts where id = $1 and user_id = $2 and is_pinned = false returning id`,
    [postId, userId],
  );
  return Boolean(row);
}

export async function deleteOwnReply(replyId: string, userId: string): Promise<boolean> {
  return withTx(async (query) => {
    const rows = await query<{ post_id: string }>(
      `delete from replies where id = $1 and user_id = $2 returning post_id`,
      [replyId, userId],
    );
    const postId = rows[0]?.post_id;
    if (!postId) return false;
    await query(
      `update posts set reply_count = greatest(reply_count - 1, 0) where id = $1`,
      [postId],
    );
    return true;
  });
}

export async function toggleUpvote(
  postId: string,
  userId: string,
): Promise<{ upvoted: boolean; upvoteCount: number } | null> {
  return withTx(async (query) => {
    const post = await query<{ id: string }>(`select id from posts where id = $1`, [postId]);
    if (!post[0]) return null;
    const existing = await query<{ user_id: string }>(
      `select user_id from upvotes where user_id = $1 and post_id = $2`,
      [userId, postId],
    );
    if (existing[0]) {
      await query(`delete from upvotes where user_id = $1 and post_id = $2`, [userId, postId]);
      await query(`update posts set upvote_count = greatest(upvote_count - 1, 0) where id = $1`, [
        postId,
      ]);
    } else {
      await query(`insert into upvotes (user_id, post_id) values ($1, $2)`, [userId, postId]);
      await query(`update posts set upvote_count = upvote_count + 1 where id = $1`, [postId]);
    }
    const updated = await query<{ upvote_count: number }>(
      `select upvote_count from posts where id = $1`,
      [postId],
    );
    return {
      upvoted: !existing[0],
      upvoteCount: Number(updated[0]?.upvote_count ?? 0),
    };
  });
}

export async function toggleReaction(
  postId: string,
  userId: string,
  kind: ReactionKind,
): Promise<{ active: boolean; count: number; kind: ReactionKind } | null> {
  return withTx(async (query) => {
    const post = await query<{ id: string }>(`select id from posts where id = $1`, [postId]);
    if (!post[0]) return null;
    const existing = await query<{ user_id: string }>(
      `select user_id from reactions where user_id = $1 and post_id = $2 and kind = $3`,
      [userId, postId, kind],
    );
    if (existing[0]) {
      await query(`delete from reactions where user_id = $1 and post_id = $2 and kind = $3`, [
        userId,
        postId,
        kind,
      ]);
    } else {
      await query(`insert into reactions (user_id, post_id, kind) values ($1, $2, $3)`, [
        userId,
        postId,
        kind,
      ]);
    }
    const counted = await query<{ count: number }>(
      `select count(*)::int as count from reactions where post_id = $1 and kind = $2`,
      [postId, kind],
    );
    return {
      active: !existing[0],
      count: Number(counted[0]?.count ?? 0),
      kind,
    };
  });
}
