import { DISCLAIMER, SITE_NAME } from "@/lib/constants";
import Link from "next/link";
import { GitHubLink } from "./GitHubLink";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p className="footer-brand">{SITE_NAME}</p>
      <p>{DISCLAIMER}</p>
      <p className="footer-links">
        <Link href="/rules">墙规</Link>
        <GitHubLink />
      </p>
    </footer>
  );
}
