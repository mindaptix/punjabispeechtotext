# Punjabi Speech to Text

A responsive, SEO-friendly Punjabi voice typing website built with Next.js (Pages Router). It uses the browser's Web Speech API with the `pa-IN` language locale.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000 (microphone access works on localhost or HTTPS)
npm run build && npm start
```

Use the latest Chrome or Edge for voice typing.

## Structure

- `pages/<page>.html.tsx`: one file per page. The `.html` is deliberate: it keeps every public URL exactly as Google has indexed it. `/about` (without `.html`) is a 404, as before.
- `pages/[slug].tsx`: renders every guide in `content/guides/`.
- `components/Seo.tsx`: title, meta, canonical, Open Graph and JSON-LD tags for all pages.
- `components/Converter.tsx`, `lib/converters.tsx`: the voice typing tool and its Punjabi, Hindi and Urdu settings.
- `lib/integrations.ts`: Google Analytics and AdSense.
- `next.config.ts`: 301 redirects for www, `/index.html` and retired pages.
- `content/sitemap.xml`: served at `/sitemap.xml` by `pages/sitemap.xml.tsx`.
- `public/`: `robots.txt`, `ads.txt`, images and the Search Console file.

## Deploy

```bash
./deploy.sh
```

Uploads the current commit to the Mindaptix server, builds it there and restarts the pm2 app `punjabispeechtotext` on `127.0.0.1:3009`. The domain reaches it through the server's Cloudflare Tunnel.

## AdSense launch checklist

1. Replace the provisional domain and create the contact email shown on the site.
2. Publish the site and confirm every sitemap URL is accessible.
3. Connect Search Console, submit `sitemap.xml`, and wait for useful pages to be indexed.
4. Add your real AdSense `ca-pub-...` script only after receiving the publisher ID.
5. Create `ads.txt` using the exact line provided inside your AdSense account.
6. Use a Google-certified consent management platform where required for EEA/UK/Swiss visitors.
7. Never label advertisements as downloads, navigation or tool controls, and never ask visitors to click them.

## Scheduled guides

Upcoming guides live in `content/scheduled/` (one HTML body file per post, with a JSON meta header) and `content/scheduled/schedule.json` lists their publish dates.

```bash
python3 scripts/publish.py --status   # what's published / pending
python3 scripts/publish.py            # publish every post that is due today
python3 scripts/publish.py --schedule # add every written post now; each appears on its own date
```

Publishing adds the guide to `content/guides/`, `content/guide-list.json` (cards and ItemList schema on the Guides page) and `content/sitemap.xml`. Commit the result, then run `./deploy.sh`. A guide with a future publish date stays hidden (page, Guides list and sitemap) until that date (UTC), then appears within about 10 minutes, with no redeploy.
