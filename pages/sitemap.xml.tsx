import type { GetServerSideProps } from "next";
import { getSitemap } from "../lib/guides";

// Served by the app, not from public/, so scheduled guides appear in it on their publish date.
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "application/xml");
  res.end(getSitemap());
  return { props: {} };
};

export default function Sitemap() {
  return null;
}
