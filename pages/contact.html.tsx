import Layout from "../components/Layout";
import type { PageMeta } from "../lib/seo";

const meta: PageMeta = {
  title: "Contact | PunjabiSpeechToText.com",
  description:
    "Contact Kartik Setia at PunjabiSpeechToText.com for bug reports, corrections, accessibility feedback or privacy questions.",
  canonical: "https://punjabispeechtotext.com/contact.html",
  ogType: "website",
  image: "https://punjabispeechtotext.com/images/icon-512.png",
  twitterCard: "summary",
  fonts:
    "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Noto+Sans+Gurmukhi:wght@400;600&display=swap",
};

export default function ContactPage() {
  return (
    <Layout meta={meta} current="contact.html">
      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumb">
            <li>
              <a href="/">Home</a>
            </li>
            <li>Contact</li>
          </ol>
          <h1>Contact</h1>
          <p className="dek">
            Bug reports, corrections, accessibility feedback and privacy questions are all welcome.
          </p>
        </div>
      </section>
      <div className="page-body">
        <div className="container">
          <article className="prose">
            <div className="contact-card">
              <h2 style={{ marginTop: "0" }}>Email</h2>
              <p>
                <a href="mailto:tech@mindaptix.com" style={{ fontSize: "1.15rem", fontWeight: "700" }}>
                  tech@mindaptix.com
                </a>
              </p>
              <p style={{ margin: "0" }}>
                Messages are read by Kartik Setia, who runs the site. Email is the best way to get support. Please don't
                send passwords, bank details, private recordings or sensitive transcript text.
              </p>
            </div>
            <h2>Reporting a technical problem</h2>
            <p>
              Before writing, the{" "}
              <a href="punjabi-voice-typing-troubleshooting.html">troubleshooting guide</a> solves most
              microphone and browser issues. If it doesn't, include:
            </p>
            <ul>
              <li>the page address you were on,</li>
              <li>your device, operating system, browser name and version,</li>
              <li>the exact message shown near the microphone button,</li>
              <li>
                for a recognition problem, one short non-sensitive example: what you said and what appeared.
              </li>
            </ul>
            <h2>Corrections to a guide</h2>
            <p>
              Spotted a spelling error, an outdated instruction or a broken link? Send the page URL, the
              section heading and the change you suggest. Material errors are corrected and the page's updated
              date is changed. See the <a href="editorial-policy.html">editorial policy</a>.
            </p>
            <h2>Accessibility</h2>
            <p>
              If a control or page doesn't work with a keyboard, screen reader, zoom or another assistive
              technology, please say which one and on what device and browser. Reports about labels, focus
              order, contrast, touch targets, text direction and downloads are especially useful.
            </p>
            <h2>Privacy questions</h2>
            <p>
              The <a href="privacy.html">privacy policy</a> explains what happens to audio, cookies, analytics
              and advertising data. If your question isn't answered there, mention the section it relates to.
              Questions about data held by Google (speech, analytics or ads) may need to go to Google
              directly.
            </p>
            <h2>What to expect</h2>
            <p>
              I read every genuine message and prioritise reproducible bugs, factual corrections, privacy and
              accessibility issues. I can't offer certified transcription, legal or medical help, and I can't
              promise an individual reply to every message.
            </p>
          </article>
        </div>
      </div>
    </Layout>
  );
}
