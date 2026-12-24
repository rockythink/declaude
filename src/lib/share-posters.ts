import { postKey } from "@/lib/share-catalog";
import { FEATURED_POSTS } from "./x-posts";
import { articles } from "./reading-list";
import { files } from "./dossier";
import { homeCards, pageCards } from "./share-catalog";

type Poster = { zh: string; en: string; label: string; number: string; detail: string };
const posters = new Map<string, Poster>();
const serial = (i: number) => String(i + 1).padStart(2, "0");
const stamps: Record<keyof typeof homeCards,string> = {
  questions:"10", join:"X", poster:"SIGN", voices:"LIVE", picks:"X", reports:"$", letter:"03", simulator:"$250",
  why:"WHY", translation:"FLIP", vote:"13", game:"30s", chat:"FIN", desk:"SOS", risk:"?", certificate:"BAN",
  ammo:"!", badges:"</>", status:"200", scenes:"X", charts:"%", numbers:"$", comic:"04", poll:"13",
};
for (const [key, [hash, zh, en]] of Object.entries(homeCards)) {
  const play = hash.startsWith("roast/") || ["risk", "translation", "simulator"].includes(key);
  posters.set(key, { zh, en, label: play ? "PLAYGROUND" : "COMMUNITY", number: stamps[key as keyof typeof stamps], detail: play ? "SATIRE" : "CLAUDE" });
}
for (const [i, [key, [zh, en]]] of Object.entries(pageCards).entries()) {
  posters.set(key, { zh, en, label: "DECLAUDE", number: serial(i), detail: "/" + key });
}
files.forEach((file, i) => posters.set("file-" + file.id, {
  zh: file.zh[0], en: file.en[0], number: serial(i), label: "THE HYPOCRISY FILES", detail: file.date,
}));
articles.forEach((item, i) => posters.set("note-" + item.id, {
  zh: item.titleZh, en: item.title.split(" — ")[0],
  label: "READING NOTES", number: serial(i), detail: item.byline,
}));
function excerpt(text: string, limit: number) {
  return text.length > limit ? text.slice(0, limit).trimEnd() + "…" : text;
}
FEATURED_POSTS.forEach(post => posters.set("voice-" + postKey(post), {
  zh: excerpt(post.takeaway, 29), en: excerpt(post.takeawayEn, 73), label: "ON X / USER REPORT",
  number: "X", detail: "@" + post.handle + " / " + post.date,
}));
export function getPoster(key: string) { return posters.get(key); }
