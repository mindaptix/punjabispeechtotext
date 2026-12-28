export type GuideCard = {
  slug: string;
  tag: string;
  title: string;
  text: string;
  meta: string;
  featured?: boolean;
};

export default function GuideCards({ cards }: { cards: GuideCard[] }) {
  return cards.map((card) => (
    <a
      key={card.slug}
      className={card.featured ? "guide-card featured" : "guide-card"}
      href={`${card.slug}.html`}
    >
      <span className="tag">{card.tag}</span>
      <h3>{card.title}</h3>
      <p>{card.text}</p>
      <p className="meta">{card.meta}</p>
      <span className="more">Read the guide →</span>
    </a>
  ));
}
