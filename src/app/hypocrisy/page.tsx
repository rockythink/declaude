import { files } from "@/lib/dossier";
import { Deck } from "./Deck";
import { BrushGrain } from "@/components/PaintedQuestions";
import { issues, coverageUrl } from "@/lib/boycott";
import { getLocale } from "@/lib/locale-server";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { issuePath } from "@/lib/social-preview";
import { xIntent } from "@/lib/x-share";
import "./dossier.css";

const heading = { zh: "伪君子档案", en: "The Hypocrisy Files" };
const description = {
  zh: "拿 Anthropic 的规矩，问它自己。",
  en: "What happens when we hold Anthropic to the standards it sets for us?",
};

type Props = { searchParams: Promise<{ file?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const { file } = await searchParams;
  const entry = files.find(item => item.id === file);
  if (entry) return pageMetadata({
    path: `/hypocrisy?file=${entry.id}`, type: "article", poster: "file-" + entry.id,
    title: { zh: entry.zh[0], en: entry.en[0] }, description: { zh: entry.zh[1], en: entry.en[1] },
  });
  const { tr, lang } = await getLocale();
  const title = `Anthropic · ${tr(heading[lang])}`;
  return pageMetadata({ path: "/hypocrisy", poster: "hypocrisy", title, description, type: "article" });
}

export default async function Hypocrisy() {
  const { lang, locale, tr } = await getLocale();
  const zh = lang === "zh";
  const name = tr(heading[lang]);
  const entries = files.map((file, i) => {
    const issue = issues.find(entry => entry.id === file.id);
    const original = issue?.[lang];
    const [question, record, comment] = zh || locale === "en" || !original
      ? file[lang].map(tr) : [original.title, original.brief, original.view].map(tr);
    const sources = file.id === "training-data" ? [{ zh: "The Verge", en: "The Verge", url: coverageUrl }] : issue?.sources ?? [];
    const primary = "source" in file ? file.source : sources[0].url;
    const more: {zh: string; en: string; url: string}[] = sources.filter(source => source.url !== primary);
    if (file.id === "safety-goals") more.push({ zh: "12 月更新", en: "December update", url: "https://www.anthropic.com/dec-2026-aird-risk-update" });
    return { ...file, primary, more, issue, ref: "ref" in file ? file.ref : "", number: String(i + 1).padStart(2, "0"), question, record, comment };
  });
  return (
    <article className="dossier" id="files">
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}><BrushGrain scale={2.4} /></svg>
      <h1 id="files-title"><bdi>Anthropic</bdi> <em>{name}</em></h1>
      <Deck titles={entries.map(e => e.question)}>
        {entries.map(entry => (
          <section key={entry.id} id={entry.id}>
            <div className="file-sheet">
              <div className="file-art">
                <span aria-hidden="true" className="file-no" dir="ltr">{entry.number}</span>
                <div className="file-excerpt">
                  <div className="file-code" dir="ltr">№ {entry.number} <time>{entry.date}</time></div>
                  <blockquote lang="en" dir="ltr">“<mark>{entry.quote}</mark>”</blockquote>
                  <a href={entry.primary} target="_blank" rel="noopener noreferrer">Anthropic {entry.ref} ↗</a>
                </div>
              </div>
              <div className="file-body">
                <h2>{zh && entry.question.includes("，") ? <>
                  {entry.question.split("，")[0]}，<br />{entry.question.slice(entry.question.indexOf("，") + 1)}
                </> : entry.question}</h2>
                <p>{entry.record}</p>
                <aside><strong>{tr(zh ? "本站质问" : "Our challenge")}</strong>{entry.comment}</aside>
                <div className="file-links">
                  {entry.more.map(source =>
                    <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{tr(source[lang])} ↗</a>)}
                  {!zh && locale !== "en" && <a href={`/hypocrisy?lang=en#${entry.id}`}>{tr("Original English")} ↗</a>}
                  {entry.issue && <a href={issuePath(entry.id, locale)}>{tr(zh ? "看证据与评论" : "Evidence")} →</a>}
                  <a href={xIntent(entry.question, absoluteUrl(`/hypocrisy?file=${entry.id}&lang=${locale}#${entry.id}`))} target="_blank" rel="noopener noreferrer">{tr(zh ? "分享到 X" : "Share on X")} ↗</a>
                </div>
              </div>
            </div>
          </section>
        ))}
      </Deck>
    </article>
  );
}
