# Punjabi Speech to Text

A responsive, SEO-friendly Punjabi voice typing website. It uses the browser's Web Speech API with the `pa-IN` language locale and requires no build step.

## Run locally

Serve the folder over HTTP (microphone access works on `localhost` or HTTPS):

```bash
npx serve .
```

Open the local URL in the latest Chrome or Edge.

## Before production

If the production domain is not `https://punjabispeechtotext.com`, replace that URL in:

- `index.html` (canonical, Open Graph and structured data)
- `robots.txt`
- `sitemap.xml`

Deploy over HTTPS so the browser can request microphone access.

## AdSense launch checklist

1. Replace the provisional domain and create the contact email shown on the site.
2. Publish the site and confirm every sitemap URL is accessible.
3. Connect Search Console, submit `sitemap.xml`, and wait for useful pages to be indexed.
4. Add your real AdSense `ca-pub-...` script only after receiving the publisher ID.
5. Create `ads.txt` using the exact line provided inside your AdSense account.
6. Use a Google-certified consent management platform where required for EEA/UK/Swiss visitors.
7. Never label advertisements as downloads, navigation or tool controls, and never ask visitors to click them.

## Scheduled guides

Upcoming guides live in `_scheduled/` (one HTML body file per post, with a JSON meta header) and `_scheduled/schedule.json` lists their publish dates (one every 3 days). Do not upload `_scheduled/` or `scripts/` to the server.

```bash
python3 scripts/publish.py --status   # what's published / pending
python3 scripts/publish.py            # publish every post that is due today
```

Publishing renders `<slug>.html` in the root, adds a card to `blogs.html` (and its ItemList schema) and adds the URL to `sitemap.xml`. Then upload `<slug>.html`, `blogs.html`, `sitemap.xml` (and `styles.css` if it changed) to `public_html` on Hostinger.
