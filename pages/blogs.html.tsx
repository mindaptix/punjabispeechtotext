import type { GetStaticProps } from "next";
import Layout from "../components/Layout";
import type { PageMeta } from "../lib/seo";
import GuideCards from "../components/GuideCards";
import { getGuideList, REVALIDATE_SECONDS, type GuideList } from "../lib/guides";

const meta: PageMeta = {
  title: "Punjabi Voice Typing Guides by Kartik Setia | PunjabiSpeechToText.com",
  description:
    "In-depth, practical guides to Punjabi, Hindi and Urdu typing: voice typing setup, troubleshooting, proofreading, fonts, keyboards and real-life workflows.",
  canonical: "https://punjabispeechtotext.com/blogs.html",
  ogType: "website",
  image: "https://punjabispeechtotext.com/images/icon-512.png",
  twitterCard: "summary",
  fonts:
    "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Noto+Sans+Gurmukhi:wght@400;600&display=swap",
};

const buildJsonLd = (guideList: GuideList) => [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Punjabi voice typing guides",
    url: "https://punjabispeechtotext.com/blogs.html",
    author: {
      "@type": "Person",
      name: "Kartik Setia",
      url: "https://punjabispeechtotext.com/about.html",
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: guideList.itemList.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://punjabispeechtotext.com/${item.slug}.html`,
        name: item.name,
      })),
    },
  },
];

export const getStaticProps: GetStaticProps<{ guideList: GuideList }> = () => ({
  props: { guideList: getGuideList() },
  revalidate: REVALIDATE_SECONDS,
});

export default function BlogsPage({ guideList }: { guideList: GuideList }) {
  return (
    <Layout meta={meta} jsonLd={buildJsonLd(guideList)} current="blogs.html">
      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumb">
            <li>
              <a href="/">Home</a>
            </li>
            <li>Guides</li>
          </ol>
          <h1>Punjabi Voice Typing Guides</h1>
          <p className="dek">
            {guideList.cards.length} in-depth guides on typing, reading and learning Punjabi, plus Hindi and
            Urdu typing. Each one answers a real question people run into.
          </p>
          <div className="byline">
            <span className="avatar" aria-hidden="true">
              KS
            </span>
            <div>
              <strong>
                <a href="about.html">Kartik Setia</a>
              </strong>
              Written and maintained by the creator of PunjabiSpeechToText.com
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="card-grid">
            <GuideCards cards={guideList.cards} />
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container split">
          <div>
            <span className="kicker">Where to start</span>
            <h2>A suggested reading order</h2>
            <ol className="tips-list" style={{ listStyle: "none" }}>
              <li>
                <strong>New to voice typing?</strong> Start with the{" "}
                <a href="punjabi-voice-typing-guide.html">setup guide</a>, then try the{" "}
                <a href="/#converter">tool</a> with one test sentence.
              </li>
              <li>
                <strong>Something not working?</strong> Go straight to{" "}
                <a href="punjabi-voice-typing-troubleshooting.html">troubleshooting</a>; find your error
                message in the first table.
              </li>
              <li>
                <strong>Text full of small mistakes?</strong> Read{" "}
                <a href="punjabi-accents-speech-recognition.html">how accents affect recognition</a>, then use
                the <a href="gurmukhi-proofreading-checklist.html">proofreading checklist</a>.
              </li>
              <li>
                <strong>Setting up a keyboard?</strong> Pick your device:{" "}
                <a href="punjabi-keyboard-windows.html">Windows</a>,{" "}
                <a href="punjabi-keyboard-mac.html">Mac</a>,{" "}
                <a href="punjabi-keyboard-android-gboard.html">Android</a> or{" "}
                <a href="punjabi-keyboard-iphone-ipad.html">iPhone and iPad</a>.
              </li>
              <li>
                <strong>Learning Punjabi?</strong> Begin with the{" "}
                <a href="gurmukhi-alphabet-guide.html">alphabet</a> and follow the{" "}
                <a href="learn-punjabi-beginner-plan.html">12-week plan</a>.
              </li>
              <li>
                <strong>Writing something to share or publish?</strong> The{" "}
                <a href="punjabi-punctuation-voice-typing.html">punctuation guide</a> and{" "}
                <a href="punjabi-voice-typing-use-cases.html">real-life workflows</a> will save you time.
              </li>
            </ol>
          </div>
          <div className="note-card">
            <h3>How these guides are written</h3>
            <ul>
              <li>Each guide covers one topic in depth, instead of many thin pages on the same keyword.</li>
              <li>Instructions are checked against the current tool and browser settings.</li>
              <li>
                Punjabi examples are written to illustrate real error patterns and are labelled as examples.
              </li>
              <li>No promises of perfect accuracy. Voice typing is a drafting tool.</li>
            </ul>
            <p style={{ margin: "12px 0 0" }}>
              Details in the <a href="editorial-policy.html">editorial policy</a>.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
