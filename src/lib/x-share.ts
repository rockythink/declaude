export function xIntent(text: string, url?: string) {
  const query = new URLSearchParams({ text: text.trim() + " #DeClaude" });
  if (url) query.set("url", url);
  return "https://x.com/intent/tweet?" + query;
}
