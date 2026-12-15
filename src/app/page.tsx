import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BadgeCheck, Plus } from "lucide-react";
import {
  PopularOrders,
  ComboChart,
  Customizer,
  Budget,
  Protein,
  Breakdown,
  LiveBreakdown,
  Sauce,
  Drinks,
} from "@/components/OrderTools";
import { GuideCard } from "@/components/Guide";
import "./home-tools.css";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { MealModel } from "@/components/MealModel";
import {
  NutritionCalculator,
  MealBuilder,
} from "@/components/NutritionCalculator";
import { NutritionTable } from "@/components/NutritionTable";
import { NutritionSource } from "@/components/NutritionSource";
import {
  menuItem,
  nutritionItems,
  nutritionVersion,
  toNumber,
} from "@/data/menu";
import { swappedItem, formatNumber as n } from "@/data/meal";

const title = "Raising Cane’s Nutrition Calculator – Calories & Macros";
const description =
  "Build a Raising Cane’s order, compare drinks and sides, and check calories, protein, carbs, fat and sodium with serving sizes and sources.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    images: [
      {
        url: "/food/box.webp",
        width: 1200,
        height: 720,
        alt: "Chicken finger combo illustration",
      },
    ],
  },
};

const finger = menuItem("chicken-finger");
const box = menuItem("box-combo");
const sauce = menuItem("canes-sauce");
const extra = swappedItem(box.id);
const four = toNumber(finger.protein) * 4;
const faq = [
  [
    "How many calories are in one chicken finger?",
    "One " +
      finger.serving +
      " breaded finger has " +
      finger.calories +
      " calories before sauce or sides.",
  ],
  [
    "How much protein is in four Cane’s chicken fingers?",
    <>
      Four fingers provide {four} g of protein and {4 * finger.calories}{" "}
      calories. See{" "}
      <Link href="/calories-in-raising-canes-chicken-fingers">
        one to six pieces with sauce
      </Link>
      .
    </>,
  ],
  [
    "How many calories are in a Box Combo without a drink?",
    "The guide lists " +
      n(box.calories) +
      " calories for the base Box Combo. It already includes a cup of sauce.",
  ],
  [
    "How many calories are in a Box Combo with extra toast instead of slaw?",
    <>
      About {n(extra.calories)} kcal before a drink. This estimate subtracts{" "}
      {menuItem("coleslaw").calories} kcal for coleslaw and adds{" "}
      {menuItem("texas-toast").calories} kcal for toast.{" "}
      <a href="#customize">Try the swap</a>.
    </>,
  ],
  [
    "How many calories does extra Cane’s Sauce add?",
    "Each extra " +
      sauce.serving +
      " cup adds " +
      sauce.calories +
      " calories and " +
      sauce.sodium +
      " mg sodium.",
  ],
  [
    "Does the calculator include a drink?",
    <>
      Choose a beverage separately for standard combos. Examples that name a
      drink already include it. The Posty Way entry uses its full published 51
      oz serving. <a href="#drinks">Compare drink sizes</a>.
    </>,
  ],
  [
    "Why do combo totals differ from adding individual items?",
    <>
      Combo portions can differ from standalone servings. We use the
      restaurant’s published combo entry. The{" "}
      <Link href="/raising-canes-menu">ordering menu</Link> gives ranges with
      drink options and may reflect a different edition.
    </>,
  ],
  [
    "Which combo has the most protein?",
    <>
      Among the five base combos compared here, the Caniac has the most at{" "}
      {menuItem("caniac-combo").protein} g. The{" "}
      <a href="#protein">protein chart</a> also accounts for calories.
    </>,
  ],
  [
    "How many calories are in two slices of Texas toast?",
    "Two servings total " +
      menuItem("texas-toast").calories * 2 +
      " calories. Replacing a side changes the total by the difference between the two sides.",
  ],
  [
    "Can I compare a customized order with my original meal?",
    <>
      Yes. Select Compare in <a href="#calculator">the builder</a>, then change
      quantities or swap a side. The comparison stays on this page. Copy link
      shares only the current selection.
    </>,
  ],
  [
    "How accurate are the nutrition estimates?",
    "Actual servings, recipes and drink fill levels vary. The calculator uses the listed serving sizes. It cannot measure the portion you receive or determine allergy safety.",
  ],
  [
    "When was the nutrition information checked?",
    <>
      We reviewed the {nutritionVersion} guide on December 15, 2026. Updates are
      manual. If a newer publication changes a value,{" "}
      <Link href="/contact-us">send a correction</Link>.
    </>,
  ],
] as const;

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="home">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Cane’s Calc",
              description,
              url: "https://canesnutritioncalculator.us/",
              applicationCategory: "LifestyleApplication",
              operatingSystem: "Any",
              offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Cane’s Calc",
              url: "https://canesnutritioncalculator.us/",
              inLanguage: "en-US",
            }),
          }}
        />
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="checks" /> Independent nutrition guide
            </p>
            <h1>
              Raising Cane’s
              <br />
              <em>Nutrition Calculator</em>
            </h1>
            <p>
              Build your order and see calories, protein, carbs and fat as you
              go.
            </p>
            <a className="source" href="#sources">
              <BadgeCheck size={17} /> {nutritionVersion} data <i />{" "}
              {nutritionItems.length} menu items
            </a>
          </div>
          <MealModel />
        </section>
        <section
          aria-label="Nutrition calculator"
          id="calculator"
          className="wrap"
        >
          <noscript>
            <style>{".calculator-preview { display:none }"}</style>
            <div className="surface loading">
              Interactive controls require JavaScript.{" "}
              <a href="#table">Browse nutrition facts</a>
            </div>
          </noscript>
          <Suspense
            fallback={
              <fieldset
                className="calculator-preview min-w-0"
                disabled
                inert
                aria-busy="true"
              >
                <MealBuilder cart={{}} />
              </fieldset>
            }
          >
            <NutritionCalculator />
          </Suspense>
        </section>
        <nav className="wrap shortcuts" aria-label="Explore nutrition tools">
          {[
            ["popular", "Popular orders"],
            ["combos", "Compare"],
            ["customize", "Swaps"],
            ["budget", "Calorie budget"],
            ["table", "Nutrition facts"],
            ["protein", "Protein"],
            ["breakdown", "My breakdown"],
            ["sauce", "Sauce"],
            ["drinks", "Drinks"],
            ["faq", "FAQ"],
          ].map(([id, name]) => (
            <a key={id} href={"#" + id}>
              {name}
            </a>
          ))}
        </nav>
        <PopularOrders />
        <ComboChart />
        <Customizer />
        <Budget />
        <section className="wrap surface table-panel" id="table">
          <p className="eyebrow">
            <span className="checks" /> Full reference
          </p>
          <h2>Raising Cane’s nutrition facts</h2>
          <p>
            Values are per listed serving. The table keeps the guide’s original
            rounding and less-than values. For allergen warnings, see the{" "}
            <Link href="/allergen-menu">allergen menu</Link>.
          </p>
          <NutritionTable />
          <p className="fine">
            Source ·{" "}
            <a href="#sources">Raising Cane’s {nutritionVersion} guide</a>
          </p>
        </section>
        <Protein />
        <Suspense fallback={<Breakdown />}>
          <LiveBreakdown />
        </Suspense>
        <div className="wrap hub-section tasting">
          <Sauce />
          <Drinks />
        </div>
        <section className="wrap hub-section method-panel" id="sources">
          <div>
            <p className="eyebrow">
              <span className="checks" />
              Data &amp; accuracy
            </p>
            <h2>How we calculate nutrition</h2>
            <NutritionSource />
          </div>
          <div>
            <p>
              We multiply each item’s nutrients by the number of servings, then
              add them across the order. Combo entries stay intact. We label
              side substitutions as estimates.
            </p>
            <p>
              In totals, a value below 1 g counts as 0.5 g and a value below 5
              mg counts as 4 mg. The reference table preserves the original
              limits.
            </p>
            <p>
              Cane’s Calc is independent of Raising Cane’s.{" "}
              <Link href="/about-us">Read our methodology</Link> or{" "}
              <Link href="/contact-us">report an error</Link>.
            </p>
          </div>
        </section>
        <section className="wrap hub-section faq-section" id="faq">
          <div>
            <p className="eyebrow">
              <span className="checks" />
              Quick answers
            </p>
            <h2>Raising Cane’s nutrition FAQs</h2>
          </div>
          <div>
            {faq.map(([question, answer]) => (
              <details name="questions" key={question}>
                <summary>
                  {question}
                  <Plus size={20} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="wrap hub-section reading">
          <p className="eyebrow">
            <span className="checks" /> Further reading
          </p>
          <h2>More nutrition guides</h2>
          <div className="guide-grid">
            <GuideCard slug="calories-in-raising-canes-chicken-fingers" />
            <GuideCard slug="does-raising-canes-have-macaroni-and-cheese" />
            <GuideCard slug="combo-comparison" />
          </div>
          <Link className="more-link" href="/blog">
            Browse all nutrition and ordering guides →
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
