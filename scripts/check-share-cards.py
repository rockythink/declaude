"""Read public module links as Twitterbot, without posting to X."""
import sys
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from html.parser import HTMLParser
from urllib.parse import urlsplit, parse_qs
from urllib.request import Request, urlopen

base = sys.argv[1].rstrip("/")


def read(path):
    request = Request(base + path, headers={"User-Agent": "Twitterbot/1.0"})
    with urlopen(request, timeout=35) as response:
        return response.read()


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags = {}
        self.links = []
        self.feed(read(path).decode())

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta":
            self.tags.setdefault(a.get("property") or a.get("name"), []).append(a.get("content"))
        if tag == "link" and a.get("rel") == "canonical":
            self.tags.setdefault("canonical", []).append(a["href"])
        if tag == "a" and a.get("href", "").startswith("https://x.com/intent/tweet?"):
            query = parse_qs(urlsplit(a["href"]).query)
            if "url" in query and "/hypocrisy?" in query["url"][0]:
                assert "#DeClaude" in query["text"][0]
                self.links.append(query["url"][0])


def verify(job):
    path, key, locale = job
    tags = Page(path).tags
    assert len(tags["canonical"]) == 1 and tags["canonical"] == tags["og:url"], path
    canonical = urlsplit(tags["canonical"][0])
    assert canonical.path == urlsplit(path).path, path
    for param, value in parse_qs(urlsplit(path).query).items():
        if param != "lang" or locale != "en":
            assert parse_qs(canonical.query).get(param) == value, (path, canonical)
    assert tags["twitter:card"] == ["summary_large_image"], path
    assert len(tags["og:image"]) == 1 and tags["og:image"] == tags["twitter:image"], path
    image = urlsplit(tags["twitter:image"][0])
    assert image.path == f"/api/share-card/{locale}-{key}", (path, image)
    png = read(image.path + "?" + image.query)
    assert png.startswith(b"\x89PNG") and len(png) < 5000000, path
    assert png[16:24] == bytes.fromhex("000004b000000258"), path
    return sha256(png).digest()


modules = ("questions join poster voices picks reports letter simulator why translation vote "
           "game chat desk risk certificate ammo badges status scenes charts numbers comic poll").split()
jobs = []
for lang in ("en", "zh"):
    links = Page("/hypocrisy?lang=" + lang).links
    assert len(links) >= 14, len(links)
    for link in links:
        url = urlsplit(link)
        assert parse_qs(url.query)["file"] == [url.fragment], link
        jobs.append((url.path + "?" + url.query, "file-" + url.fragment, lang))
    jobs.extend((f"/reading?note={key}&lang={lang}", "note-" + key, lang)
                for key in ("grace", "adolescence", "bartz-news", "scaling", "bartz-order"))
    for post in ("2133234949780394325", "2090647657002004553"):
        jobs.append((f"/wall?post={post}&lang={lang}", "voice-" + post, lang))
    jobs.extend((f"/?share={key}&lang={lang}", key, lang) for key in modules)
    jobs.extend((f"/{key}?lang={lang}", key, lang) for key in ("archive", "wall", "rules", "reading", "refunds", "hypocrisy"))

with ThreadPoolExecutor(3) as pool:
    results = list(pool.map(verify, jobs))
assert len(set(results)) == len(results), "Unexpected duplicate posters"
print(f"Verified {len(results)} distinct module and dossier posters")
