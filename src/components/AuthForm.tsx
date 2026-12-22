"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type Props = {
  mode: "login" | "register";
};

export function AuthForm({ mode }: Props) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const res = await fetch(mode === "login" ? "/api/auth/login" : "/api/auth/register", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          username,
          password,
          email: mode === "register" ? email : undefined,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "操作失败");
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("网络异常，请重试");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="auth-card" onSubmit={onSubmit}>
      <p className="desk-kicker">{mode === "login" ? "熟客通道" : "无需对齐审查"}</p>
      <h1>{mode === "login" ? "回来继续喷" : "免安全审查注册"}</h1>
      <p className="auth-lead">
        {mode === "login"
          ? "用户名和密码对上，就能继续盖章、接话、开喷。"
          : "任何人都能注册。邮箱可填可不填，不验证，注册完立刻能发言。本窗口不是官方账号系统。"}
      </p>
      <label>
        墙上的名字
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
          minLength={2}
          maxLength={20}
        />
      </label>
      <label>
        密码（至少 8 位）
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          required
          minLength={8}
          maxLength={72}
        />
      </label>
      {mode === "register" ? (
        <label>
          邮箱（可选，不会拿去对齐）
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            maxLength={120}
          />
        </label>
      ) : null}
      {error ? <p className="form-error">{error}</p> : null}
      <button type="submit" className="btn" disabled={pending}>
        {pending ? "安全审查中…开玩笑的" : mode === "login" ? "进入吐槽现场" : "免安全审查注册"}
      </button>
      <p className="auth-switch">
        {mode === "login" ? (
          <>
            还没入座？<Link href="/register">免安全审查注册</Link>
          </>
        ) : (
          <>
            已经有名字了？<Link href="/login">回来继续喷</Link>
          </>
        )}
      </p>
    </form>
  );
}
