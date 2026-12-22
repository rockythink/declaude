"use client";

import Link from "next/link";
import { t } from "@/lib/copy";
import { useLang } from "./LangProvider";

export function NotFoundView() {
  const copy = t(useLang().lang);
  return (
    <section className="rules-page">
      <h1>{copy.missing}</h1>
      <p>
        <Link href="/">{copy.backHome}</Link>
      </p>
    </section>
  );
}
