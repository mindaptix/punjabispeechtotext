import Layout from "../components/Layout";
import type { PageMeta } from "../lib/seo";

const meta: PageMeta = {
  title: "Editorial Policy | PunjabiSpeechToText.com",
  description:
    "Who writes the guides on PunjabiSpeechToText.com, how they are checked and corrected, and how advertising is kept separate.",
  canonical: "https://punjabispeechtotext.com/editorial-policy.html",
  ogType: "website",
  image: "https://punjabispeechtotext.com/images/icon-512.png",
  twitterCard: "summary",
  fonts:
    "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Noto+Sans+Gurmukhi:wght@400;600&display=swap",
};

export default function EditorialPolicyPage() {
  return (
    <Layout meta={meta}>
      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumb">
            <li>
              <a href="/">Home</a>
            </li>
            <li>Editorial policy</li>
          </ol>
          <h1>Editorial Policy</h1>
          <p className="dek">Who writes the guides, how they're checked, and how mistakes get fixed.</p>
          <p className="updated-note" style={{ marginTop: "14px" }}>
            Maintained by Kartik Setia · Last updated December 2, 2026
          </p>
        </div>
      </section>
      <div className="page-body">
        <div className="container">
          <article className="prose">
            <h2>Who writes the content</h2>
            <p>
              All guides on PunjabiSpeechToText.com are written and maintained by Kartik Setia, who built and
              runs the site. Each guide shows the author's name and the date it was published or last updated.
              See the <a href="about.html">about page</a> for more.
            </p>
            <h2>What gets published</h2>
            <p>
              Guides exist to help a reader finish a real task, fix a real problem or understand a real
              limitation of Punjabi voice typing. I don't publish general news, copied reference material, or
              several near-identical pages aimed at slightly different search phrases. When two topics overlap
              heavily, they're merged into one complete guide.
            </p>
            <h2>Accuracy and testing</h2>
            <p>
              Instructions about this site are checked against the current tool on desktop and mobile.
              Instructions for browser, Windows, macOS, Android and iPhone settings are checked against
              current versions, but menus change, so guides note where steps can differ. Browser speech
              recognition is an external service that changes independently of this site, so guides avoid
              promising specific accuracy figures.
            </p>
            <p>
              Punjabi example sentences are written to illustrate common error patterns. They are labelled as
              examples and are not presented as measured test results from any particular service.
            </p>
            <h2>Corrections and updates</h2>
            <p>
              If an instruction is wrong, a claim is misleading or a link is broken, the page is corrected and
              its "updated" date and structured data are changed. Minor typo fixes may be made without
              changing the date. Please report problems through the <a href="contact.html">contact page</a>{" "}
              with the page address and the sentence involved.
            </p>
            <h2>Safety and limitations</h2>
            <p>
              Guides are educational. They don't replace legal, medical, financial or certified transcription
              services, and they point out when proofreading by a fluent reader, consent or professional
              review matters. Guides never encourage dictating passwords or confidential records into online
              speech services.
            </p>
            <h2>Use of software tools</h2>
            <p>
              Software may help with spell-checking, formatting and link checking. Every guide is reviewed and
              approved by the author before publishing for accuracy, usefulness, duplication and working
              links. Pages are not mass-generated to increase page count.
            </p>
            <h2>Advertising and independence</h2>
            <p>
              The site is funded by advertising. Advertisers have no say in what the guides recommend or what
              the tool produces. Ads are kept visually separate from navigation and from the microphone, copy
              and download controls. Visitors are never asked to click ads.
            </p>
            <h2>Contact</h2>
            <p>
              For corrections or questions about these standards, email{" "}
              <a href="mailto:tech@mindaptix.com">tech@mindaptix.com</a>.
            </p>
          </article>
        </div>
      </div>
    </Layout>
  );
}
