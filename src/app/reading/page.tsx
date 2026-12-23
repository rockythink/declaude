import type { ResolvingMetadata } from "next";
import { headers } from "next/headers";
import { pageTitle } from "@/lib/page-title";
import { issues } from "@/lib/boycott";
import { Editorial } from "@/components/Editorial";

type Props = { searchParams: Promise<{issue?: string}> };

export async function generateMetadata({ searchParams }: Props, parent: ResolvingMetadata) {
  const { issue } = await searchParams;
  const entry = issues.find(item => item.id === issue);
  if (!entry) return pageTitle("评论与资料", "Analysis & sources");
  const base = (await parent).metadataBase ?? new URL("https://declaude.wtf");
  const lang = (await headers()).get("x-declaude-lang") === "zh" ? "zh" : "en";
  const { title, brief: description } = entry[lang];
  const images = [{ url: new URL("/api/issue-card/" + entry.id, base), width: 1200, height: 600, alt: entry.en.title }];
  return {
    title: title + " · DeClaude", description,
    openGraph: { title, description, images, type: "article" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ReadingPage({ searchParams }: Props) {
  const { issue } = await searchParams;
  return <Editorial initialIssue={issues.find(item => item.id === issue)?.id} />;
}
