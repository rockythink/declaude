import { pageTitle } from "@/lib/page-title";
import { Editorial } from "@/components/Editorial";

export const generateMetadata = () => pageTitle("评论与资料", "Analysis & sources");

export default function ReadingPage() {
  return <Editorial />;
}
