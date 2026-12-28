import Layout from "../components/Layout";
import type { PageMeta } from "../lib/seo";
import Converter from "../components/Converter";
import { punjabiConverter } from "../lib/converters";

const meta: PageMeta = {
  title: "Punjabi Speech to Text – Free Punjabi Voice Typing in Gurmukhi",
  description:
    "Speak Punjabi and get editable Gurmukhi text in your browser. Free, no sign-up. Choose a Gurmukhi font, then copy or download as DOC or PDF.",
  canonical: "https://punjabispeechtotext.com/",
  ogType: "website",
  image: "https://punjabispeechtotext.com/images/icon-512.png",
  twitterCard: "summary",
  fonts:
    "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Noto+Sans+Gurmukhi:wght@400;600&family=Noto+Serif+Gurmukhi:wght@400;600&family=Mukta+Mahee:wght@400;600&family=Baloo+Paaji+2:wght@400;600&family=Anek+Gurmukhi:wght@400;600&display=swap",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Punjabi Speech to Text",
    url: "https://punjabispeechtotext.com/",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (Chrome or Edge browser)",
    description: "Free browser tool that turns spoken Punjabi into editable Unicode Gurmukhi text.",
    inLanguage: ["pa", "en"],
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
        name: "Is this Punjabi voice typing tool free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. There's no account, no trial and no word limit. The site is supported by advertising.",
        },
      },
      {
        "@type": "Question",
        name: "Which browser should I use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Google Chrome on a computer or Android phone works best. Microsoft Edge usually works too. Safari support varies by device, and Firefox doesn't support browser speech recognition.",
        },
      },
      {
        "@type": "Question",
        name: "Is my voice recorded or stored?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "This website doesn't receive or store your audio or text. Your browser sends the audio to its own speech service (Google's, in Chrome) to turn it into text. Avoid dictating passwords or confidential information.",
        },
      },
      {
        "@type": "Question",
        name: "Does it add punctuation automatically?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. You'll get words without punctuation. Add । and commas afterwards; the punctuation guide shows a quick method.",
        },
      },
      {
        "@type": "Question",
        name: "Can it write Shahmukhi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. The output is Unicode Gurmukhi only.",
        },
      },
      {
        "@type": "Question",
        name: "Will my text be saved if I close the page?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Nothing is saved automatically. Copy the text or download it as DOC or PDF before you leave the page.",
        },
      },
      {
        "@type": "Question",
        name: "Can it transcribe an audio or video file?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Not directly. It listens to your microphone live. For recordings, play a sentence, pause, and repeat it yourself. This 'respeaking' method is explained in the use cases guide.",
        },
      },
    ],
  },
];

export default function HomePage() {
  return (
    <Layout meta={meta} jsonLd={jsonLd} current="/">
      <section className="tool-hero">
        <div className="container">
          <div className="tool-hero-copy">
            <h1>
              Punjabi Speech to Text{" "}
              <span className="pa" lang="pa">
                ਬੋਲੋ ਪੰਜਾਬੀ, ਲਿਖੋ ਗੁਰਮੁਖੀ
              </span>
            </h1>
            <p>
              Press the mic, speak in Punjabi, and your words appear as editable Gurmukhi text. Fix anything
              you like, then copy it or download it.
            </p>
            <ul className="hero-points">
              <li>Free, no sign-up</li>
              <li>Unicode Gurmukhi</li>
              <li>Copy, DOC or PDF</li>
            </ul>
          </div>
          <Converter config={punjabiConverter} />
        </div>
      </section>
      <section className="section" id="how-it-works">
        <div className="container">
          <div className="section-head center">
            <span className="kicker">How it works</span>
            <h2>Three steps, no setup</h2>
            <p>The tool uses your browser's built-in speech recognition set to Punjabi.</p>
          </div>
          <div className="steps">
            <div className="step">
              <h3>Allow the microphone</h3>
              <p>Press "Start speaking". The first time, your browser asks for permission. Choose Allow.</p>
            </div>
            <div className="step">
              <h3>Speak a sentence or two</h3>
              <p>
                Talk at your normal pace. Words appear and settle as the recognizer hears more. Press stop
                when you're done.
              </p>
            </div>
            <div className="step">
              <h3>Fix, then copy or save</h3>
              <p>
                Correct names and small spelling slips right in the box, add ।, then copy or download as DOC
                or PDF.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container split">
          <div>
            <span className="kicker">Better results</span>
            <h2>Tips that make the biggest difference</h2>
            <ul className="tips-list">
              <li>
                <strong>Wait for "Listening"</strong> before you speak, or the first word gets cut off.
              </li>
              <li>
                <strong>Speak in full phrases at normal speed.</strong> Word-by-word dictation is less
                accurate, not more.
              </li>
              <li>
                <strong>Use the Punjabi you'd write.</strong> Strong dialect words may be changed to standard
                forms. <a href="punjabi-accents-speech-recognition.html">Why?</a>
              </li>
              <li>
                <strong>Type names and numbers.</strong> Phone numbers, account numbers and unusual names are
                where recognition is weakest.
              </li>
              <li>
                <strong>Proofread for the usual suspects:</strong> missing bindi (ਮੈਂ, ਨਹੀਂ), missing adhak (ਕੱਲ੍ਹ,
                ਦੱਸ), and ਕਿ vs ਕੀ. <a href="gurmukhi-proofreading-checklist.html">Full checklist</a>.
              </li>
            </ul>
          </div>
          <div className="note-card">
            <h3>What to know before you start</h3>
            <ul>
              <li>
                <strong>Needs internet.</strong> Speech is processed by your browser's speech service, not on
                your device.
              </li>
              <li>
                <strong>Your privacy:</strong> this site doesn't store your audio or text. Your browser's
                speech provider (Google, in Chrome) processes the audio.{" "}
                <a href="privacy.html">Privacy policy</a>.
              </li>
              <li>
                <strong>Gurmukhi only,</strong> no Shahmukhi output.
              </li>
              <li>
                <strong>No automatic punctuation.</strong>{" "}
                <a href="punjabi-punctuation-voice-typing.html">Here's a quick way to add it</a>.
              </li>
              <li>
                <strong>A drafting tool.</strong> Always check text before official or published use.
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section" id="guides">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Guides</span>
            <h2>Learn to get clean Punjabi text, faster</h2>
            <p>In-depth guides by Kartik Setia, each on one specific problem.</p>
          </div>
          <div className="card-grid">
            <a className="guide-card" href="punjabi-voice-typing-guide.html">
              <span className="tag">Start here</span>
              <h3>Punjabi Voice Typing: The Complete Setup Guide</h3>
              <p>
                Browser support, your first transcript step by step, where your audio goes, and how to use
                Gboard or iPhone dictation for Punjabi instead.
              </p>
              <p className="meta">11 min read · Kartik Setia</p>
              <span className="more">Read the guide →</span>
            </a>
            <a className="guide-card" href="punjabi-voice-typing-troubleshooting.html">
              <span className="tag">Troubleshooting</span>
              <h3>Punjabi Voice Typing Not Working? Fixes That Actually Help</h3>
              <p>
                Microphone blocked, 'no speech detected', network errors, text stopping mid-sentence: what
                each problem means and how to fix it.
              </p>
              <p className="meta">9 min read · Kartik Setia</p>
              <span className="more">Read the guide →</span>
            </a>
            <a className="guide-card" href="gurmukhi-proofreading-checklist.html">
              <span className="tag">Editing</span>
              <h3>Gurmukhi Proofreading Checklist: The 10 Errors Voice Typing Makes Most</h3>
              <p>
                Missing bindi and adhak, ਕਿ vs ਕੀ, ਸ vs ਸ਼, joined words and numbers, with correct/incorrect
                pairs and a full before-and-after paragraph.
              </p>
              <p className="meta">12 min read · Kartik Setia</p>
              <span className="more">Read the guide →</span>
            </a>
            <a className="guide-card" href="punjabi-accents-speech-recognition.html">
              <span className="tag">Accuracy</span>
              <h3>Majhi, Doabi, Malwai or Puadhi: How Your Accent Affects Punjabi Voice Typing</h3>
              <p>
                Why dialect words get 'corrected' or missed, real examples from Malwa, Doaba, Majha and Puadh,
                and a dictation strategy that keeps your voice in the text.
              </p>
              <p className="meta">10 min read · Kartik Setia</p>
              <span className="more">Read the guide →</span>
            </a>
            <a className="guide-card" href="punjabi-voice-typing-use-cases.html">
              <span className="tag">Use cases</span>
              <h3>Punjabi Voice Typing in Real Life: 6 Workflows That Save Time</h3>
              <p>
                Step-by-step methods for messages, essays, formal applications (with a template), captions,
                oral history via 'respeaking', and teaching material.
              </p>
              <p className="meta">12 min read · Kartik Setia</p>
              <span className="more">Read the guide →</span>
            </a>
            <a className="guide-card" href="gurmukhi-shahmukhi-unicode-fonts.html">
              <span className="tag">Scripts &amp; fonts</span>
              <h3>Gurmukhi vs Shahmukhi, Unicode vs Legacy Fonts: What Punjabi Typists Need to Know</h3>
              <p>
                The two scripts of Punjabi, why legacy fonts like AnmolLipi break in WhatsApp, how to fix
                boxes and misplaced sihari, and the best typing method for phone and PC.
              </p>
              <p className="meta">11 min read · Kartik Setia</p>
              <span className="more">Read the guide →</span>
            </a>
          </div>
          <p style={{ marginTop: "22px" }}>
            <a className="button button-ghost" href="blogs.html">
              See all guides
            </a>
          </p>
        </div>
      </section>
      <section className="section section-alt" id="languages">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Other languages</span>
            <h2>Also available in Hindi and Urdu</h2>
          </div>
          <div className="lang-grid">
            <a className="lang-card current" href="#converter">
              <span className="script" lang="pa">
                ਪੰ
              </span>
              <div>
                <h3>Punjabi</h3>
                <p>Gurmukhi script · this page</p>
              </div>
            </a>{" "}
            <a className="lang-card" href="hindi-typing.html">
              <span className="script" lang="hi">
                हि
              </span>
              <div>
                <h3>Hindi</h3>
                <p>Devanagari script</p>
              </div>
            </a>{" "}
            <a className="lang-card" href="urdu-typing.html">
              <span className="script" lang="ur">
                ار
              </span>
              <div>
                <h3>Urdu</h3>
                <p>Nastaliq, right to left</p>
              </div>
            </a>
          </div>
        </div>
      </section>
      <section className="section" id="faq">
        <div className="container">
          <div className="section-head center">
            <span className="kicker">FAQ</span>
            <h2>Common questions</h2>
          </div>
          <div className="faq">
            <details open>
              <summary>Is this Punjabi voice typing tool free?</summary>
              <p>
                Yes. There's no account, no trial and no word limit. The site is supported by advertising.
              </p>
            </details>
            <details>
              <summary>Which browser should I use?</summary>
              <p>
                Google Chrome on a computer or Android phone works best. Microsoft Edge usually works too.
                Safari support varies by device, and Firefox doesn't support browser speech recognition.
              </p>
            </details>
            <details>
              <summary>Is my voice recorded or stored?</summary>
              <p>
                This website doesn't receive or store your audio or text. Your browser sends the audio to its
                own speech service (Google's, in Chrome) to turn it into text. Avoid dictating passwords or
                confidential information.
              </p>
            </details>
            <details>
              <summary>Does it add punctuation automatically?</summary>
              <p>
                No. You'll get words without punctuation. Add । and commas afterwards; the punctuation guide
                shows a quick method.
              </p>
            </details>
            <details>
              <summary>Can it write Shahmukhi?</summary>
              <p>No. The output is Unicode Gurmukhi only.</p>
            </details>
            <details>
              <summary>Will my text be saved if I close the page?</summary>
              <p>
                No. Nothing is saved automatically. Copy the text or download it as DOC or PDF before you
                leave the page.
              </p>
            </details>
            <details>
              <summary>Can it transcribe an audio or video file?</summary>
              <p>
                Not directly. It listens to your microphone live. For recordings, play a sentence, pause, and
                repeat it yourself. This 'respeaking' method is explained in the use cases guide.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Ready to write in Punjabi?</h2>
            <p lang="pa">ਮਾਈਕ ਦਬਾਓ ਅਤੇ ਬੋਲੋ।</p>
          </div>
          <a className="button button-primary" href="#converter">
            Start speaking
          </a>
        </div>
      </section>
    </Layout>
  );
}
