import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  GuideCard,
  Crumbs,
  keys,
  guides,
  type ArticleKey,
} from "@/components/Guide";
import { Directory } from "./Directory";
import { MealModel } from "@/components/MealModel";

const title = "Raising Cane’s Nutrition and Ordering Guides | Cane’s Calc";
const description =
  "Compare combo calories, protein, sauces and drink sizes. Find Raising Cane’s sides, Sunday opening hours and Apple Pay guidance.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog", images: ["/food/box.webp"] },
};
const tags: Record<ArticleKey, string> = {
  "combo-comparison": "Nutrition box caniac three fingers swap toast slaw",
  "calories-in-raising-canes-chicken-fingers":
    "Nutrition tenders pieces chicken 1 2 3 4 5 6",
  "raising-canes-drink-calories": "Nutrition beverage sweet unsweet lemonade",
  "raising-canes-sauce-nutrition": "Nutrition dipping cups fat fish gluten",
  "high-protein-orders": "Nutrition macros",
  "does-canes-take-apple-pay": "Ordering contactless wallet phone drive thru",
  "is-raising-canes-open-on-sundays": "Ordering weekend late night holiday",
  "does-raising-canes-have-macaroni-and-cheese":
    "Ordering macaroni fries sides texas toast coleslaw",
};
export default function Guides() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="guide-page wrap guide-hub">
        <Crumbs title="Guides" path="/blog" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              name: title,
              description,
              url: "https://canesnutritioncalculator.us/blog",
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: keys.length,
                itemListElement: keys.map((key, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: guides[key].title,
                  url: "https://canesnutritioncalculator.us/" + key,
                })),
              },
            }),
          }}
        />
        <header className="page-head">
          <div>
            <p className="eyebrow">
              <span className="checks" />
              Raising Cane’s guidebook
            </p>
            <h1>Nutrition &amp; ordering guides</h1>
            <p>
              Compare two meals, count the sauce cups or check a late-night
              stop. Open a nutrition example in the calculator to adjust your
              order.
            </p>
          </div>
          <div className="book-model">
            <MealModel />
          </div>
        </header>
        <nav className="jump-links" aria-label="Menu resources">
          <Link prefetch={false} href="/raising-canes-menu">
            Menu &amp; prices
          </Link>
          <Link prefetch={false} href="/allergen-menu">
            Allergen checker
          </Link>
          <Link prefetch={false} href="/gluten-free-menu">
            Gluten-free options
          </Link>
          <Link prefetch={false} href="/#calculator">
            Meal calculator →
          </Link>
        </nav>
        <Directory
          items={keys.map((slug) => ({
            slug,
            category: tags[slug].split(" ")[0],
            text: [slug, tags[slug], ...Object.values(guides[slug])].join(" "),
            card: <GuideCard slug={slug} />,
          }))}
        />
      </main>
      <SiteFooter />
    </>
  );
}
