#!/usr/bin/env python3
"""Publish scheduled guides.

Each post lives in content/scheduled/<slug>.html: a JSON header between <!--meta and -->,
then the article body HTML. content/scheduled/schedule.json lists slugs with
publish dates. Publishing writes content/guides/<slug>.{json,html}, which pages/[slug].tsx renders,
and updates content/guide-list.json and content/sitemap.xml. Deploy afterwards with ./deploy.sh.

  python3 scripts/publish.py            # publish every post whose date <= today (UTC)
  python3 scripts/publish.py --schedule # add every written post now; the site shows each one from its date
  python3 scripts/publish.py --next     # publish only the next unpublished post, ignoring dates
  python3 scripts/publish.py --render SLUG  # write one post to content/guides without touching lists
  python3 scripts/publish.py --status
"""
import datetime, html, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCHED = ROOT / "content" / "scheduled"
GUIDES = ROOT / "content" / "guides"
GUIDE_LIST = ROOT / "content" / "guide-list.json"
SITE = "https://punjabispeechtotext.com"
FONTS = ("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700"
         "&family=Noto+Sans+Gurmukhi:wght@400;600&family=Noto+Sans+Devanagari:wght@400;600"
         "&family=Noto+Nastaliq+Urdu:wght@400;600&display=swap")

def load(slug):
    raw = (SCHED / f"{slug}.html").read_text(encoding="utf-8")
    m = re.match(r"\s*<!--meta\s*(\{.*?\})\s*-->\s*(.*)", raw, re.S)
    meta = json.loads(m.group(1))
    return meta, m.group(2).strip()

def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

def slugify(t):
    t = re.sub(r"<[^>]+>", "", t).lower()
    t = re.sub(r"[^a-z0-9]+", "-", t).strip("-")
    return t or "section"

def add_ids(body):
    toc = []
    def rep(m):
        attrs, inner = m.group(1), m.group(2)
        if "id=" in attrs:
            hid = re.search(r'id="([^"]+)"', attrs).group(1)
        else:
            hid = slugify(inner)
        toc.append((hid, re.sub(r"<[^>]+>", "", inner)))
        return f'<h2 id="{hid}">{inner}</h2>'
    body = re.sub(r"<h2([^>]*)>(.*?)</h2>", rep, body)
    return body, toc

def esc(s): return html.escape(s, quote=True)

def render(slug, published):
    meta, body = load(slug)
    body, toc = add_ids(body)
    words = len(re.sub(r"<[^>]+>", " ", body).split())
    mins = max(4, round(words / 200))
    url = f"{SITE}/{slug}.html"
    d = datetime.date.fromisoformat(published)
    nice = d.strftime("%B ") + str(d.day) + d.strftime(", %Y")
    post = {"@context": "https://schema.org", "@type": "BlogPosting", "headline": meta["title"],
            "description": meta["description"], "datePublished": published, "dateModified": published,
            "author": {"@type": "Person", "name": "Jyoti Jaswal", "url": f"{SITE}/about.html"},
            "publisher": {"@type": "Organization", "name": "PunjabiSpeechToText.com",
                          "logo": {"@type": "ImageObject", "url": f"{SITE}/images/icon-512.png"}},
            "mainEntityOfPage": url, "inLanguage": "en", "wordCount": words,
            "keywords": ", ".join(meta.get("keywords", []))}
    # optional 1200x675 illustration; older posts fall back to the site icon
    image = meta.get("image", "images/icon-512.png")
    post["image"] = f"{SITE}/{image}"
    card_type = "summary_large_image" if meta.get("image") else "summary"
    crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": f"{SITE}/"},
        {"@type": "ListItem", "position": 2, "name": "Guides", "item": f"{SITE}/blogs.html"},
        {"@type": "ListItem", "position": 3, "name": meta["h1"], "item": url}]}
    ld = [post, crumbs]
    if meta.get("faq"):
        ld.append({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in meta["faq"]]})
        body += '\n<h2 id="faq">Quick answers</h2>\n<div class="faq">' + "".join(
            f"<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>" for q, a in meta["faq"]) + "</div>"
        toc.append(("faq", "Quick answers"))
    href, label, heading, text = meta["tool"]
    guide = {
        "slug": slug, "title": meta["title"], "description": meta["description"], "canonical": url,
        "ogType": "article", "image": f"{SITE}/{image}", "twitterCard": card_type, "fonts": FONTS,
        "published": published, "modified": published, "tag": meta["tag"], "h1": html.unescape(meta["h1"]),
        "byline": f"Published {nice} · {mins} min read",
        "tool": {"href": href, "label": label, "heading": heading, "text": text},
        "related": [{"href": h, "title": t} for h, t in meta["related"]],
        "toc": [{"id": i, "title": html.unescape(t)} for i, t in toc],
        "jsonLd": ld}
    write_json(GUIDES / f"{slug}.json", guide)
    (GUIDES / f"{slug}.html").write_text(body + "\n", encoding="utf-8")
    return meta, mins

def add_to_lists(slug, meta, mins, published):
    url = f"{SITE}/{slug}.html"
    listing = json.loads(GUIDE_LIST.read_text(encoding="utf-8"))
    if not any(card["slug"] == slug for card in listing["cards"]):
        name = html.unescape(re.sub(r"<[^>]+>", "", meta["h1"]))
        # newest posts go right after the featured "Start here" card
        listing["cards"].insert(1, {"slug": slug, "tag": meta["tag"], "title": name, "text": meta["card"],
                                    "meta": f"{mins} min read · Jyoti Jaswal"})
        listing["itemList"].append({"slug": slug, "name": name})
        write_json(GUIDE_LIST, listing)
    s = (ROOT / "content" / "sitemap.xml").read_text(encoding="utf-8")
    if f"<loc>{url}</loc>" not in s:
        line = f"  <url><loc>{url}</loc><lastmod>{published}</lastmod><priority>0.8</priority></url>\n"
        s = s.replace('  <url><loc>https://punjabispeechtotext.com/hindi-typing.html', line + '  <url><loc>https://punjabispeechtotext.com/hindi-typing.html', 1)
        (ROOT / "content" / "sitemap.xml").write_text(s, encoding="utf-8")
    else:
        (ROOT / "content" / "sitemap.xml").write_text(s, encoding="utf-8")

def main():
    sched_path = SCHED / "schedule.json"
    sched = json.loads(sched_path.read_text())
    today = datetime.datetime.now(datetime.timezone.utc).date().isoformat()
    args = sys.argv[1:]
    if args[:1] == ["--status"]:
        for p in sched:
            print(p["date"], "PUBLISHED " + p.get("published", "") if p.get("published") else "pending  ", p["slug"])
        return
    if args[:1] == ["--render"]:
        render(args[1], today); print("rendered", args[1]); return
    done = []
    for p in sched:
        if p.get("published"):
            continue
        if args[:1] in (["--next"], ["--schedule"]) or p["date"] <= today:
            # a future date keeps the guide hidden on the site until that day
            date = max(p["date"], today) if args[:1] == ["--schedule"] else today
            meta, mins = render(p["slug"], date)
            add_to_lists(p["slug"], meta, mins, date)
            p["published"] = date
            done.append(p["slug"])
            if args[:1] == ["--next"]:
                break
    sched_path.write_text(json.dumps(sched, indent=2) + "\n")
    print("published:", " ".join(done) if done else "nothing due")

if __name__ == "__main__":
    main()
