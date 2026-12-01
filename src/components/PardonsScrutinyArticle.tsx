import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./PardonsScrutinyArticle.module.css";
import ArticleTags from "./ArticleTags";
import { getCategorySlug } from "@/utils/categorySlug";
import PardonsScrutinySidebar from "./PardonsScrutinySidebar";

export interface PardonsSource {
  id: string;
  label: string;
  publisher: string;
  description: string;
  url: string;
}

export type PardonsBlock =
  | { type: "p"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | {
      type: "image";
      variant: "wide" | "side";
      src: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
    };

export interface PardonsSection {
  id: string;
  heading: string;
  blocks: PardonsBlock[];
}

export interface PardonsRelated {
  slug: string;
  category: string;
  title: string;
}

export interface PardonsScrutinyData {
  category: string;
  title: string;
  headline: string;
  slug: string;
  shortdescription: string;
  metaDescription: string;
  description: string;
  author: string;
  date: string; // YYYY-MM-DD
  image: string;
  alt: string;
  imageCaption?: string;
  dek: string;
  lede: string;
  ledeMore?: string[];
  keyPoints: { label: string; text: string }[];
  timeline: { date: string; text: string }[];
  people: { name: string; role: string; image: string; alt: string }[];
  glance: { label: string; value: string }[];
  sections: PardonsSection[];
  sources: PardonsSource[];
  keywords: string[];
  tags: string[];
}

/**
 * Inline markup inside paragraph text:
 *   [[cite:id]]            small source label link
 *   [[link:id|anchor]]     anchor text linked to a source URL
 *   [[hl:text]]            bold text in the site accent color
 */
function renderText(text: string, sources: PardonsSource[]): ReactNode[] {
  return text.split(/(\[\[(?:cite|link|hl):[^\]]*\]\])/g).map((part, i) => {
    const cite = part.match(/^\[\[cite:([a-z-]+)\]\]$/);
    if (cite) {
      const src = sources.find((s) => s.id === cite[1]);
      if (!src) return null;
      return (
        <a key={i} className={styles.cite} href={src.url} target="_blank" rel="noopener noreferrer">
          {src.label}
        </a>
      );
    }
    const link = part.match(/^\[\[link:([a-z-]+)\|([^\]]*)\]\]$/);
    if (link) {
      const src = sources.find((s) => s.id === link[1]);
      if (!src) return link[2];
      return (
        <a key={i} className={styles.inlineLink} href={src.url} target="_blank" rel="noopener noreferrer">
          {link[2]}
        </a>
      );
    }
    const hl = part.match(/^\[\[hl:([^\]]*)\]\]$/);
    if (hl) return <strong key={i} className={styles.mark}>{hl[1]}</strong>;
    return part;
  });
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "").replace(/^es\./, "");
  } catch {
    return "";
  }
}

function DocIcon() {
  return (
    <svg className={styles.docIcon} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        d="M4 1.5h5.2L12.5 4.8V14a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M9 1.8V5h3.2M5.6 8h4.8M5.6 10.4h4.8" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export default function PardonsScrutinyArticle({
  article,
  more,
  coverage,
}: {
  article: PardonsScrutinyData;
  more: PardonsRelated[];
  coverage: PardonsRelated[];
}) {
  const site = "https://www.nycreport.org";
  const catSlug = getCategorySlug(article.category);
  const catLabel = catSlug === "puerto-rico" ? "Puerto Rico" : catSlug.charAt(0).toUpperCase() + catSlug.slice(1);
  const url = `${site}/${catSlug}/${article.slug}/`;
  const readingTime = Math.max(1, Math.ceil(article.description.split(/\s+/).length / 200));
  const published = new Date(`${article.date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "@id": `${url}#article`,
    headline: article.headline,
    alternativeHeadline: article.title,
    description: article.metaDescription,
    articleBody: article.description,
    articleSection: catLabel,
    keywords: [...article.keywords, ...article.tags].join(", "),
    datePublished: `${article.date}T00:00:00-05:00`,
    dateModified: `${article.date}T00:00:00-05:00`,
    author: { "@type": "Person", name: article.author, url: `${site}/roy-j-miles` },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: "The NYC Report",
      logo: { "@type": "ImageObject", url: `${site}/images/nyc-report-logo.webp` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: { "@type": "ImageObject", url: `${site}${article.image}`, width: 1672, height: 941 },
    citation: Array.from(new Set(article.sources.map((s) => s.url))),
    isAccessibleForFree: true,
    inLanguage: "en-US",
  };

  const docs = article.sources.filter(
    (s, i, all) => all.findIndex((o) => o.url === s.url) === i
  );

  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <div className={styles.container}>
        <article>
          <header className={styles.head}>
            <div className={styles.meta}>
              <Link href={`/${catSlug}`} className={styles.pill}>
                {catLabel}
              </Link>
              <Link href="/roy-j-miles" className={styles.author}>
                By {article.author}
              </Link>
              <time dateTime={article.date}>{published}</time>
              <span>{readingTime} min read</span>
            </div>
            <h1>{article.headline}</h1>
            <p className={styles.dek}>{article.dek}</p>
          </header>

          <figure className={styles.hero}>
            <Image
              src={article.image}
              alt={article.alt}
              width={1672}
              height={941}
              priority
              sizes="(max-width: 1200px) 100vw, 1140px"
            />
            {article.imageCaption && <figcaption>{article.imageCaption}</figcaption>}
          </figure>

          <div className={styles.layout}>
            <div className={styles.main}>
              <p className={styles.lede}>{article.lede}</p>
              {article.ledeMore?.map((t, i) => (
                <p key={i} className={styles.ledeMore}>{t}</p>
              ))}

              <section className={styles.keyPoints} aria-label="Key points">
                <h2 className={styles.keyLabel}>Key points</h2>
                <ul>
                  {article.keyPoints.map((k) => (
                    <li key={k.label}>
                      <strong>{k.label}:</strong> {k.text}
                    </li>
                  ))}
                </ul>
              </section>

              <section className={styles.timeline} aria-label="Key developments">
                <h2 className={styles.timelineTitle}>
                  <span>Timeline:</span> Key developments
                </h2>
                <ol>
                  {article.timeline.map((t) => (
                    <li key={t.date}>
                      <span className={styles.dot} aria-hidden="true" />
                      <strong>{t.date}</strong>
                      <p>{t.text}</p>
                    </li>
                  ))}
                </ol>
              </section>

              {article.sections.map((section) => (
                <section key={section.id} id={section.id} className={styles.section}>
                  <h2>{section.heading}</h2>
                  {section.blocks.map((block, i) => {
                    if (block.type === "p") {
                      return <p key={i}>{renderText(block.text, article.sources)}</p>;
                    }
                    if (block.type === "quote") {
                      return (
                        <blockquote key={i} className={styles.pullQuote}>
                          <p>“{block.text}”</p>
                          {block.attribution && <cite>{block.attribution}</cite>}
                        </blockquote>
                      );
                    }
                    return (
                      <figure
                        key={i}
                        className={block.variant === "wide" ? styles.figWide : styles.figSide}
                      >
                        <Image
                          src={block.src}
                          alt={block.alt}
                          width={block.width}
                          height={block.height}
                          sizes={block.variant === "wide" ? "(max-width: 900px) 100vw, 740px" : "(max-width: 900px) 100vw, 280px"}
                        />
                        <figcaption>{block.caption}</figcaption>
                      </figure>
                    );
                  })}
                </section>
              ))}

              <section id="sources" className={styles.sources} aria-labelledby="sources-title">
                <h2 id="sources-title">Sources</h2>
                <ul>
                  {article.sources.map((s) => (
                    <li key={s.id}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        {s.label}
                      </a>
                      <span className={styles.sourceHost}>
                        {s.publisher} · {hostOf(s.url)}
                      </span>
                      <p>{s.description}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <ArticleTags tags={article.tags} />
            </div>

            <PardonsScrutinySidebar>
              <section className={styles.box}>
                <h2 className={styles.boxHead}>The people in the case</h2>
                <ul className={styles.people}>
                  {article.people.map((p) => (
                    <li key={p.name}>
                      <Image src={p.image} alt={p.alt} width={104} height={104} />
                      <div>
                        <strong>{p.name}</strong>
                        <p>{p.role}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section className={styles.box}>
                <h2 className={styles.boxHead}>Case at a glance</h2>
                <dl className={styles.glance}>
                  {article.glance.map((g) => (
                    <div key={g.label}>
                      <dt>{g.label}</dt>
                      <dd>{g.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className={styles.box}>
                <h2 className={styles.boxHead}>Related documents</h2>
                <ul className={styles.docs}>
                  {docs.map((s) => (
                    <li key={s.url}>
                      <DocIcon />
                      <div>
                        <a href={s.url} target="_blank" rel="noopener noreferrer">
                          {s.label}
                        </a>
                        <p>{s.publisher}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </PardonsScrutinySidebar>
          </div>

          <div className={styles.bottom}>
            <section className={styles.box}>
              <h2 className={styles.boxHead}>More on the Puerto Rico case</h2>
              <ul className={styles.bullets}>
                {more.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/${r.category}/${r.slug}`}>{r.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
            <section className={styles.box}>
              <h2 className={styles.boxHead}>Related coverage</h2>
              <ul className={styles.bullets}>
                {coverage.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/${r.category}/${r.slug}`}>{r.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
