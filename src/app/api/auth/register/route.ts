import { createSession, createUser, findUserByUsername, sessionCookieOptions } from "@/lib/auth";
import { SESSION_COOKIE } from "@/lib/constants";
import { jsonError, readJson, rejectCrossSite } from "@/lib/http";
import { clientIp, consumeRateLimit, rateLimitResponse } from "@/lib/rate-limit";
import {
  normalizeEmail,
  normalizeUsername,
  validateEmail,
  validatePassword,
  validateUsername,
} from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const blocked = rejectCrossSite(request);
  if (blocked) return blocked;

  const limited = await consumeRateLimit(`register:${clientIp(request)}`, 8, 60 * 60 * 1000);
  if (!limited.ok) return rateLimitResponse(limited.retryAfterSec);

  const body = await readJson(request);
  if (!body) return jsonError("请求格式不正确", 400);

  const username = normalizeUsername(body.username);
  const password = typeof body.password === "string" ? body.password : "";
  const email = normalizeEmail(body.email);

  const usernameError = validateUsername(username);
  if (usernameError) return jsonError(usernameError, 400);
  const passwordError = validatePassword(password);
  if (passwordError) return jsonError(passwordError, 400);
  const emailError = validateEmail(email);
  if (emailError) return jsonError(emailError, 400);

  const existing = await findUserByUsername(username);
  if (existing) return jsonError("这个用户名已被占用", 409);

  try {
    const user = await createUser({ username, email, password });
    const token = await createSession(user.id);
    const response = Response.json({ user });
    response.headers.append(
      "set-cookie",
      serializeCookie(SESSION_COOKIE, token, sessionCookieOptions()),
    );
    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.includes("unique") || message.includes("duplicate")) {
      return jsonError("这个用户名已被占用", 409);
    }
    throw error;
  }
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
