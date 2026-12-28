import Layout from "../components/Layout";
import type { PageMeta } from "../lib/seo";

const meta: PageMeta = {
  title: "Terms of Use | PunjabiSpeechToText.com",
  description: "Terms for using the PunjabiSpeechToText.com voice typing tools and guides.",
  canonical: "https://punjabispeechtotext.com/terms.html",
  ogType: "website",
  image: "https://punjabispeechtotext.com/images/icon-512.png",
  twitterCard: "summary",
  fonts:
    "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Noto+Sans+Gurmukhi:wght@400;600&display=swap",
};

export default function TermsPage() {
  return (
    <Layout meta={meta}>
      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumb">
            <li>
              <a href="/">Home</a>
            </li>
            <li>Terms of use</li>
          </ol>
          <h1>Terms of Use</h1>
          <p className="dek">The rules for using this website and its voice typing tools.</p>
          <p className="updated-note" style={{ marginTop: "14px" }}>
            Effective July 27, 2026
          </p>
        </div>
      </section>
      <div className="page-body">
        <div className="container">
          <article className="prose">
            <h2>Acceptance</h2>
            <p>
              By accessing PunjabiSpeechToText.com, you agree to these terms and our privacy policy. If you do
              not agree, do not use the website.
            </p>
            <h2>Permitted use</h2>
            <p>
              You may use the tool for lawful personal, educational and professional drafting. You are
              responsible for the speech you submit, the transcript you create and how you use or share that
              transcript.
            </p>
            <h2>Accuracy and availability</h2>
            <p>
              Automated speech recognition can misunderstand words, names, punctuation or accents. We do not
              guarantee complete accuracy, uninterrupted availability or compatibility with every device.
              Proofread all output. Do not rely on the tool as the sole record for legal, medical, emergency,
              financial or other high-stakes matters.
            </p>
            <h2>Prohibited conduct</h2>
            <ul>
              <li>Do not use the site to violate law, copyright, privacy or another person’s rights.</li>
              <li>Do not attempt to disrupt, overload, reverse engineer or misuse the service.</li>
              <li>Do not introduce malicious code or automate abusive requests.</li>
              <li>Do not impersonate the site or misrepresent an affiliation with it.</li>
            </ul>
            <h2>Intellectual property</h2>
            <p>
              You retain responsibility for the transcript you create. The site design, original guides,
              branding and code presentation may not be republished as a competing copy without permission,
              except where applicable law or an identified open-source licence permits it.
            </p>
            <h2>Third-party services and links</h2>
            <p>
              Browser speech recognition, hosting, analytics and advertising may be supplied by third parties
              with separate terms. Links to external resources are provided for convenience and do not mean we
              control those websites.
            </p>
            <h2>Disclaimer and liability</h2>
            <p>
              The website is provided “as is” to the extent permitted by law. We are not liable for loss
              caused by inaccurate transcripts, unavailable recognition, browser behavior or decisions made
              from unverified output.
            </p>
            <h2>Changes</h2>
            <p>
              We may update the tool and these terms. Continued use after an update means you accept the
              revised terms. Contact us through the <a href="contact.html">contact page</a> with questions.
            </p>
          </article>
        </div>
      </div>
    </Layout>
  );
}
