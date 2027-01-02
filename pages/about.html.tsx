import Layout from "../components/Layout";
import type { PageMeta } from "../lib/seo";

const meta: PageMeta = {
  title: "About Kartik Setia and PunjabiSpeechToText.com",
  description:
    "Who builds PunjabiSpeechToText.com, why it exists, how the Punjabi voice typing tool works and how the guides are written.",
  canonical: "https://punjabispeechtotext.com/about.html",
  ogType: "website",
  image: "https://punjabispeechtotext.com/images/icon-512.png",
  twitterCard: "summary",
  fonts:
    "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Noto+Sans+Gurmukhi:wght@400;600&display=swap",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: meta.title,
    url: meta.canonical,
    mainEntity: {
      "@type": "Person",
      name: "Kartik Setia",
      url: meta.canonical,
      description: "Creator of PunjabiSpeechToText.com.",
    },
    mentions: {
      "@type": "Person",
      name: "Jyoti Jaswal",
      jobTitle: "Founder",
      worksFor: { "@type": "Organization", name: "Mindaptix", url: "https://mindaptix.com" },
      email: "tech@mindaptix.com",
      telephone: "+916284713939",
    },
  },
];

export default function AboutPage() {
  return (
    <Layout meta={meta} jsonLd={jsonLd} current="about.html">
      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumb">
            <li>
              <a href="/">Home</a>
            </li>
            <li>About</li>
          </ol>
          <h1>About PunjabiSpeechToText.com</h1>
          <p className="dek">
            A free Punjabi voice typing tool and practical guides, built and written by Kartik Setia.
          </p>
        </div>
      </section>
      <div className="page-body">
        <div className="container">
          <article className="prose">
            <div className="author-box" style={{ marginTop: "0", marginBottom: "2em" }}>
              <span className="avatar" aria-hidden="true">
                KS
              </span>
              <div>
                <h2 style={{ margin: "0 0 4px" }}>Kartik Setia</h2>
                <p>
                  Creator of PunjabiSpeechToText.com. Builds and maintains the voice typing tools and writes
                  every guide on the site.
                </p>
              </div>
            </div>
            <div className="author-box" style={{ marginTop: "0", marginBottom: "2em" }}>
              <span className="avatar" aria-hidden="true">
                JJ
              </span>
              <div>
                <h2 style={{ margin: "0 0 4px" }}>Jyoti Jaswal</h2>
                <p>
                  Founder of <a href="https://mindaptix.com">Mindaptix.com</a>
                </p>
                <p>
                  Email: <a href="mailto:tech@mindaptix.com">tech@mindaptix.com</a>
                </p>
                <p>
                  Phone: <a href="tel:+916284713939">+91 6284 713 939</a>
                </p>
              </div>
            </div>
            <h2>Why I made this site</h2>
            <p>
              Hi, I'm Kartik Setia. I built PunjabiSpeechToText.com because writing Punjabi on a phone or
              computer is still harder than it should be. Plenty of people speak Punjabi fluently but never
              learned a Gurmukhi keyboard layout, and typing a long message letter by letter is slow and
              frustrating.
            </p>
            <p>
              Modern browsers already include speech recognition that understands Punjabi. It just isn't easy
              to find or use. This site puts it in one simple place: press the mic, speak, fix what needs
              fixing, and copy or download your text in a proper Gurmukhi font.
            </p>
            <h2>What the site offers</h2>
            <ul>
              <li>
                <strong>
                  <a href="/#converter">Punjabi voice typing</a>
                </strong>{" "}
                that writes Unicode Gurmukhi, with a choice of fonts and DOC/PDF downloads.
              </li>
              <li>
                <strong>
                  <a href="hindi-typing.html">Hindi</a> and <a href="urdu-typing.html">Urdu</a> voice typing
                </strong>{" "}
                using the same approach, including a right-to-left editor for Urdu.
              </li>
              <li>
                <strong>
                  <a href="blogs.html">In-depth guides</a>
                </strong>{" "}
                on the problems people actually run into: getting set up, fixing microphone errors, accents
                and dialects, Gurmukhi proofreading, punctuation, fonts, and practical workflows.
              </li>
            </ul>
            <h2>How the tool works, honestly</h2>
            <p>
              The site doesn't run its own speech engine. It uses the speech recognition built into your
              browser (in Chrome, that's Google's speech service) and sets it to Punjabi. That means:
            </p>
            <ul>
              <li>
                Accuracy depends on the browser's speech service, your microphone, background noise and how
                you speak. I don't promise a specific accuracy figure, because nobody honestly can.
              </li>
              <li>
                This site doesn't receive or store your audio or your text. Nothing is saved when you close
                the page.
              </li>
              <li>
                The output is a draft. For anything official, legal, medical or published, it should be
                proofread by a fluent reader.
              </li>
            </ul>
            <h2>How I write the guides</h2>
            <p>
              Each guide focuses on one real question and goes into enough detail to actually solve it.
              Punjabi examples in the guides are written to show common error patterns and are labelled as
              examples, not presented as test results. Instructions for browser and phone settings are checked
              against current versions, and guides are updated when something changes. The full standards are
              in the <a href="editorial-policy.html">editorial policy</a>.
            </p>
            <h2>How the site is funded</h2>
            <p>
              The tools are free and need no account. The site is supported by advertising through Google
              AdSense. Ads never change what the speech tool writes or what the guides recommend, and they're
              kept separate from the tool's buttons.
            </p>
            <h2>Get in touch</h2>
            <p>
              Corrections, suggestions for a guide, accessibility problems or bug reports are all welcome.
              Email <a href="mailto:tech@mindaptix.com">tech@mindaptix.com</a> or use the{" "}
              <a href="contact.html">contact page</a>. A specific report (page, device, browser, what you
              expected) helps me fix things quickly.
            </p>
          </article>
        </div>
      </div>
    </Layout>
  );
}
