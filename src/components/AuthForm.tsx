"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { t } from "@/lib/copy";
import { useLang } from "./LangProvider";

type Props = {
  mode: "login" | "register";
  returnToRefund?: boolean;
};

export function AuthForm({ mode, returnToRefund }: Props) {
  const router = useRouter();
  const { lang } = useLang();
  const zh = lang === "zh";
  const copy = t(lang);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  function responseMessage(status: number) {
    if (status === 409) return "That username is taken.";
    if (status === 401) return "Check your username and password.";
    if (status === 429) return "Too many attempts. Please try again later.";
    return copy.authFail;
  }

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
        setError(zh ? data.error ?? copy.authFail : responseMessage(res.status));
        return;
      }
      router.push(returnToRefund ? "/refunds/new" : "/");
      router.refresh();
    } catch {
      setError(copy.netFail);
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="auth-card" onSubmit={onSubmit}>
      {returnToRefund ? (
        <>
          <p className="desk-kicker">{zh ? "退款台账" : "Refund ledger"}</p>
          <h1>{mode === "login" ? copy.login : copy.register}</h1>
          <p className="auth-lead">{zh ? "完成后继续登记。你的昵称将随记录公开。" : "Continue to the report form. Your username will be public."}</p>
        </>
      ) : (
        <>
          <p className="desk-kicker">{mode === "login" ? copy.authLoginKicker : copy.authRegKicker}</p>
          <h1>{mode === "login" ? copy.authLoginTitle : copy.authRegTitle}</h1>
          <p className="auth-lead">{mode === "login" ? copy.authLoginLead : copy.authRegLead}</p>
        </>
      )}
      <label>
        {copy.authName}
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
        {copy.authPass}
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
          {copy.authEmail}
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
        {pending ? copy.authBusy : mode === "login" ? copy.authEnter : copy.register}
      </button>
      <p className="auth-switch">
        {mode === "login" ? (
          <>
            {copy.authNoSeat}
            <Link href={returnToRefund ? "/register?next=refund" : "/register"}>{copy.register}</Link>
          </>
        ) : (
          <>
            {copy.authHasName}
            <Link href={returnToRefund ? "/login?next=refund" : "/login"}>{copy.login}</Link>
          </>
        )}
      </p>
    </form>
  );
}
