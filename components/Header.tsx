const LINKS = [
  ["/", "Punjabi voice typing"],
  ["blogs.html", "Guides"],
  ["hindi-typing.html", "Hindi"],
  ["urdu-typing.html", "Urdu"],
  ["about.html", "About"],
  ["contact.html", "Contact"],
] as const;

export type NavHref = (typeof LINKS)[number][0];

export default function Header({ current }: { current?: NavHref }) {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="/" aria-label="PunjabiSpeechToText.com home">
          <img src="images/icon-64.png" alt="" width={38} height={38} />
          <span>
            PunjabiSpeech<b>ToText</b>
          </span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} aria-current={href === current ? "page" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="/#converter">
          🎙 Start typing
        </a>
      </div>
    </header>
  );
}
