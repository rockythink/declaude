"""Check language negotiation on an existing server, without browser JavaScript."""
from html.parser import HTMLParser
import sys
from urllib.request import Request, urlopen


class Document(HTMLParser):
    def handle_starttag(self, tag, attrs):
        if tag == "html":
            self.root = dict(attrs)


def check(header, expected, cookie="", path="/"):
    request = Request(sys.argv[1].rstrip("/") + path,
                      headers={"Accept-Language": header, "Cookie": cookie})
    with urlopen(request, timeout=30) as response:
        doc = Document()
        doc.feed(response.read().decode())
        assert response.headers["Content-Language"] == expected, (header, expected)
        assert doc.root["lang"] == expected, (header, doc.root)
        assert doc.root["dir"] == ("rtl" if expected == "ar" else "ltr")
        assert "dc_language=" not in response.headers.get("Set-Cookie", "")


for tag in "en-US zh-CN ja-JP ko-KR es-419 fr-CA de-AT pt-BR it-IT nl-NL pl-PL ru-RU tr-TR ar-SA hi-IN id-ID vi-VN th-TH".split():
    check(tag, tag.split("-")[0])
for tag in ("zh-Hant", "zh-HK", "zh-TW", "zh-MO"):
    check(tag, "zh-Hant")
check("zh-Hans-HK", "zh")
check("fi, de;q=0.4, ja;q=0.9, en;q=0", "ja", "bw_lang=zh")
check("fi, fr;q=0", "en")
check("ja", "de", "dc_language=de", "/reading")
check("ja", "zh-Hant", "dc_language=de", "/?lang=zh-TW")
check("ja", "ja", "dc_language=unknown", "/?lang=unknown")
print("Locale checks passed")
