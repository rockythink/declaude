import Link from "next/link";

export default function NotFound() {
  return (
    <section className="rules-page">
      <h1>这张帖已被安全下架，或者从来没贴上</h1>
      <p>
        <Link href="/">回到抵制 Anthropic</Link>
      </p>
    </section>
  );
}
