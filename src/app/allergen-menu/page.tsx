import "../field-guide.css";
import type { Metadata } from "next";
import Link from "next/link";
import { TriangleAlert, Plus, ArrowUpRight } from "lucide-react";
import { Crumbs } from "@/components/Guide";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { MealModel } from "@/components/MealModel";
import { NutritionSource } from "@/components/NutritionSource";
import { AllergenFinder } from "./AllergenFinder";
import { fryerWarning, nutritionGuide, nutritionVersion } from "@/data/menu";
import "./allergens.css";

const title = "Raising Cane’s Allergen Menu";
const pageTitle = title + " | Chicken, Sauce & Shared Fryers";
const description =
  "Search Raising Cane’s allergen chart by food or allergen. Check fries, chicken, toast, sauces and regional combos for listed allergens and shared oil warnings.";
export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: "/allergen-menu" },
  openGraph: {
    title: pageTitle,
    description,
    url: "/allergen-menu",
    siteName: "Cane’s Calc",
    type: "website",
    images: ["/food/box.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description,
    images: ["/food/box.webp"],
  },
};

const questions = [
  [
    "What oil does Raising Cane’s use for frying?",
    <>
      The restaurant describes a blend of soybean and canola oils. It explains
      that highly refined soybean oil is why the chicken fingers and fries do
      not carry a soy code for the oil. Ask the location to confirm the oil
      currently in use.
    </>,
  ],
  [
    "Does swapping coleslaw for toast change the allergens?",
    <>
      Coleslaw lists egg. Texas Toast lists milk, soy, wheat and sesame. Other
      parts of a combo can still contain egg. Review each component of a custom
      order with the restaurant.
    </>,
  ],
  [
    "Why are there three Kid’s Combo entries?",
    <>
      The guide separates the standard meal from the Louisville and Maryland
      versions. The Maryland row lists egg, milk and wheat. The standard and
      Louisville rows also list fish and soy. Confirm the local meal contents
      and the drink separately.
    </>,
  ],
  [
    "Does gluten-free mean milk-free?",
    <>
      No. The guide describes beverages as gluten-free, but the 1% milk box
      carries a milk code. Gluten is also handled in the kitchen. Read the{" "}
      <Link href="/gluten-free-menu">gluten and fryer guide</Link> for
      preparation details.
    </>,
  ],
  [
    "Can I look up an unbreaded chicken finger?",
    <>
      The chart has no separate entry for “naked” chicken. Ask the restaurant
      which ingredients and cooking equipment it would use for that request. The
      standard finger’s codes cannot describe a custom preparation.
    </>,
  ],
  [
    "Do the 3 Finger and Caniac combos have different allergen codes?",
    <>
      Both list egg, fish, milk, soy, wheat and sesame. The number of chicken
      fingers and sauce portions changes. You can{" "}
      <Link href="/combo-comparison">compare the standard combo portions</Link>{" "}
      before discussing modifications with staff.
    </>,
  ],
] as const;

export default function AllergenMenu() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap guide-page allergy">
        <Crumbs title={title} path="/allergen-menu" />
        <header className="page-head">
          <div>
            <p className="eyebrow">
              <span className="checks" />
              Independent guide · {nutritionVersion} data
            </p>
            <h1>{title}</h1>
            <p>
              Look up a food, follow an allergen across the menu or collect
              items to review with the restaurant.
            </p>
            <div className="al-actions">
              <a href="#finder">Check the menu ↓</a>
              <a href={nutritionGuide}>
                Official PDF <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="al-model">
            <MealModel />
          </div>
        </header>
        <div className="al-warning">
          <TriangleAlert aria-hidden="true" />
          <div>
            <strong>{fryerWarning}</strong> The asterisk on fries marks possible
            cross-contact. Chicken fingers list all three directly.{" "}
            <Link href="/gluten-free-menu">More about shared fryers</Link>
          </div>
        </div>
        <nav className="jump-links fg-nav" aria-label="Allergen guide sections">
          <a href="#allergen-key">Allergen codes</a>
          <a href="#combo-allergens">Box Combo</a>
          <a href="#dip-guide">Sauces & packets</a>
          <a href="#ordering-check">Group orders</a>
          <a href="#faq">FAQs</a>
        </nav>
        <AllergenFinder />
        <section id="faq" className="al-faq">
          <div>
            <p className="eyebrow">
              <span className="checks" />
              Ordering questions
            </p>
            <h2>Raising Cane’s allergen FAQs</h2>
          </div>
          <div>
            {questions.map(([q, a]) => (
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
        <section className="surface al-source" id="sources">
          <h2>About this allergen chart</h2>
          <NutritionSource />
          <p>
            We show each size and regional variation as its own entry. This
            chart covers published allergen codes. For full ingredients or
            changes to preparation, check directly with the restaurant.
          </p>
          <nav aria-label="Related menu tools">
            <Link href="/raising-canes-menu">Full menu →</Link>
            <Link href="/combo-comparison">Compare combos →</Link>
            <Link href="/raising-canes-drink-calories">Drink sizes →</Link>
            <Link href="/#calculator">Nutrition calculator →</Link>
          </nav>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
