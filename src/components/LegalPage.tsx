import { Children, isValidElement, type ReactNode } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  BookOpenCheck,
  Mail,
  ShieldCheck,
  Scale,
  TriangleAlert,
  ArrowUp,
} from "lucide-react";
import { SiteFooter, SiteHeader } from "./SiteChrome";
import { Crumbs } from "./Guide";
import { infoPages, type InfoPage } from "@/data/siteInfo";
import "./site-info.css";

const icons = {
  "about-us": BookOpenCheck,
  "contact-us": Mail,
  "privacy-policy": ShieldCheck,
  disclaimer: TriangleAlert,
  "terms-and-conditions": Scale,
};
export function infoMeta(
  page: InfoPage,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: "/" + page },
    openGraph: {
      title,
      description,
      url: "/" + page,
      siteName: "Cane’s Calc",
      type: "website",
      images: ["/food/box.webp"],
    },
  };
}
export function LegalPage({
  page,
  intro,
  children,
}: {
  page: InfoPage;
  intro: string;
  children: ReactNode;
}) {
  const current = infoPages[page],
    Icon = icons[page],
    path = "/" + page;
  const updated =
    page === "privacy-policy" || page === "terms-and-conditions"
      ? "2026-12-17"
      : "2026-12-15";
  const sections = Children.toArray(children).flatMap((el) =>
    isValidElement<{ id: string; children: ReactNode }>(el) && el.type === "h2"
      ? [el.props]
      : [],
  );
  return (
    <>
      <SiteHeader />
      <main className="wrap guide-page site-info" id="main" data-info={page}>
        <Crumbs title={current.title} path={path} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": current.type,
              name: current.title,
              description: intro,
              url: "https://canesnutritioncalculator.us" + path,
              dateModified: updated,
              inLanguage: "en-US",
              isPartOf: {
                "@type": "WebSite",
                name: "Cane’s Calc",
                url: "https://canesnutritioncalculator.us/",
              },
            }),
          }}
        />
        <header className="info-hero">
          <div>
            <p className="eyebrow">
              <span className="checks" />
              {current.topic}
            </p>
            <h1>{current.title}</h1>
            <p>{intro}</p>
            <small>
              Updated{" "}
              <time dateTime={updated}>
                {new Date(updated).toLocaleDateString("en-US", {
                  dateStyle: "long",
                  timeZone: "UTC",
                })}
              </time>
            </small>
          </div>
          <div className="info-mark" aria-hidden="true">
            <Icon strokeWidth={1.55} />
          </div>
        </header>
        <div className="info-body">
          <nav aria-label="On this page" className="info-index surface">
            <strong>On this page</strong>
            {sections.map(({ id, children }, i) => (
              <a key={id} href={"#" + id}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {children}
              </a>
            ))}
          </nav>
          <article className="page-body surface legal-content">
            {children}
            <a href="#main" className="info-up">
              Back to top <ArrowUp size={15} />
            </a>
          </article>
        </div>
        <nav aria-label="More site information" className="info-links">
          {(Object.keys(infoPages) as InfoPage[])
            .filter((key) => key !== page)
            .map((key) => {
              const item = infoPages[key],
                Symbol = icons[key];
              return (
                <Link
                  prefetch={false}
                  className="surface"
                  href={"/" + key}
                  key={key}
                >
                  <Symbol size={23} />
                  <strong>
                    {item.label}
                    <ArrowUpRight size={16} />
                  </strong>
                  <span>{item.summary}</span>
                </Link>
              );
            })}
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
