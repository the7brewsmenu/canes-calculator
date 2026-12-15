import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Plus, TriangleAlert } from "lucide-react";
import { Crumbs } from "@/components/Guide";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { MealModel } from "@/components/MealModel";
import { NutritionSource } from "@/components/NutritionSource";
import { nutritionGuide, nutritionVersion } from "@/data/menu";
import { GlutenExplorer } from "./GlutenExplorer";
import { GlutenGuide } from "./GlutenGuide";
import "../field-guide.css";
import "./gluten.css";

const title = "Raising Cane’s Gluten-Free Menu";
const pageTitle = title + " | Sauce, Fries & Shared Oil";
const description =
  "See which Raising Cane’s foods are listed as gluten-free, check fries and chicken for wheat risks, compare combo swaps and prepare questions for staff.";
export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: "/gluten-free-menu" },
  openGraph: {
    title: pageTitle,
    description,
    url: "/gluten-free-menu",
    siteName: "Cane’s Calc",
    type: "website",
    images: ["/food/slaw.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description,
    images: ["/food/slaw.webp"],
  },
};
const questions = [
  [
    "Are Raising Cane’s fries gluten-free?",
    <>
      The guide flags possible wheat exposure through shared frying oil. Fries
      are outside the restaurant’s gluten-free statement. Ask which foods use
      the same oil at your location.
    </>,
  ],
  [
    "Can I order “naked” chicken fingers?",
    <>
      The published chart has no separate entry for unbreaded chicken. Ask
      whether your location offers it and how the chicken is seasoned, handled
      and cooked. Removing breading alone cannot establish gluten-free
      preparation.
    </>,
  ],
  [
    "Is wheat-free the same as gluten-free?",
    <>
      Wheat is one source of gluten. Barley and rye also contain gluten, and
      neither has a separate column in the restaurant’s key. For a packaged
      item, check for an explicit gluten-free statement. The{" "}
      <a href="https://www.fda.gov/food/nutrition-education-resources-materials/gluten-and-food-labeling">
        FDA’s guide to gluten-free labeling
      </a>{" "}
      explains the US rules for food labels.
    </>,
  ],
  [
    "Does a gluten-free label cover other allergies?",
    <>
      Cane’s Sauce lists egg, soy and fish (anchovies). Coleslaw lists egg and
      the milk box lists milk. Use the{" "}
      <Link href="/allergen-menu">allergen checker</Link> to review each food
      for other allergens.
    </>,
  ],
  [
    "Can I rely on this menu if I have celiac disease?",
    <>
      The chart cannot establish how your individual order will be prepared.
      Tell staff you need to avoid gluten cross-contact and ask about
      ingredients, utensils, preparation surfaces and fryers. If they cannot
      confirm the preparation, leave the item out.
    </>,
  ],
  [
    "What if the delivery app doesn’t show allergen details?",
    <>
      Contact the restaurant preparing the order before checkout. Ask whether
      staff can accommodate your request and how they will identify the food at
      handoff. A delivery note alone cannot confirm what happens in the kitchen.
    </>,
  ],
] as const;
export default function GlutenFreeMenu() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="guide-page wrap gluten">
        <Crumbs title={title} path="/gluten-free-menu" />
        <header className="page-head">
          <div>
            <p className="eyebrow">
              <span className="checks" />
              Independent guide · {nutritionVersion}
            </p>
            <h1>{title}</h1>
            <p>
              Raising Cane’s identifies{" "}
              <strong>Cane’s Sauce, coleslaw and beverages</strong> as
              gluten-free. The kitchen also prepares foods containing gluten, so
              cross-contact is possible.
            </p>
            <nav aria-label="Gluten guide shortcuts">
              <a href="#check">Check a food ↓</a>
              <a href={nutritionGuide}>
                Official PDF <ArrowUpRight size={16} />
              </a>
            </nav>
          </div>
          <div className="gf-still">
            <Image
              alt="Coleslaw"
              src="/food/slaw.webp"
              unoptimized
              width={210}
              height={160}
            />
            <Image
              alt="Drink"
              src="/food/drink.webp"
              unoptimized
              width={165}
              height={215}
            />
            <MealModel variant="sauce" />
          </div>
        </header>
        <div className="gf-warning">
          <TriangleAlert aria-hidden="true" />
          <p>
            <strong>Shared fryer warning</strong> The asterisk beside
            crinkle-cut fries means they may come into contact with wheat, egg
            and milk through shared oil.
          </p>
        </div>
        <nav
          className="jump-links fg-nav"
          aria-label="Explore gluten-free topics"
        >
          <a href="#gluten-free-options">Sauce, slaw &amp; drinks</a>
          <a href="#side-and-drink">Nutrition</a>
          <a href="#gluten-swaps">Combo swaps</a>
          <a href="#gluten-contact">Cross-contact</a>
          <a href="#faq">FAQs</a>
        </nav>
        <GlutenExplorer />
        <GlutenGuide />
        <section className="gf-faq" id="faq">
          <div>
            <p className="eyebrow">
              <span className="checks" />
              Ordering questions
            </p>
            <h2>Gluten-free FAQs</h2>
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
        <section className="surface gf-source">
          <h2>How we read the guide</h2>
          <p>
            We use the restaurant’s explicit gluten-free statement first, then
            check for the shared-oil asterisk and wheat code. Anything outside
            those groups stays unconfirmed. Sizes and regional versions have
            separate entries.
          </p>
          <NutritionSource />
          <p>
            For meal ingredients and serving counts, check{" "}
            <a href="https://www.raisingcanes.com/menu/">
              Raising Cane’s US menu
            </a>
            . If a product or recipe has changed,{" "}
            <Link href="/contact-us">report a correction</Link>.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
