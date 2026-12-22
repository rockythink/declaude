import { getStats } from "@/lib/posts";

export const dynamic = "force-dynamic";

export async function GET() {
  const stats = await getStats();
  return Response.json(stats, { headers: { "cache-control": "no-store" } });
}
