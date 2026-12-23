#!/usr/bin/env python3
"""Publish scheduled guides.

Each post lives in _scheduled/<slug>.html: a JSON header between <!--meta and -->,
then the article body HTML. _scheduled/schedule.json lists slugs with publish dates.

  python3 scripts/publish.py            # publish every post whose date <= today (UTC)
  python3 scripts/publish.py --next     # publish only the next unpublished post, ignoring dates
  python3 scripts/publish.py --render SLUG  # render one post to root without touching lists
  python3 scripts/publish.py --status
"""
import datetime, html, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCHED = ROOT / "_scheduled"
SITE = "https://punjabispeechtotext.com"
FONTS = ("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700"
         "&family=Noto+Sans+Gurmukhi:wght@400;600&family=Noto+Sans+Devanagari:wght@400;600"
         "&family=Noto+Nastaliq+Urdu:wght@400;600&display=swap")

def load(slug):
    raw = (SCHED / f"{slug}.html").read_text(encoding="utf-8")
    m = re.match(r"\s*<!--meta\s*(\{.*?\})\s*-->\s*(.*)", raw, re.S)
    meta = json.loads(m.group(1))
    return meta, m.group(2).strip()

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
            "author": {"@type": "Person", "name": "Kartik Setia", "url": f"{SITE}/about.html"},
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
    tool = meta["tool"]  # [href, button label, heading, text]
    related = "".join(f'<li><a href="{h}">{esc(t)}</a></li>' for h, t in meta["related"])
    toc_html = "".join(f'<li><a href="#{i}">{esc(t)}</a></li>' for i, t in toc)
    ld_html = "\n".join(f'  <script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in ld)
    page = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(meta["title"])}</title>
  <meta name="description" content="{esc(meta["description"])}">
  <meta name="author" content="Kartik Setia">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#0f2742">
  <link rel="canonical" href="{url}">
  <link rel="icon" href="images/icon-64.png" type="image/png">
  <link rel="apple-touch-icon" href="images/icon-192.png">
  <link rel="manifest" href="site.webmanifest">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="PunjabiSpeechToText.com">
  <meta property="og:title" content="{esc(meta["title"])}">
  <meta property="og:description" content="{esc(meta["description"])}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{SITE}/{image}">
  <meta name="twitter:card" content="{card_type}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="{FONTS}" rel="stylesheet">
  <link rel="stylesheet" href="styles.css?v=4">
{ld_html}
  <meta property="article:published_time" content="{published}">
  <meta property="article:modified_time" content="{published}">
  <meta property="article:author" content="Kartik Setia">
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
<header class="site-header">
  <div class="container nav-wrap">
    <a class="brand" href="/" aria-label="PunjabiSpeechToText.com home"><img src="images/icon-64.png" alt="" width="38" height="38"><span>PunjabiSpeech<b>ToText</b></span></a>
    <nav class="site-nav" aria-label="Main navigation"><a href="/">Punjabi voice typing</a><a href="blogs.html" aria-current="page">Guides</a><a href="hindi-typing.html">Hindi</a><a href="urdu-typing.html">Urdu</a><a href="about.html">About</a><a href="contact.html">Contact</a></nav>
    <a class="nav-cta" href="/#converter">🎙 Start typing</a>
  </div>
</header>
<main id="main">
<section class="page-hero">
  <div class="container">
    <ol class="breadcrumb"><li><a href="/">Home</a></li><li><a href="blogs.html">Guides</a></li><li>{esc(meta["tag"])}</li></ol>
    <h1>{meta["h1"]}</h1>
    <p class="dek">{esc(meta["description"])}</p>
    <div class="byline"><span class="avatar" aria-hidden="true">KS</span><div><strong><a href="about.html">Kartik Setia</a></strong>Published {nice} · {mins} min read</div></div>
  </div>
</section>
<div class="container article-layout">
  <article class="prose">
{body}
    <div class="try-box"><div><strong>{esc(tool[2])}</strong><p>{esc(tool[3])}</p></div><a class="button button-primary" href="{tool[0]}">{esc(tool[1])}</a></div>
    <aside class="author-box"><span class="avatar" aria-hidden="true">KS</span><div><h2>About the author</h2><p><a href="about.html">Kartik Setia</a> builds and maintains PunjabiSpeechToText.com and writes its guides. Found an error or have a question this guide didn't answer? <a href="contact.html">Let him know</a>.</p></div></aside>
    <nav class="related" aria-label="Related guides"><h2>Read next</h2><ul>{related}</ul></nav>
  </article>
  <aside class="toc" aria-label="On this page"><h2>On this page</h2><ol>{toc_html}</ol></aside>
</div>
</main>
<footer>
  <div class="container footer-main">
    <div>
      <a class="brand" href="/"><img src="images/icon-64.png" alt="" width="38" height="38"><span>PunjabiSpeech<b>ToText</b></span></a>
      <p>A free browser tool for Punjabi voice typing in Gurmukhi, with practical guides written by Kartik Setia.</p>
    </div>
    <div><h2>Tools</h2><a href="/#converter">Punjabi voice typing</a><a href="hindi-typing.html">Hindi voice typing</a><a href="urdu-typing.html">Urdu voice typing</a></div>
    <div><h2>Guides</h2><a href="punjabi-voice-typing-guide.html">Setup guide</a><a href="punjabi-voice-typing-troubleshooting.html">Troubleshooting</a><a href="gurmukhi-proofreading-checklist.html">Proofreading checklist</a><a href="blogs.html">All guides</a></div>
    <div><h2>Site</h2><a href="about.html">About</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms of use</a><a href="editorial-policy.html">Editorial policy</a></div>
  </div>
  <div class="container footer-bottom">
    <span>© <span id="year">2026</span> PunjabiSpeechToText.com</span>
    <span>Built and maintained by Kartik Setia</span>
  </div>
</footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<aside class="cookie-banner" id="cookieBanner" aria-label="Cookie notice">
  <p>This site uses Google Analytics and Google AdSense, which may set cookies. Read the <a href="privacy.html">privacy policy</a> for details and opt-out links.</p>
  <button id="acceptCookies" type="button">OK</button>
</aside>
<script src="site-integrations.js?v=2" defer></script>
</body>
</html>
"""
    (ROOT / f"{slug}.html").write_text(page, encoding="utf-8")
    return meta, mins

def add_to_lists(slug, meta, mins, published):
    url = f"{SITE}/{slug}.html"
    b = (ROOT / "blogs.html").read_text(encoding="utf-8")
    if f'href="{slug}.html"' not in b:
        card = (f'<a class="guide-card" href="{slug}.html"><span class="tag">{esc(meta["tag"])}</span>'
                f'<h3>{meta["h1"]}</h3><p>{esc(meta["card"])}</p><p class="meta">{mins} min read · Kartik Setia</p>'
                f'<span class="more">Read the guide →</span></a>')
        # newest posts go right after the featured "Start here" card
        b = re.sub(r'(<a class="guide-card featured".*?</a>)', lambda m: m.group(1) + card, b, count=1, flags=re.S)
        m = re.search(r'(<script type="application/ld\+json">)(.*?)(</script>)', b, re.S)
        data = json.loads(m.group(2))
        items = data["mainEntity"]["itemListElement"]
        items.append({"@type": "ListItem", "position": len(items) + 1, "url": url, "name": re.sub(r"<[^>]+>", "", meta["h1"])})
        b = b[:m.start(2)] + json.dumps(data, ensure_ascii=False) + b[m.end(2):]
        n = b.count('class="guide-card')
        b = re.sub(r'<p class="dek">.*?</p>',
                   f'<p class="dek">{n} in-depth guides on typing, reading and learning Punjabi, plus Hindi and Urdu typing. Each one answers a real question people run into.</p>', b, count=1)
        b = b.replace("In-depth, practical guides to Punjabi voice typing: setup, troubleshooting, accents, Gurmukhi proofreading, punctuation, fonts and real-life workflows.",
                      "In-depth, practical guides to Punjabi, Hindi and Urdu typing: voice typing setup, troubleshooting, proofreading, fonts, keyboards and real-life workflows.")
        (ROOT / "blogs.html").write_text(b, encoding="utf-8")
    s = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    s = re.sub(r"(<loc>https://punjabispeechtotext.com/blogs.html</loc><lastmod>)[^<]+", r"\g<1>" + published, s)
    if f"<loc>{url}</loc>" not in s:
        line = f"  <url><loc>{url}</loc><lastmod>{published}</lastmod><priority>0.8</priority></url>\n"
        s = s.replace('  <url><loc>https://punjabispeechtotext.com/hindi-typing.html', line + '  <url><loc>https://punjabispeechtotext.com/hindi-typing.html', 1)
        (ROOT / "sitemap.xml").write_text(s, encoding="utf-8")
    else:
        (ROOT / "sitemap.xml").write_text(s, encoding="utf-8")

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
        if args[:1] == ["--next"] or p["date"] <= today:
            meta, mins = render(p["slug"], today)
            add_to_lists(p["slug"], meta, mins, today)
            p["published"] = today
            done.append(p["slug"])
            if args[:1] == ["--next"]:
                break
    sched_path.write_text(json.dumps(sched, indent=2) + "\n")
    print("published:", " ".join(done) if done else "nothing due")

if __name__ == "__main__":
    main()
