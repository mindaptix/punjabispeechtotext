import fs from "node:fs";
import path from "node:path";
import type { GuideCard } from "../components/GuideCards";
import guideList from "../content/guide-list.json";
import type { ArticleMeta, PageMeta } from "./seo";

const CONTENT_DIR = path.join(process.cwd(), "content");
const GUIDES_DIR = path.join(CONTENT_DIR, "guides");

/** How often, in seconds, pages re-check whether a scheduled guide has become due. */
export const REVALIDATE_SECONDS = 600;

export type Guide = PageMeta &
  ArticleMeta & {
    slug: string;
    tag: string;
    h1: string;
    byline: string;
    tool: { href: string; label: string; heading: string; text: string };
    related: { href: string; title: string }[];
    toc: { id: string; title: string }[];
    jsonLd: object[];
  };

export type GuideList = { cards: GuideCard[]; itemList: { slug: string; name: string }[] };

function readGuide(slug: string): Guide {
  return JSON.parse(fs.readFileSync(path.join(GUIDES_DIR, `${slug}.json`), "utf8"));
}

/** Guides whose publish date has arrived (UTC). Later-dated guides stay hidden everywhere until then. */
function getLiveGuides(): Map<string, Guide> {
  const today = new Date().toISOString().slice(0, 10);
  const guides = fs
    .readdirSync(GUIDES_DIR)
    .filter((file) => file.endsWith(".json"))
    .map((file) => readGuide(file.slice(0, -".json".length)))
    .filter((guide) => guide.published <= today);
  return new Map(guides.map((guide) => [guide.slug, guide]));
}

export function getLiveGuideSlugs(): string[] {
  return [...getLiveGuides().keys()];
}

/** Returns null for unknown guides and for guides that are not due yet. */
export function getGuide(slug: string): { guide: Guide; body: string } | null {
  const guide = getLiveGuides().get(slug);
  if (!guide) return null;
  return { guide, body: fs.readFileSync(path.join(GUIDES_DIR, `${slug}.html`), "utf8") };
}

export function getGuideList(): GuideList {
  const live = getLiveGuides();
  const { cards, itemList } = guideList as GuideList;
  return {
    cards: cards.filter((card) => live.has(card.slug)),
    itemList: itemList.filter((item) => live.has(item.slug)),
  };
}

/** content/sitemap.xml without guides that are not due yet. */
export function getSitemap(): string {
  const live = getLiveGuides();
  const known = new Set((guideList as GuideList).itemList.map((item) => item.slug));
  const newest = [...live.values()]
    .map((guide) => guide.published)
    .sort()
    .at(-1);
  return fs
    .readFileSync(path.join(CONTENT_DIR, "sitemap.xml"), "utf8")
    .split("\n")
    .filter((line) => {
      const slug = line.match(/\/([a-z0-9-]+)\.html<\/loc>/)?.[1];
      return !slug || !known.has(slug) || live.has(slug);
    })
    .map((line) =>
      line.includes("/blogs.html</loc>") ? line.replace(/<lastmod>[^<]*/, `<lastmod>${newest}`) : line,
    )
    .join("\n");
}
