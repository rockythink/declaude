"""Read-only checks for the deployed site's bilingual sitemap, cards and pagination."""
import json
import sys
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from urllib.parse import parse_qs, urlsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree

base = sys.argv[1].rstrip("/")
public = sys.argv[2].rstrip("/") if len(sys.argv) > 2 else "https://declaude.wtf"


def read(url):
    assert url.startswith(public + "/"), url
    request = Request(base + url[len(public):], headers={"User-Agent": "Twitterbot/1.0"})
    with urlopen(request, timeout=30) as response:
        assert response.status == 200, url
        return response.read()


class Page(HTMLParser):
    def __init__(self, body):
        super().__init__()
        self.meta = {}
        self.canonical = []
        self.cards = 0
        self.feed(body.decode())

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta":
            self.meta[attrs.get("property") or attrs.get("name")] = attrs.get("content")
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical.append(attrs["href"])
        if tag == "article" and attrs.get("class") == "x-card":
            self.cards += 1


def verify(url):
    page = Page(read(url))
    assert page.canonical == [url], (url, page.canonical)
    assert page.meta["og:url"] == url, url
    assert page.meta["twitter:card"] == "summary_large_image", url
    image = page.meta["twitter:image"]
    assert image == page.meta["og:image"], url
    parsed = urlsplit(url)
    issue = parse_qs(parsed.query).get("issue")
    if issue:
        assert image.split("?")[0] == public + "/api/issue-card/" + issue[0], url
    if parsed.path == "/wall":
        assert 1 <= page.cards <= 12, url
    elif parsed.path == "/":
        assert page.cards == 0, url
    return image


root = ElementTree.fromstring(read(public + "/sitemap.xml"))
urls = {row.findtext("{*}loc") for row in root}
assert len(urls) == len(root) and public + "/wall" in urls
for row in root:
    languages = {link.get("hreflang"): link.get("href") for link in row.findall("{*}link")}
    assert languages.keys() >= {"en", "zh"} and languages["en"] != languages["zh"]
    assert set(languages.values()) <= urls
    assert parse_qs(urlsplit(languages["zh"]).query)["lang"] == ["zh"]
    assert row.findtext("{*}loc") in languages.values()
    assert urlsplit(row.findtext("{*}loc")).path not in {"/login", "/register", "/refunds/new", "/p/system-welcome-post"}

# Keep the smoke test bounded as the read-only archive grows.
pages = sorted(u for u in urls if urlsplit(u).path in {"/", "/reading", "/hypocrisy", "/wall", "/archive", "/refunds", "/rules"})
with ThreadPoolExecutor(3) as pool:
    images = set(pool.map(verify, pages))
    for data in pool.map(read, images):
        assert data.startswith((b"\x89PNG", b"\xff\xd8\xff"))
assert isinstance(json.loads(read(public + "/api/x/posts"))["posts"], list)
print(f"Valid XML, {len(urls)} sitemap URLs, {len(pages)} pages verified, {len(images)} working images")
