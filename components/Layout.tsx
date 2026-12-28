import type { ReactNode } from "react";
import type { ArticleMeta, PageMeta } from "../lib/seo";
import CookieBanner from "./CookieBanner";
import Footer from "./Footer";
import Header, { type NavHref } from "./Header";
import Seo from "./Seo";
import { ToastProvider } from "./Toast";

type Props = {
  meta: PageMeta;
  article?: ArticleMeta;
  jsonLd?: object[];
  current?: NavHref;
  children: ReactNode;
};

export default function Layout({ meta, article, jsonLd, current, children }: Props) {
  return (
    <>
      <Seo meta={meta} article={article} jsonLd={jsonLd} />
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header current={current} />
      <ToastProvider>
        <main id="main">{children}</main>
        <Footer />
      </ToastProvider>
      <CookieBanner />
    </>
  );
}
