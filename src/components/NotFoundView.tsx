"use client";

import Link from "next/link";
import { useLang } from "./LangProvider";

export function NotFoundView() {
  const { copy } = useLang();
  return (
    <section className="rules-page">
      <h1>{copy.missing}</h1>
      <p>
        <Link href="/">{copy.backHome}</Link>
      </p>
    </section>
  );
}
