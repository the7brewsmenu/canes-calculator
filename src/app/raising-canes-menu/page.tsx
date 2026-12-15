import "../field-guide.css";
import Link from "next/link";
import { Plus } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { Crumbs } from "@/components/Guide";
import { MealModel } from "@/components/MealModel";
import { NutritionSource } from "@/components/NutritionSource";
import PriceMenu from "./PriceMenu";
import "./prices.css";
const pageTitle =
  "Raising Cane’s Menu & Prices | Combo and Tailgate Calculator";
const description =
  "Explore all 23 Raising Cane’s US menu listings with calories, sample prices, drink sizes and Tailgate totals. Build an order and split the bill.";
export const metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: "/raising-canes-menu" },
  openGraph: {
    title: pageTitle,
    description,
    url: "/raising-canes-menu",
    siteName: "Cane’s Calc",
    type: "website",
    images: ["/food/caniac.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description,
    images: ["/food/caniac.webp"],
  },
};
const faq = [
  [
    "How much does extra Cane’s Sauce cost?",
    <>
      All three stores listed an individual 1.5 oz sauce at $0.45. Three extra
      cups would add $1.35. Check{" "}
      <a href="#sauce">individual items and sides</a> before adding cups already
      included in a combo.
    </>,
  ],
  [
    "Does the combo price include a drink?",
    <>
      Yes. The standard drink is included. Add a separate drink only if you want
      an extra one. Check your location for any upgrade charge and adjust the
      combo price in your estimate.
    </>,
  ],
  [
    "Is a Tailgate cheaper than separate chicken fingers?",
    <>
      In the Houston sample, 25 individual fingers cost $49.75. A 25-Finger
      Tailgate cost $41.99 with eight sauces. That’s $7.76 less before any sides
      or drinks.
    </>,
  ],
  [
    "Why does an item say “No sample”?",
    <>
      The selected store has no recorded price for this item. Other stores’
      prices are shown for comparison only. Add the item and enter its unit
      price from your local menu. The estimate waits for all missing prices
      before showing a total.
    </>,
  ],
  [
    "How do I check pickup prices and hours?",
    <>
      Choose a restaurant and pickup time on{" "}
      <a href="https://order.raisingcanes.com/">Cane’s ordering site</a>. Check{" "}
      <Link href="/is-raising-canes-open-on-sundays">Sunday hours</Link> and{" "}
      <Link href="/does-canes-take-apple-pay">payment options</Link> before you
      go.
    </>,
  ],
] as const;
export default function Menu() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="guide-page wrap pm">
        <Crumbs title="Menu and prices" path="/raising-canes-menu" />
        <header className="page-head">
          <div>
            <p className="eyebrow">
              <span className="checks" />
              US menu · October & November 2026 samples
            </p>
            <h1>Raising Cane’s menu &amp; prices</h1>
            <p>
              Explore 5 combos, 6 extras, 8 drinks and 4 Tailgates from the US
              menu, plus additional ordering options. Compare sample prices and
              split the bill. For today’s pickup prices,{" "}
              <a href="https://order.raisingcanes.com/">
                choose your restaurant
              </a>
              .
            </p>
            <small>
              Prices are in US dollars before tax, fees and tips.{" "}
              <a href="#sources">See price sources</a>
            </small>
          </div>
          <div className="pm-model">
            <MealModel />
          </div>
        </header>
        <PriceMenu />
        <section className="pm-faq">
          <div>
            <p className="eyebrow">
              <span className="checks" />
              Before you order
            </p>
            <h2>Menu and pricing FAQs</h2>
          </div>
          <div>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={19} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="surface pm-source" id="sources">
          <h2>Where the numbers come from</h2>
          <p>
            <a href="https://dineprice.com/raising-canes/">
              DinePrice’s November 6, 2026 snapshot
            </a>{" "}
            covers one Uber Eats listing per city. Delivery prices may differ
            from in-store prices. These examples do not update live.
          </p>
          <p>
            The{" "}
            <a href="https://www.raisingcanes.com/menu/">official US menu</a>{" "}
            provides combo ranges, extras, drinks and Tailgate quantities.
            Fries, coleslaw, the sandwich, jug lemonade and jug sweet tea have
            different calorie figures in the nutrition guide. Calculator links
            use guide values.
          </p>
          <p>
            For missing local prices and additional options,{" "}
            <a href="https://janesrestaurant.com/menu/raising-canes-menu/">
              Janes Restaurant Directory
            </a>{" "}
            reports online ordering prices from Baton Rouge, Dallas and Las
            Vegas on October 26, 2026. These ranges stay separate from the
            delivery estimate. The public US menu does not publish a single
            national price list.
          </p>
          <NutritionSource />
          <p>
            Before making substitutions, review the{" "}
            <Link href="/allergen-menu">allergen chart</Link> and{" "}
            <Link href="/gluten-free-menu">gluten-free guide</Link>.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
