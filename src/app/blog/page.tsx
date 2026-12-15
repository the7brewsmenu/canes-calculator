import "../field-guide.css";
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
        <div className="field-guide">
          <section id="meal-examples">
            <p className="eyebrow">
              <span className="checks" />
              Three ways to build a meal
            </p>
            <h2>How many calories are in a Raising Cane’s order?</h2>
            <p>
              The answer depends on where you start. Three individual chicken
              fingers, a packaged combo and a share of a Tailgate can put the
              same amount of chicken on your plate. The sides and sauce you need
              to count are different. Open any example below to change the
              portions.
            </p>
            <div className="fg-cards">
              <article className="surface">
                <h3>Three fingers and one sauce</h3>
                <p>
                  Three fingers contribute 390 calories. A full dip adds 190,
                  bringing the order to <strong>580 calories</strong>. If you
                  leave half the sauce, subtract 95 from that estimate.
                </p>
                <Link
                  prefetch={false}
                  href="/?chicken-finger=3&canes-sauce=1#calculator"
                >
                  Build the chicken and dip order →
                </Link>
              </article>
              <article className="surface">
                <h3>3 Finger Combo with lemonade</h3>
                <p>
                  The combo entry includes the fries, toast and sauce. Add a 22
                  fl oz lemonade to the 1,050-calorie base for{" "}
                  <strong>1,340 calories</strong>. Adding a separate dip would
                  count a second cup.
                </p>
                <Link
                  prefetch={false}
                  href="/?3-finger-combo=1&lemonade-regular=1#calculator"
                >
                  Try the combo with lemonade →
                </Link>
              </article>
              <article className="surface">
                <h3>A share of a Tailgate</h3>
                <p>
                  For three fingers, one dip and half an order of fries, add 210
                  calories for your share of the fries. That brings your plate
                  to <strong>790 calories</strong> before a drink. The group’s
                  pack size doesn’t change your portion.
                </p>
                <Link
                  prefetch={false}
                  href="/calories-in-raising-canes-chicken-fingers"
                >
                  Count a different portion →
                </Link>
              </article>
            </div>
          </section>
          <section id="group-orders" className="fg-pair">
            <div>
              <p className="eyebrow">
                <span className="checks" />
                Planning a group order
              </p>
              <h2>
                How do you split a Cane’s order when everyone eats differently?
              </h2>
              <p>
                For four people sharing 12 fingers, an equal split gives
                everyone three. If two people eat four each and two eat two
                each, the chicken alone comes to 520 calories on one plate and
                260 on the other. Dividing the whole meal by four would miss
                both portions.
              </p>
              <p>
                Keep a separate count of what you bought and what each person
                ate. Use the{" "}
                <Link prefetch={false} href="/raising-canes-menu#estimate">
                  price estimator
                </Link>{" "}
                for the shared bill, then enter each person’s portions in the
                calculator.
              </p>
            </div>
            <div className="fg-list surface">
              <h3>Before you divide the bill</h3>
              <div>
                <b>Choosing a combo?</b>
                <Link prefetch={false} href="/raising-canes-menu#protein-value">
                  Compare protein per dollar
                </Link>
              </div>
              <div>
                <b>Sharing sauce?</b>
                <Link
                  prefetch={false}
                  href="/raising-canes-sauce-nutrition#partial-dips"
                >
                  Estimate a partial cup
                </Link>
              </div>
              <div>
                <b>Pouring drinks?</b>
                <Link prefetch={false} href="/raising-canes-menu#gallon-prices">
                  Price each glass
                </Link>
              </div>
              <div>
                <b>Ordering on Sunday?</b>
                <Link
                  prefetch={false}
                  href="/is-raising-canes-open-on-sundays#pickup-window"
                >
                  Plan collection time
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
