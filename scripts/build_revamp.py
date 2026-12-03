#!/usr/bin/env python3
"""Wrap the site's pages in the revamp design.

Run AFTER scripts/build_article_pages.py. That script still writes every
article page, portal page and the sitemap exactly as before; this one then
keeps each page's <head> (titles, descriptions, link previews, structured
data, analytics consent) and its approved text, and puts them inside the new
page shell from scripts/revamp_shells/.

The approved text stays in the page as plain HTML inside <div id="src">, so
search engines and visitors without JavaScript can still read it. revamp.js
lays that text out in the new design when the page loads.

Safe to run again: a page that is already wrapped is unwrapped first.
Nothing here publishes anything.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SHELLS = ROOT / "scripts" / "revamp_shells"
VERSION = "2"

WORLD_PAGES = {
    "horror.html": "horror", "anime.html": "anime", "wrestling.html": "wrestling",
    "tech-gaming.html": "tech", "popculture.html": "popculture",
}
INFO_PAGES = ["about.html", "contact.html", "privacy.html", "terms.html"]

HEAD_START, HEAD_END = "<!-- revamp:head -->", "<!-- /revamp:head -->"
SRC_START, SRC_END = "<!--src:start-->", "<!--src:end-->"

HEAD_BLOCK = f"""{HEAD_START}
    <script>document.documentElement.classList.add("js")</script>
    <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Bangers&family=Bungee&family=Creepster&family=Pixelify+Sans:wght@700&display=swap">
    <link rel="stylesheet" href="revamp.css?v={VERSION}">
    <link rel="stylesheet" href="revamp-legacy.css?v={VERSION}">
    <style>.js:not(.ready) #src{{visibility:hidden;max-height:70vh;overflow:hidden}}</style>
    {HEAD_END}"""

OLD_STYLES = re.compile(r'[ \t]*<link\b[^>]*rel="stylesheet"[^>]*href="/?(?:styles|halloween)\.css[^"]*"[^>]*>\n?', re.S)
FA_LINK = '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">'


def split(page: str, name: str) -> tuple[str, str, str]:
    """Return (head inner, source html, source classes) of a plain or already wrapped page."""
    head = re.search(r"<head>(.*?)</head>", page, re.S)
    if not head:
        raise SystemExit(f"{name}: no <head>")
    head_inner = re.sub(re.escape(HEAD_START) + r".*?" + re.escape(HEAD_END) + r"\n?", "", head.group(1), flags=re.S)
    if SRC_START in page:
        block = page[page.index(SRC_START) + len(SRC_START):page.index(SRC_END)]
        m = re.match(r'\s*<div id="src" class="([^"]*)">(.*)</div>\s*$', block, re.S)
        if not m:
            raise SystemExit(f"{name}: wrapped page has an unexpected source block")
        return head_inner, m.group(2), m.group(1)
    m = re.search(r"<main\b([^>]*)>(.*?)</main>", page, re.S)
    if not m:
        return head_inner, "", ""
    cls = re.search(r'class="([^"]*)"', m.group(1))
    return head_inner, m.group(2), cls.group(1) if cls else ""


def new_head(head_inner: str) -> str:
    head_inner = OLD_STYLES.sub("", head_inner)
    if "font-awesome" not in head_inner:
        head_inner = head_inner.rstrip() + "\n    " + FA_LINK + "\n"
    return "<head>" + head_inner.rstrip() + "\n    " + HEAD_BLOCK + "\n  </head>"


def src_block(html: str, classes: str) -> str:
    return f'{SRC_START}<div id="src" class="{classes}">{html}</div>{SRC_END}'


def shell(name: str) -> str:
    return (SHELLS / name).read_text(encoding="utf-8")


def put(body: str, target: str, content: str, name: str) -> str:
    if target not in body:
        raise SystemExit(f"{name}: shell is missing {target!r}")
    return body.replace(target, content, 1)


def page(head_inner: str, body: str, attrs: str, lang: str = "en") -> str:
    return f'<!DOCTYPE html>\n<html lang="{lang}">\n  {new_head(head_inner)}\n  {body.replace("{{ATTRS}}", attrs)}\n</html>\n'


def away_from_home(body: str) -> str:
    """The home shell's in-page links, for pages that are not index.html."""
    body = body.replace('href="#top"', 'href="index.html"')
    return re.sub(r'href="#(watch|shorts|arcade)"', r'href="index.html#\1"', body)


def build_article(path: Path) -> str:
    text = path.read_text(encoding="utf-8")
    head, src, cls = split(text, path.name)
    body = put(shell("article.html"), '<p class="amsg">Loading…</p>', src_block(src, cls), path.name)
    return page(head, body, f' data-id="{path.stem}"')


def build_info(name: str) -> str:
    head, src, cls = split((ROOT / name).read_text(encoding="utf-8"), name)
    body = put(shell(name), '<p class="amsg">Loading…</p>', src_block(src, cls), name)
    return page(head, body, f' data-src="{name}"')


def build_gear() -> str:
    head, src, cls = split((ROOT / "gear.html").read_text(encoding="utf-8"), "gear.html")
    body = put(shell("gear.html"), '<p class="amsg">Loading the guide…</p>', src_block(src, cls), "gear.html")
    return page(head, body, "")


def build_world(name: str, world: str) -> str:
    head, src, cls = split((ROOT / name).read_text(encoding="utf-8"), name)
    body = put(away_from_home(shell("index.html")), '<div id="shelves"></div>',
               f'<div id="shelves">{src_block(src, cls)}</div>', name)
    return page(head, body, f' data-world="{world}"')


def build_home() -> str:
    head, _, _ = split((ROOT / "index.html").read_text(encoding="utf-8"), "index.html")
    return page(head, shell("index.html"), "")


def build_store() -> str:
    """store.html is new. Its <head> starts from the shop page's head."""
    source = ROOT / ("store.html" if (ROOT / "store.html").exists() else "shop.html")
    head, _, _ = split(source.read_text(encoding="utf-8"), source.name)
    head = head.replace("shop.html", "store.html")
    head = head.replace("The XFD Shop", "The XFD Store")
    return page(head, shell("store.html"), "")


SHOP_REDIRECT = """<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>The XFD Store | XFD Studios</title>
    <link rel="canonical" href="https://xfdstudios.github.io/store.html">
    <meta name="robots" content="noindex, follow">
    <meta http-equiv="refresh" content="0; url=store.html">
    <script>location.replace("store.html" + location.search + (location.hash || "#originals"));</script>
  </head>
  <body><p><a href="store.html">The XFD shop moved to the XFD Store.</a></p></body>
</html>
"""


def main() -> None:
    known = {a["id"] for a in json.loads((ROOT / "articles.json").read_text(encoding="utf-8"))}
    count = 0
    for path in sorted((ROOT / "articles").glob("*.html")):
        if path.stem not in known:
            continue
        path.write_text(build_article(path), encoding="utf-8")
        count += 1
    (ROOT / "store.html").write_text(build_store(), encoding="utf-8")
    (ROOT / "shop.html").write_text(SHOP_REDIRECT, encoding="utf-8")  # old links keep working
    (ROOT / "index.html").write_text(build_home(), encoding="utf-8")
    (ROOT / "gear.html").write_text(build_gear(), encoding="utf-8")
    for name in INFO_PAGES:
        (ROOT / name).write_text(build_info(name), encoding="utf-8")
    for name, world in WORLD_PAGES.items():
        (ROOT / name).write_text(build_world(name, world), encoding="utf-8")
    print(f"wrapped {count} article pages, {len(WORLD_PAGES)} world pages, "
          f"{len(INFO_PAGES)} info pages, gear, store and home")


if __name__ == "__main__":
    main()
