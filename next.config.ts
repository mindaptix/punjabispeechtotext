import type { NextConfig } from "next";

const SITE = "https://punjabispeechtotext.com";

// Every page has exactly one URL that Google sees: https://punjabispeechtotext.com/<page>.html
// (home page = https://punjabispeechtotext.com/). Page files are therefore named <page>.html.tsx.
const RETIRED_PAGES: Record<string, string> = {
  "/index.html": "/",
  "/punjabivoicetyping.html": "/",
  "/blog-punjabi-speech-to-text.html": "/punjabi-voice-typing-guide.html",
  "/how-punjabi-speech-recognition-works.html": "/punjabi-voice-typing-guide.html",
  "/blog-punjabi-typing-tools.html": "/gurmukhi-shahmukhi-unicode-fonts.html",
  "/blog-punjabi-typing.html": "/gurmukhi-shahmukhi-unicode-fonts.html",
  "/blog-punjabi-voice-typing.html": "/punjabi-accents-speech-recognition.html",
};

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // www -> non-www (http -> https is handled by Cloudflare)
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.punjabispeechtotext.com" }],
        destination: `${SITE}/:path*`,
        statusCode: 301,
      },
      ...Object.entries(RETIRED_PAGES).map(([source, target]) => ({
        source: source.replace(".", "\\."),
        destination: `${SITE}${target}`,
        statusCode: 301 as const,
      })),
    ];
  },
};

export default nextConfig;
