import type { GetStaticPaths, GetStaticProps } from "next";
import Layout from "../components/Layout";
import { getGuide, getLiveGuideSlugs, REVALIDATE_SECONDS, type Guide } from "../lib/guides";

type Props = { guide: Guide; body: string };

// Public URLs keep their original .html ending, so the route parameter includes it.
export const getStaticPaths: GetStaticPaths = () => ({
  paths: getLiveGuideSlugs().map((slug) => ({ params: { slug: `${slug}.html` } })),
  // Lets a scheduled guide be rendered on the first request after its publish date.
  fallback: "blocking",
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const [, slug] = String(params!.slug).match(/^([a-z0-9-]+)\.html$/) ?? [];
  const props = slug ? getGuide(slug) : null;
  return props ? { props } : { notFound: true, revalidate: REVALIDATE_SECONDS };
};

export default function GuidePage({ guide, body }: Props) {
  return (
    <Layout meta={guide} article={guide} jsonLd={guide.jsonLd} current="blogs.html">
      <section className="page-hero">
        <div className="container">
          <ol className="breadcrumb">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="blogs.html">Guides</a>
            </li>
            <li>{guide.tag}</li>
          </ol>
          <h1>{guide.h1}</h1>
          <p className="dek">{guide.description}</p>
          <div className="byline">
            <span className="avatar" aria-hidden="true">
              JJ
            </span>
            <div>
              <strong>
                <a href="about.html">Jyoti Jaswal</a>
              </strong>
              {guide.byline}
            </div>
          </div>
        </div>
      </section>
      <div className="container article-layout">
        <article className="prose">
          <div className="prose-body" dangerouslySetInnerHTML={{ __html: body }} />
          <div className="try-box">
            <div>
              <strong>{guide.tool.heading}</strong>
              <p>{guide.tool.text}</p>
            </div>{" "}
            <a className="button button-primary" href={guide.tool.href}>
              {guide.tool.label}
            </a>
          </div>
          <aside className="author-box">
            <span className="avatar" aria-hidden="true">
              JJ
            </span>
            <div>
              <h2>About the author</h2>
              <p>
                <a href="about.html">Jyoti Jaswal</a>
                {
                  " is the founder of Mindaptix, which publishes PunjabiSpeechToText.com. Found an error or have a question this guide didn't answer? "
                }
                <a href="contact.html">Let us know</a>.
              </p>
            </div>
          </aside>
          <nav className="related" aria-label="Related guides">
            <h2>Read next</h2>
            <ul>
              {guide.related.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        </article>
        <aside className="toc" aria-label="On this page">
          <h2>On this page</h2>
          <ol>
            {guide.toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.title}</a>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </Layout>
  );
}
