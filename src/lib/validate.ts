import { LIMITS, REACTIONS, TAGS, type ReactionKind, type Tag } from "./constants";

const USERNAME_RE = /^[\u4e00-\u9fffA-Za-z0-9_]+$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESERVED = new Set(["抵制墙", "admin", "administrator", "system", "管理员", "官方"]);

export function normalizeUsername(raw: unknown): string {
  return typeof raw === "string" ? raw.trim() : "";
}

export function validateUsername(username: string): string | null {
  if (username.length < LIMITS.usernameMin || username.length > LIMITS.usernameMax) {
    return `用户名需为 ${LIMITS.usernameMin}–${LIMITS.usernameMax} 个字符`;
  }
  if (!USERNAME_RE.test(username)) {
    return "用户名只能包含中文、字母、数字和下划线";
  }
  if (RESERVED.has(username.toLowerCase()) || RESERVED.has(username)) {
    return "该用户名不可用";
  }
  return null;
}

export function validatePassword(password: unknown): string | null {
  if (typeof password !== "string") return "请输入密码";
  if (password.length < LIMITS.passwordMin || password.length > LIMITS.passwordMax) {
    return `密码需为 ${LIMITS.passwordMin}–${LIMITS.passwordMax} 个字符`;
  }
  return null;
}

export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const email = raw.trim();
  if (!email) return null;
  return email.slice(0, LIMITS.emailMax);
}

export function validateEmail(email: string | null): string | null {
  if (!email) return null;
  if (email.length > LIMITS.emailMax || !EMAIL_RE.test(email)) {
    return "邮箱格式不正确";
  }
  return null;
}

export function normalizeBody(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.replace(/\r\n/g, "\n").trim();
}

export function validatePostBody(body: string): string | null {
  if (body.length < LIMITS.postMin) return "内容太短，再喷两个字";
  if (body.length > LIMITS.postMax) return `内容不能超过 ${LIMITS.postMax} 字`;
  return rejectUnsafeContent(body);
}

export function validateReplyBody(body: string): string | null {
  if (body.length < LIMITS.replyMin) return "回复不能为空";
  if (body.length > LIMITS.replyMax) return `回复不能超过 ${LIMITS.replyMax} 字`;
  return rejectUnsafeContent(body);
}

export function parseTag(raw: unknown): Tag | null {
  if (raw == null || raw === "") return null;
  if (typeof raw !== "string") return null;
  return (TAGS as readonly string[]).includes(raw) ? (raw as Tag) : null;
}

export function isTag(raw: unknown): raw is Tag {
  return typeof raw === "string" && (TAGS as readonly string[]).includes(raw);
}

export function isReactionKind(raw: unknown): raw is ReactionKind {
  return typeof raw === "string" && REACTIONS.some((item) => item.kind === raw);
}

export function parseLostCents(raw: unknown): { cents: number | null; error: string | null } {
  if (raw == null || raw === "") return { cents: null, error: null };
  const text = String(raw).trim().replace(/^\$/, "").replace(/,/g, "").replace(/^usd\s*/i, "");
  if (!text) return { cents: null, error: null };
  if (!/^\d+(\.\d{1,2})?$/.test(text)) {
    return { cents: null, error: "未退金额请填写美元数字，例如 250 或 19.99" };
  }
  const dollars = Number(text);
  if (!Number.isFinite(dollars) || dollars <= 0) {
    return { cents: null, error: "未退金额需大于 0" };
  }
  if (dollars > LIMITS.lostUsdMax) {
    return { cents: null, error: `未退金额不能超过 $${LIMITS.lostUsdMax}` };
  }
  return { cents: Math.round(dollars * 100), error: null };
}

export function parseUnusedDays(raw: unknown): { days: number | null; error: string | null } {
  if (raw == null || raw === "") return { days: null, error: null };
  const text = String(raw).trim();
  if (!text) return { days: null, error: null };
  if (!/^\d+$/.test(text)) return { days: null, error: "未使用天数请填写整数" };
  const days = Number(text);
  if (days < 0 || days > LIMITS.unusedDaysMax) {
    return { days: null, error: `未使用天数需在 0–${LIMITS.unusedDaysMax} 之间` };
  }
  return { days, error: null };
}

const THREAT_RE =
  /(弄死|杀死|杀掉|砍死|炸死|灭门|人肉他|人肉她|开盒|住址是|家庭住址|身份证号)/;

function rejectUnsafeContent(body: string): string | null {
  if (THREAT_RE.test(body)) {
    return "内容含有威胁或隐私相关表述，请改写后再发";
  }
  return null;
}
