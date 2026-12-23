import { issues } from "@/lib/boycott";
import { issueImage } from "@/lib/issue-image";

export const dynamic = "force-static";

export function generateStaticParams() {
  return issues.map(({ id }) => ({ id }));
}

export const GET = issueImage;
