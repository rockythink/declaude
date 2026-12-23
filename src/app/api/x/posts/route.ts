import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const lang = params.get("lang") || "";
  const topic = params.get("topic") || "";
  const limit = Math.min(100, Math.max(1, Number.parseInt(params.get("limit") || "", 10) || 6));
  const offset = Math.min(1000000, Math.max(0, Number.parseInt(params.get("offset") || "", 10) || 0));
  const posts = await sql(`select id,handle,lang,topic,posted_at as date,
    count(*) over()::int as total from x_index where not hidden
    and checked_at > now() - interval '24 hours'
    and ($1 = '' or lang=$1) and ($2 = '' or topic=$2)
    order by posted_at desc,id desc limit $3 offset $4`, [lang, topic, limit, offset]);
  return Response.json({ posts }, { headers: { "cache-control": "no-store" } });
}
