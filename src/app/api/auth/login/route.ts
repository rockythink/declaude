import {
  createSession,
  findUserByUsername,
  sessionCookieOptions,
  verifyPassword,
} from "@/lib/auth";
import { SESSION_COOKIE } from "@/lib/constants";
import { jsonError, readJson, rejectCrossSite } from "@/lib/http";
import { clientIp, consumeRateLimit, rateLimitResponse } from "@/lib/rate-limit";
import { normalizeUsername, validatePassword } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  const limited = await consumeRateLimit(`login:${clientIp(request)}`, 20, 15 * 60 * 1000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  const body = await readJson(request);
  if (!body) return jsonError("请求格式不正确", 400);

  const username = normalizeUsername(body.username);
  const password = typeof body.password === "string" ? body.password : "";
  if (!username || validatePassword(password)) {
    return jsonError("用户名或密码不正确", 401);
  }

  const user = await findUserByUsername(username);
  if (!user || !(await verifyPassword(password, user.password_hash))) {
    return jsonError("用户名或密码不正确", 401);
  }

  const token = await createSession(user.id);
  const response = Response.json({ user: { id: user.id, username: user.username } });
  response.headers.append(
    "set-cookie",
    serializeCookie(SESSION_COOKIE, token, sessionCookieOptions()),
  );
  return response;
}

function serializeCookie(
  name: string,
  value: string,
  options: ReturnType<typeof sessionCookieOptions>,
): string {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    `Path=${options.path}`,
    `Max-Age=${options.maxAge}`,
    "HttpOnly",
    `SameSite=${options.sameSite === "lax" ? "Lax" : "Strict"}`,
  ];
  if (options.secure) parts.push("Secure");
  return parts.join("; ");
}
