import { NotFoundView } from "@/components/NotFoundView";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    path: "/",
    title: { zh: "页面不存在", en: "Page not found" },
    description: {
      zh: "这个页面不存在，或者已经被移除。",
      en: "This page does not exist or has been removed.",
    },
    index: false,
    follow: true,
  });
}

export default function NotFound() {
  return <NotFoundView />;
}
