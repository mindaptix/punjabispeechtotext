import { useEffect, useState } from "react";

export default function Footer() {
  // Rendered as a constant first so the static HTML and the first client render always match.
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer>
      <div className="container footer-main">
        <div>
          <a className="brand" href="/">
            <img src="images/icon-64.png" alt="" width={38} height={38} />
            <span>
              PunjabiSpeech<b>ToText</b>
            </span>
          </a>
          <p>
            A free browser tool for Punjabi voice typing in Gurmukhi, with practical guides written by Kartik
            Setia.
          </p>
        </div>
        <div>
          <h2>Tools</h2>
          <a href="/#converter">Punjabi voice typing</a>
          <a href="hindi-typing.html">Hindi voice typing</a>
          <a href="urdu-typing.html">Urdu voice typing</a>
        </div>
        <div>
          <h2>Guides</h2>
          <a href="punjabi-voice-typing-guide.html">Setup guide</a>
          <a href="punjabi-voice-typing-troubleshooting.html">Troubleshooting</a>
          <a href="gurmukhi-proofreading-checklist.html">Proofreading checklist</a>
          <a href="blogs.html">All guides</a>
        </div>
        <div>
          <h2>Site</h2>
          <a href="about.html">About</a>
          <a href="contact.html">Contact</a>
          <a href="privacy.html">Privacy policy</a>
          <a href="terms.html">Terms of use</a>
          <a href="editorial-policy.html">Editorial policy</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © <span id="year">{year}</span> PunjabiSpeechToText.com
        </span>
        <span>Built and maintained by Kartik Setia</span>
      </div>
    </footer>
  );
}
