import Layout from "../components/Layout";
import type { PageMeta } from "../lib/seo";
import Converter from "../components/Converter";
import { hindiConverter } from "../lib/converters";

const meta: PageMeta = {
  title: "Hindi Voice Typing Online – Free Hindi Speech to Text",
  description:
    "Speak Hindi and get editable Devanagari text in your browser. Free, no sign-up. Choose a Hindi font and download as DOC or PDF.",
  canonical: "https://punjabispeechtotext.com/hindi-typing.html",
  ogType: "website",
  image: "https://punjabispeechtotext.com/images/icon-512.png",
  twitterCard: "summary",
  fonts:
    "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Noto+Sans+Gurmukhi:wght@400;600&family=Noto+Sans+Devanagari:wght@400;600&family=Noto+Serif+Devanagari:wght@400;600&family=Mukta:wght@400;600&family=Hind:wght@400;600&display=swap",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Hindi Voice Typing",
    url: "https://punjabispeechtotext.com/hindi-typing.html",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (Chrome or Edge browser)",
    inLanguage: ["hi", "en"],
    description:
      "Speak Hindi and get editable Devanagari text in your browser. Free, no sign-up. Choose a Hindi font and download as DOC or PDF.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    creator: {
      "@type": "Person",
      name: "Kartik Setia",
      url: "https://punjabispeechtotext.com/about.html",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is Hindi voice typing free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. There's no account and no limit.",
        },
      },
      {
        "@type": "Question",
        name: "Why does it stop listening after a while?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The browser's speech service ends a session after a pause. Press the button again; new text is added to the end.",
        },
      },
      {
        "@type": "Question",
        name: "Can I use it on my phone?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, in Chrome on Android. On iPhone, browser support varies; the iPhone keyboard's Hindi dictation is an alternative.",
        },
      },
    ],
  },
];

export default function HindiTypingPage() {
  return (
    <Layout meta={meta} jsonLd={jsonLd} current="hindi-typing.html">
      <section className="tool-hero language-tool">
        <div className="container">
          <div className="tool-hero-copy">
            <h1>
              Hindi Voice Typing{" "}
              <span className="pa" lang="hi">
                हिंदी बोलें, देवनागरी में लिखें
              </span>
            </h1>
            <p>
              Speak in Hindi and your words appear as editable Devanagari text. Pick a font, correct the
              result, and copy or download it.
            </p>
            <ul className="hero-points">
              <li>Free, no sign-up</li>
              <li>Unicode Devanagari</li>
              <li>Copy, DOC or PDF</li>
            </ul>
          </div>
          <Converter config={hindiConverter} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="prose" style={{ margin: "0 auto" }}>
            <h2>How to use Hindi voice typing</h2>
            <ol>
              <li>
                Open this page in Chrome or Edge and press <strong>Start Hindi typing</strong>.
              </li>
              <li>Allow microphone access when the browser asks.</li>
              <li>Wait for "Listening in Hindi…", then speak a complete sentence at your normal pace.</li>
              <li>Press stop, then correct names, numbers and punctuation in the editor.</li>
              <li>Copy the text, or download it as a Word document or PDF in the font you chose.</li>
            </ol>
            <h2>Getting cleaner Hindi text</h2>
            <ul>
              <li>
                <strong>Add the पूर्ण विराम (।) yourself.</strong> Recognition returns words without
                punctuation.
              </li>
              <li>
                <strong>Check nasal marks:</strong> chandrabindu and anusvara (हाँ, में, हैं) are often dropped or
                swapped in fast speech.
              </li>
              <li>
                <strong>Watch nukta words:</strong> ज़/ज, फ़/फ in words like ज़रूर and फ़ोन. Both forms are common;
                be consistent.
              </li>
              <li>
                <strong>English words</strong> usually come out in Devanagari (मोबाइल, मीटिंग). Type them in
                Latin letters if you need that.
              </li>
              <li>
                <strong>Type numbers and names</strong> rather than dictating them.
              </li>
            </ul>
            <h2>Choosing a Hindi font</h2>
            <p>
              Noto Sans Devanagari, Mukta and Hind are clean and easy to read on screens. Noto Serif
              Devanagari has a more traditional, bookish look that suits printed letters. These four load from
              the web, so they look the same on every device and in your PDF. Mangal and Kokila are Windows
              fonts and are only used if they're installed on your computer.
            </p>
            <h2>Privacy and limits</h2>
            <p>
              The audio is processed by your browser's speech service (Google's, in Chrome). This website
              doesn't store your audio or text, and nothing is saved when you close the page, so download
              anything you want to keep. Automatic transcription is a drafting aid; check important documents
              carefully. Many of the tips in our{" "}
              <a href="punjabi-voice-typing-guide.html">Punjabi setup guide</a> and{" "}
              <a href="punjabi-voice-typing-troubleshooting.html">troubleshooting guide</a> apply to Hindi
              too.
            </p>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <h2>Hindi voice typing FAQ</h2>
          </div>
          <div className="faq">
            <details open>
              <summary>Is Hindi voice typing free?</summary>
              <p>Yes. There's no account and no limit.</p>
            </details>
            <details>
              <summary>Why does it stop listening after a while?</summary>
              <p>
                The browser's speech service ends a session after a pause. Press the button again; new text is
                added to the end.
              </p>
            </details>
            <details>
              <summary>Can I use it on my phone?</summary>
              <p>
                Yes, in Chrome on Android. On iPhone, browser support varies; the iPhone keyboard's Hindi
                dictation is an alternative.
              </p>
            </details>
          </div>
        </div>
      </section>
    </Layout>
  );
}
