import { headers } from "next/headers";

export async function pageTitle(zh: string, en: string) {
  const lang = (await headers()).get("x-declaude-lang");
  return { title: (lang === "zh" ? zh : en) + " · DeClaude" };
}
