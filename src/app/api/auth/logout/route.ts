import { destroySession, readSessionToken, sessionCookieOptions } from "@/lib/auth";
import { SESSION_COOKIE } from "@/lib/constants";
import { rejectCrossSite } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  await destroySession(readSessionToken(request));
  const response = Response.json({ ok: true });
  const options = sessionCookieOptions(0);
  const parts = [
    `${SESSION_COOKIE}=`,
    `Path=${options.path}`,
    "Max-Age=0",
    "HttpOnly",
    "SameSite=Lax",
  ];
  if (options.secure) parts.push("Secure");
  response.headers.append("set-cookie", parts.join("; "));
  return response;
}
