export const SITE_NAME = "PunjabiSpeechToText.com";

export type PageMeta = {
  title: string;
  description: string;
  canonical: string;
  ogType: string;
  image: string;
  twitterCard: string;
  /** Google Fonts stylesheet URL; each page loads only the scripts it needs. */
  fonts: string;
};

export type ArticleMeta = { published: string; modified: string };
