import Layout from "../components/Layout";
import type { PageMeta } from "../lib/seo";

const meta: PageMeta = {
  title: "Privacy Policy | PunjabiSpeechToText.com",
  description:
    "How PunjabiSpeechToText.com handles microphone audio, transcripts, cookies, Google Analytics and Google AdSense.",
  canonical: "https://punjabispeechtotext.com/privacy.html",
  ogType: "website",
  image: "https://punjabispeechtotext.com/images/icon-512.png",
  twitterCard: "summary",
  fonts:
    "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Noto+Sans+Gurmukhi:wght@400;600&display=swap",
};

export default function PrivacyPage() {
  return (
    <Layout meta={meta}>
      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumb">
            <li>
              <a href="/">Home</a>
            </li>
            <li>Privacy policy</li>
          </ol>
          <h1>Privacy Policy</h1>
          <p className="dek">
            What happens to your voice, your text and your data when you use this site, in plain language.
          </p>
          <p className="updated-note" style={{ marginTop: "14px" }}>
            Effective July 27, 2026 · Last updated January 2, 2027
          </p>
        </div>
      </section>
      <div className="page-body">
        <div className="container">
          <article className="prose">
            <h2>Summary</h2>
            <ul>
              <li>This website does not record, receive or store your voice or the text you create.</li>
              <li>
                Speech recognition is performed by your browser's speech service. In Google Chrome, your audio
                is sent to Google to be converted into text.
              </li>
              <li>
                The site uses Google Analytics to measure visits and Google AdSense to show ads. Both use
                cookies.
              </li>
              <li>There are no user accounts.</li>
            </ul>
            <h2>Microphone and transcripts</h2>
            <p>
              The microphone is used only after you press the start button and allow access in your browser.
              Speech recognition is provided by your browser through the Web Speech API. The website does not
              run its own recognition server and does not receive your audio. In Chrome, audio is processed by
              Google's speech services under Google's own privacy terms; other browsers use their own
              providers.
            </p>
            <p>
              The text you dictate stays in the page in your browser. It is not sent to this website's server
              and is not saved; it disappears when you close or reload the page. Copying or downloading it is
              entirely your choice. Because audio is processed by a third party, please don't dictate
              passwords, financial details, medical information or other confidential material.
            </p>
            <h2>Browser storage</h2>
            <p>
              The site uses your browser's local storage to remember small preferences, such as whether you
              have dismissed the cookie notice. This stays on your device until you clear it.
            </p>
            <h2>Advertising (Google AdSense)</h2>
            <p>
              This site uses Google AdSense to display ads. Third-party vendors, including Google, use cookies
              to serve ads based on your prior visits to this website or other websites. Google's use of
              advertising cookies enables it and its partners to serve ads to you based on your visit to this
              site and/or other sites on the Internet.
            </p>
            <p>
              You may opt out of personalised advertising by visiting{" "}
              <a href="https://adssettings.google.com/" rel="noopener">
                Google Ads Settings
              </a>
              . You can also opt out of some third-party vendors' use of cookies for personalised advertising
              at{" "}
              <a href="https://www.aboutads.info/choices/" rel="noopener">
                www.aboutads.info
              </a>
              . Learn more about{" "}
              <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">
                how Google uses information from sites that use its services
              </a>
              .
            </p>
            <p>
              Where required by law (for example for visitors in the European Economic Area, the UK and
              Switzerland), consent for personalised ads is requested through a Google-certified consent
              message before such cookies are used.
            </p>
            <h2>Analytics (Google Analytics)</h2>
            <p>
              Google Analytics helps us understand how many people visit, which pages are useful and what
              devices they use. It collects information such as pages viewed, approximate location derived
              from your IP address, browser and device type, and how you interact with pages. It does not
              receive your transcript text. You can install the{" "}
              <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">
                Google Analytics opt-out browser add-on
              </a>
              .
            </p>
            <h2>Voluntary support payments</h2>
            <p>
              If a voluntary support option is shown and you choose to use it, the payment is handled entirely
              by Razorpay on its secure checkout. This site does not see or store your card or bank details.
            </p>
            <h2>Hosting and security logs</h2>
            <p>
              The site runs on a server managed by Mindaptix and is delivered through Cloudflare. Like most web hosting, these services may keep standard access logs
              (such as IP address, time and page requested) for a limited period for security and reliability.
            </p>
            <h2>Sharing and selling data</h2>
            <p>
              We do not sell personal information. Data processed by Google and other providers named above is
              governed by their own privacy policies.
            </p>
            <h2>Your choices</h2>
            <ul>
              <li>Decline or revoke microphone access in your browser settings at any time.</li>
              <li>Clear cookies and local storage through your browser.</li>
              <li>Use the advertising and analytics opt-out links above.</li>
              <li>Contact us with any privacy question.</li>
            </ul>
            <h2>Children</h2>
            <p>
              The site is intended for a general audience and is not directed at children under 13. It has no
              account system and does not knowingly collect personal information from children.
            </p>
            <h2>Changes and contact</h2>
            <p>
              This policy may be updated when the site or legal requirements change; the date above will
              change too. Questions: <a href="mailto:tech@mindaptix.com">tech@mindaptix.com</a> or the{" "}
              <a href="contact.html">contact page</a>.
            </p>
          </article>
        </div>
      </div>
    </Layout>
  );
}
