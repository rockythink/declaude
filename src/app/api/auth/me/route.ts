import { getUserBySessionToken, readSessionToken } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const user = await getUserBySessionToken(readSessionToken(request));
  return Response.json({ user }, { headers: { "cache-control": "private, no-store" } });
}
