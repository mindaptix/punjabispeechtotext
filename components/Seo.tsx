import Head from "next/head";
import { SITE_NAME, type ArticleMeta, type PageMeta } from "../lib/seo";

type Props = { meta: PageMeta; article?: ArticleMeta; jsonLd?: object[] };

export default function Seo({ meta, article, jsonLd = [] }: Props) {
  return (
    <Head>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      {article && <meta name="author" content="Jyoti Jaswal" />}
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <meta name="theme-color" content="#0f2742" />
      <link rel="canonical" href={meta.canonical} />
      <link rel="icon" href="images/icon-64.png" type="image/png" />
      <link rel="apple-touch-icon" href="images/icon-192.png" />
      <link rel="manifest" href="site.webmanifest" />
      <meta property="og:type" content={meta.ogType} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={meta.canonical} />
      <meta property="og:image" content={meta.image} />
      <meta name="twitter:card" content={meta.twitterCard} />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href={meta.fonts} rel="stylesheet" />
      {jsonLd.map((data, index) => (
        <script
          key={`ld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
      ))}
      {article && <meta property="article:published_time" content={article.published} />}
      {article && <meta property="article:modified_time" content={article.modified} />}
      {article && <meta property="article:author" content="Jyoti Jaswal" />}
    </Head>
  );
}
