import "server-only";

import { createHash, randomBytes, randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { SESSION_COOKIE, SESSION_DAYS } from "./constants";
import { sql, sqlOne } from "./db";

export type SessionUser = {
  id: string;
  username: string;
};

type UserRow = {
  id: string;
  username: string;
  password_hash: string;
};

type SessionRow = {
  user_id: string;
  joined: string;
  username: string;
  expires_at: string | Date;
};

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  if (!hash || hash === "!") return false;
  return bcrypt.compare(password, hash);
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function createUser(input: {
  username: string;
  email: string | null;
  password: string;
}): Promise<SessionUser> {
  const id = randomUUID();
  const passwordHash = await hashPassword(input.password);
  await sql(
    `insert into users (id, username, username_lower, email, password_hash)
     values ($1, $2, $3, $4, $5)`,
    [id, input.username, input.username.toLowerCase(), input.email, passwordHash],
  );
  return { id, username: input.username };
}

export async function findUserByUsername(username: string): Promise<UserRow | null> {
  return sqlOne<UserRow>(
    `select id, username, password_hash from users where username_lower = $1 and is_system = false`,
    [username.toLowerCase()],
  );
}

export async function createSession(userId: string): Promise<string> {
  const token = randomBytes(32).toString("hex");
  const id = randomUUID();
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await sql(
    `insert into sessions (id, user_id, token_hash, expires_at) values ($1, $2, $3, $4)`,
    [id, userId, hashToken(token), expires.toISOString()],
  );
  return token;
}

export async function destroySession(token: string | undefined): Promise<void> {
  if (!token) return;
  await sql(`delete from sessions where token_hash = $1`, [hashToken(token)]);
}

export async function getUserBySessionToken(token: string | undefined): Promise<(SessionUser & { joined: string }) | null> {
  if (!token) return null;
  const row = await sqlOne<SessionRow>(
    `select s.user_id, u.username, s.expires_at,
            to_char(u.created_at at time zone 'UTC', 'YYYY.MM') as joined
     from sessions s
     join users u on u.id = s.user_id
     where s.token_hash = $1`,
    [hashToken(token)],
  );
  if (!row) return null;
  if (new Date(row.expires_at).getTime() <= Date.now()) {
    await sql(`delete from sessions where token_hash = $1`, [hashToken(token)]);
    return null;
  }
  return { id: row.user_id, username: row.username, joined: row.joined };
}

export async function getCurrentUser(): Promise<(SessionUser & { joined: string }) | null> {
  const jar = await cookies();
  return getUserBySessionToken(jar.get(SESSION_COOKIE)?.value);
}

export function sessionCookieOptions(maxAgeSeconds = SESSION_DAYS * 24 * 60 * 60) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
  };
}

export function readSessionToken(request: Request): string | undefined {
  const cookie = request.headers.get("cookie") ?? "";
  const parts = cookie.split(";").map((part) => part.trim());
  for (const part of parts) {
    if (part.startsWith(`${SESSION_COOKIE}=`)) {
      return decodeURIComponent(part.slice(SESSION_COOKIE.length + 1));
    }
  }
  return undefined;
}

export async function requireUser(request: Request): Promise<SessionUser | Response> {
  const user = await getUserBySessionToken(readSessionToken(request));
  if (!user) {
    return Response.json({ error: "请先登录" }, { status: 401 });
  }
  return user;
}
