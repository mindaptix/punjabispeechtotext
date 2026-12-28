import fs from "node:fs";
import path from "node:path";
import type { ArticleMeta, PageMeta } from "./seo";

const GUIDES_DIR = path.join(process.cwd(), "content", "guides");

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

export function getGuideSlugs(): string[] {
  return fs
    .readdirSync(GUIDES_DIR)
    .filter((file) => file.endsWith(".json"))
    .map((file) => file.slice(0, -".json".length));
}

export function getGuide(slug: string): { guide: Guide; body: string } {
  const read = (ext: string) => fs.readFileSync(path.join(GUIDES_DIR, `${slug}.${ext}`), "utf8");
  return { guide: JSON.parse(read("json")) as Guide, body: read("html") };
}
