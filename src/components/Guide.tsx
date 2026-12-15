import { Children, cloneElement, isValidElement } from "react";
import { GuideTools } from "./GuideTools";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "./SiteChrome";
import type { Metadata } from "next";

export const guides = {
  "combo-comparison": {
    title: "Box vs. Caniac vs. 3 Finger Combo",
    topic: "Combo comparison",
    summary:
      "Compare calories, protein and sodium, then see what changes with extra toast or a different drink.",
    image: "caniac",
  },
  "calories-in-raising-canes-chicken-fingers": {
    title: "Chicken finger calories and protein",
    topic: "Portion guide",
    summary:
      "Compare one to six fingers and see how a cup of sauce changes each serving.",
    image: "finger",
  },
  "raising-canes-drink-calories": {
    title: "Drink calories by size",
    topic: "Drinks",
    summary:
      "Compare sweet tea, lemonade and half-and-half blends by calories and sugar for three cup sizes.",
    image: "drink",
  },
  "raising-canes-sauce-nutrition": {
    title: "Cane’s Sauce nutrition",
    topic: "Sauce",
    summary:
      "Check calories, sodium and allergens per cup and calculate the difference between one and two cups.",
    image: "sauce",
  },
  "high-protein-orders": {
    title: "High-protein orders at Raising Cane’s",
    topic: "Protein",
    summary:
      "Compare protein per 100 calories alongside actual serving sizes, sodium and complete meal totals.",
    image: "three",
  },
  "does-canes-take-apple-pay": {
    title: "Does Cane’s take Apple Pay?",
    topic: "Payment",
    summary:
      "Check what the restaurant confirms and how to verify payment at a counter, drive-thru or app checkout.",
    image: "sandwich",
  },
  "is-raising-canes-open-on-sundays": {
    title: "Is Raising Cane’s open on Sundays?",
    topic: "Hours",
    summary:
      "Find Sunday hours for your restaurant and distinguish dining room hours from drive-thru service.",
    image: "box",
  },
  "does-raising-canes-have-macaroni-and-cheese": {
    title: "Does Cane’s have mac and cheese?",
    topic: "Sides",
    summary:
      "See which sides appear on the US menu and compare fries, toast and coleslaw by serving.",
    image: "fries",
  },
};
export type ArticleKey = keyof typeof guides;
export const keys = Object.keys(guides) as ArticleKey[];

export function articleMetadata(slug: ArticleKey, title: string): Metadata {
  const item = guides[slug];
  return {
    title,
    description: item.summary,
    alternates: { canonical: "/" + slug },
    openGraph: {
      type: "article",
      title,
      description: item.summary,
      url: "/" + slug,
      images: ["/food/" + item.image + ".webp"],
      siteName: "Cane’s Calc",
      modifiedTime: "2026-12-15",
      publishedTime: published(slug),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: item.summary,
      images: ["/food/" + item.image + ".webp"],
    },
  };
}

export function Crumbs({
  title,
  path,
  guide = false,
}: {
  title: string;
  path: string;
  guide?: boolean;
}) {
  const links = [
    ["Home", "/"],
    ...(guide ? [["Guides", "/blog"]] : []),
    [title, path],
  ];
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: links.map(([name, url], index) => ({
              "@type": "ListItem",
              position: index + 1,
              name,
              item: "https://canesnutritioncalculator.us" + url,
            })),
          }),
        }}
      />
      {links.map(([name, url], index) =>
        index === links.length - 1 ? (
          <span key={url} aria-current="page">
            {name}
          </span>
        ) : (
          <Link prefetch={false} key={url} href={url}>
            {name}
            <ChevronRight size={14} />
          </Link>
        ),
      )}
    </nav>
  );
}

export function GuideCard({ slug }: { slug: ArticleKey }) {
  const g = guides[slug];
  return (
    <Link prefetch={false} className="guide-card surface" href={"/" + slug}>
      <Image
        unoptimized
        alt=""
        width={150}
        height={105}
        src={"/food/" + g.image + ".webp"}
      />
      <span className="eyebrow">{g.topic}</span>
      <h3>{g.title}</h3>
      <p>{g.summary}</p>
      <strong>
        Read guide <ArrowRight size={16} />
      </strong>
    </Link>
  );
}

function published(slug: ArticleKey) {
  return slug === "calories-in-raising-canes-chicken-fingers"
    ? "2026-05-19"
    : slug.startsWith("does-") || slug.startsWith("is-")
      ? "2026-05-22"
      : "2026-12-15";
}
const related: Record<ArticleKey, ArticleKey[]> = {
  "combo-comparison": ["raising-canes-drink-calories", "high-protein-orders"],
  "high-protein-orders": [
    "calories-in-raising-canes-chicken-fingers",
    "combo-comparison",
  ],
  "raising-canes-drink-calories": [
    "combo-comparison",
    "raising-canes-sauce-nutrition",
  ],
  "raising-canes-sauce-nutrition": [
    "calories-in-raising-canes-chicken-fingers",
    "does-raising-canes-have-macaroni-and-cheese",
  ],
  "calories-in-raising-canes-chicken-fingers": [
    "high-protein-orders",
    "raising-canes-sauce-nutrition",
  ],
  "does-canes-take-apple-pay": [
    "is-raising-canes-open-on-sundays",
    "does-raising-canes-have-macaroni-and-cheese",
  ],
  "is-raising-canes-open-on-sundays": [
    "does-canes-take-apple-pay",
    "combo-comparison",
  ],
  "does-raising-canes-have-macaroni-and-cheese": [
    "raising-canes-sauce-nutrition",
    "combo-comparison",
  ],
};
export function Article({
  slug,
  intro,
  children,
}: {
  slug: ArticleKey;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  const { topic, title, image, summary } = guides[slug];
  const originalDate = published(slug);
  const sections: { id: string; label: string }[] = [];
  const content = Children.map(children, (child) => {
    if (
      !isValidElement<{ id?: string; children?: string }>(child) ||
      child.type !== "h2" ||
      typeof child.props.children !== "string"
    )
      return child;
    const label = child.props.children;
    const id =
      child.props.id ||
      label
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/-$/, "");
    sections.push({ id, label });
    return cloneElement(child, { id });
  });
  return (
    <>
      <SiteHeader />
      <main className="guide-page wrap guide-story" id="main">
        <Crumbs title={title} path={"/" + slug} guide />
        <article>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: title,
                description: summary,
                mainEntityOfPage: "https://canesnutritioncalculator.us/" + slug,
                image:
                  "https://canesnutritioncalculator.us/food/" + image + ".webp",
                datePublished: originalDate,
                articleSection: topic,
                inLanguage: "en-US",
                publisher: {
                  "@type": "Organization",
                  name: "Cane’s Calc",
                  url: "https://canesnutritioncalculator.us/",
                },
                dateModified: "2026-12-15",
                author: {
                  "@type": "Organization",
                  name: "Cane’s Calc",
                  url: "https://canesnutritioncalculator.us/about-us",
                },
              }),
            }}
          />
          <header className="page-head">
            <div>
              <p className="eyebrow">
                <span className="checks" />
                {topic}
              </p>
              <h1>{title}</h1>
              <p>{intro}</p>
              <small>
                By{" "}
                <Link prefetch={false} href="/about-us">
                  Cane’s Calc
                </Link>{" "}
                · Reviewed <time dateTime="2026-12-15">December 15, 2026</time>
              </small>
            </div>
            <Image
              alt=""
              width={300}
              height={220}
              unoptimized
              src={"/food/" + image + ".webp"}
            />
          </header>
          <nav aria-label="In this guide" className="reader-nav">
            <b>In this guide</b>
            {sections.map(({ id, label }) => (
              <a key={id} href={"#" + id}>
                {label}
              </a>
            ))}
            <a href="#try">Interactive tool ↓</a>
          </nav>
          <div className="story-grid">
            <div className="page-body surface legal-content">
              {content}
              <p className="reader-end">
                <a href="#main">Back to top ↑</a>
                <Link prefetch={false} href="/contact-us">
                  Report a correction
                </Link>
              </p>
            </div>
            <div className="story-side" id="try">
              <GuideTools slug={slug} />
              <h2>Related guides</h2>
              {related[slug].map((key) => (
                <GuideCard key={key} slug={key} />
              ))}
              <Link prefetch={false} href="/blog" className="under">
                Browse all guides →
              </Link>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
