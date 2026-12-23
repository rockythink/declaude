import "server-only";
import { sql, sqlOne } from "./db";

export function statusId(raw: unknown) {
  if (typeof raw !== "string" || raw.length > 1024) return null;
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" || u.username || u.password || u.port ||
        !/^(?:(?:www|mobile)\.)?(?:x|twitter)\.com$/i.test(u.hostname)) return null;
    return /^\/(?:\w{1,15}|i\/web)\/status\/([1-9]\d{14,19})(?:\/(?:photo|video)\/\d+)?\/?$/.exec(u.pathname)?.[1] ?? null;
  } catch { return null; }
}

async function lookup(id: string) {
  const query = new URLSearchParams({ url: `https://x.com/i/status/${id}`, omit_script: "true", hide_thread: "true" });
  const res = await fetch(`https://publish.x.com/oembed?${query}`, {
    cache: "no-store", redirect: "error", signal: AbortSignal.timeout(4500),
  });
  if (res.status === 404 || res.status === 410) return "unavailable";
  if (!res.ok) throw new Error("X unavailable");
  const data = await res.json();
  if (statusId(data.url) !== id || typeof data.html !== "string") throw new Error("Invalid oEmbed");
  const handle = new URL(data.url).pathname.split("/")[1];
  const paragraph = /<p\b([^>]*)>([\s\S]*?)<\/p>/i.exec(data.html);
  if (!paragraph || !/^\w{1,15}$/.test(handle)) throw new Error("Invalid post");
  // Only the post body counts, never the author name, href or submitted query.
  const text = paragraph[2].replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, "").replace(/&#(?:35|x23);/gi, "#");
  if (!/(?:^|[^\p{L}\p{N}_])#declaude(?![\p{L}\p{N}_])/iu.test(text)) return "missing_tag";
  const lang = /\blang="([a-z-]+)"/i.exec(paragraph[1])?.[1] ?? "und";
  const topic = /退款|退费|退钱|拒退|refund|chargeback/i.test(text) ? "refund"
    : /封号|封禁|停用|suspend|banned/i.test(text) ? "ban"
    : /隐私|privacy|retention/i.test(text) ? "privacy" : "other";
  return { handle, lang, topic };
}

export async function indexPost(id: string) {
  const checked = new Date().toISOString();
  try {
    const result = await lookup(id);
    if (typeof result === "string") {
      await sql("delete from x_index where id=$1 and not hidden and checked_at <= $2", [id, checked]);
      return result;
    }
    const posted = new Date(Number(BigInt(id) >> BigInt(22)) + 1288834974657).toISOString();
    const saved = await sqlOne(`insert into x_index (id, handle, lang, topic, posted_at, checked_at)
      values ($1,$2,$3,$4,$5,$6)
      on conflict (id) do update set handle=excluded.handle, lang=excluded.lang,
      topic=excluded.topic, checked_at=excluded.checked_at, retry_after=null
      where not x_index.hidden and x_index.checked_at <= excluded.checked_at returning id`,
      [id, result.handle, result.lang, result.topic, posted, checked]);
    return saved ? "indexed" : "skipped";
  } catch {
    // A failed upstream request should not block the rest of the refresh queue.
    await sql("update x_index set retry_after=now()+interval '30 minutes' where id=$1 and checked_at <= $2", [id, checked]);
    return "retry";
  }
}

export async function checkBatch(urls: unknown[]) {
  const seen = new Set<string>();
  const jobs = urls.map((url) => {
    const id = statusId(url);
    if (!id) return { id, status: "invalid_url" };
    if (seen.has(id)) return { id, status: "duplicate" };
    seen.add(id);
    return { id, status: "pending" };
  });
  for (let start = 0; start < jobs.length; start += 4) {
    await Promise.all(jobs.slice(start, start + 4).map(async job => {
      if (job.id && job.status === "pending") job.status = await indexPost(job.id);
    }));
  }
  return jobs;
}

export async function staleLinks(limit: number) {
  const rows = await sql<{ id: string }>(`select id from x_index where not hidden
    and (retry_after is null or retry_after < now()) and checked_at < now() - interval '18 hours' order by checked_at limit $1`, [limit]);
  return rows.map(({id}) => `https://x.com/i/status/${id}`);
}
