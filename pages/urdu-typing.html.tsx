import Layout from "../components/Layout";
import type { PageMeta } from "../lib/seo";
import Converter from "../components/Converter";
import { urduConverter } from "../lib/converters";

const meta: PageMeta = {
  title: "Urdu Voice Typing Online – Free Urdu Speech to Text",
  description:
    "Speak Urdu and get editable right-to-left Urdu text in your browser. Free, no sign-up. Choose a Nastaliq or Naskh font and download as DOC or PDF.",
  canonical: "https://punjabispeechtotext.com/urdu-typing.html",
  ogType: "website",
  image: "https://punjabispeechtotext.com/images/icon-512.png",
  twitterCard: "summary",
  fonts:
    "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Noto+Sans+Gurmukhi:wght@400;600&family=Noto+Nastaliq+Urdu:wght@400;600&family=Noto+Naskh+Arabic:wght@400;600&family=Noto+Sans+Arabic:wght@400;600&family=Gulzar&display=swap",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Urdu Voice Typing",
    url: "https://punjabispeechtotext.com/urdu-typing.html",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (Chrome or Edge browser)",
    inLanguage: ["ur", "en"],
    description:
      "Speak Urdu and get editable right-to-left Urdu text in your browser. Free, no sign-up. Choose a Nastaliq or Naskh font and download as DOC or PDF.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    creator: {
      "@type": "Person",
      name: "Jyoti Jaswal",
      url: "https://punjabispeechtotext.com/about.html",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Does the editor support right-to-left text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The editor and both download formats use right-to-left direction.",
        },
      },
      {
        "@type": "Question",
        name: "Can I use a Nastaliq font?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Noto Nastaliq Urdu and Gulzar load from the web on any device.",
        },
      },
      {
        "@type": "Question",
        name: "Is it free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. No account and no limit.",
        },
      },
    ],
  },
];

export default function UrduTypingPage() {
  return (
    <Layout meta={meta} jsonLd={jsonLd} current="urdu-typing.html">
      <section className="tool-hero language-tool">
        <div className="container">
          <div className="tool-hero-copy">
            <h1>
              Urdu Voice Typing{" "}
              <span className="pa" lang="ur" dir="rtl">
                اردو بولیں، اردو میں لکھیں
              </span>
            </h1>
            <p>
              Speak in Urdu and your words appear as editable right-to-left Urdu text. Choose a Nastaliq or
              Naskh font, then copy or download it.
            </p>
            <ul className="hero-points">
              <li>Free, no sign-up</li>
              <li>Right-to-left editor</li>
              <li>Copy, DOC or PDF</li>
            </ul>
          </div>
          <Converter config={urduConverter} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="prose" style={{ margin: "0 auto" }}>
            <h2>How to use Urdu voice typing</h2>
            <ol>
              <li>
                Open this page in Chrome or Edge and press <strong>Start Urdu typing</strong>.
              </li>
              <li>Allow microphone access when the browser asks.</li>
              <li>Wait for "Listening in Urdu…", then speak a complete sentence at a normal pace.</li>
              <li>
                Press stop and review the text. The editor is right to left, so punctuation and cursor
                movement follow Urdu reading order.
              </li>
              <li>
                Copy the text, or download it as DOC or PDF. Both keep the right-to-left direction and your
                chosen font.
              </li>
            </ol>
            <h2>Getting cleaner Urdu text</h2>
            <ul>
              <li>
                <strong>Add the full stop (۔) yourself.</strong> Recognition doesn't insert punctuation.
              </li>
              <li>
                <strong>Check similar-sounding letters:</strong> ز ذ ض ظ, and س ص ث, sound alike in everyday
                Urdu but are spelled differently. The recognizer usually picks the common spelling, but less
                common words are worth checking.
              </li>
              <li>
                <strong>Names and English terms</strong> are the weakest point. Type them.
              </li>
              <li>
                <strong>Mixed Urdu-English sentences</strong> come out in Urdu script. Type English words in
                Latin letters if you need them that way.
              </li>
            </ul>
            <h2>Choosing an Urdu font</h2>
            <p>
              Noto Nastaliq Urdu and Gulzar give the flowing Nastaliq style used in Urdu newspapers and books.
              Noto Naskh Arabic is more compact and easier to read at small sizes, and Noto Sans Arabic suits
              short labels. These load from the web. Jameel Noori Nastaleeq is popular in Pakistan and is used
              if it's installed on your computer.
            </p>
            <h2>Urdu, Punjabi and Shahmukhi</h2>
            <p>
              This page recognizes Urdu, not Punjabi. If you speak Punjabi and want Shahmukhi script, this
              page won't give you correct Punjabi spellings, and our Punjabi tool writes Gurmukhi only. The{" "}
              <a href="gurmukhi-shahmukhi-unicode-fonts.html">Gurmukhi and Shahmukhi guide</a> explains the
              difference.
            </p>
            <h2>Privacy and limits</h2>
            <p>
              The audio is processed by your browser's speech service (Google's, in Chrome). This website
              doesn't store your audio or text, and nothing is saved when you close the page. Check important
              text carefully before use. The{" "}
              <a href="punjabi-voice-typing-troubleshooting.html">troubleshooting guide</a> covers microphone
              and browser problems for all languages.
            </p>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <h2>Urdu voice typing FAQ</h2>
          </div>
          <div className="faq">
            <details open>
              <summary>Does the editor support right-to-left text?</summary>
              <p>Yes. The editor and both download formats use right-to-left direction.</p>
            </details>
            <details>
              <summary>Can I use a Nastaliq font?</summary>
              <p>Yes. Noto Nastaliq Urdu and Gulzar load from the web on any device.</p>
            </details>
            <details>
              <summary>Is it free?</summary>
              <p>Yes. No account and no limit.</p>
            </details>
          </div>
        </div>
      </section>
    </Layout>
  );
}
