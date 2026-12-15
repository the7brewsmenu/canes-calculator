import Link from "next/link";
import { LegalPage, infoMeta } from "@/components/LegalPage";
import { NutritionSource } from "@/components/NutritionSource";
import { nutritionItems, menuItem } from "@/data/menu";
import { calculateTotals, formatNumber as n } from "@/data/meal";
const page = "about-us";
export const metadata = infoMeta(
  page,
  "About Cane’s Calc | Data Sources & Calculator Method",
  "See how Cane’s Calc calculates calories and macros, handles combo substitutions, checks nutrition data and explains corrections.",
);
export default function Page() {
  return (
    <LegalPage
      page={page}
      intro="Cane’s Calc is an independent guide to the US Raising Cane’s menu. We help you compare meals, check portions and see how one change affects an order."
    >
      <h2 id="purpose">What we do</h2>
      <p>
        We built the <Link href="/#calculator">meal calculator</Link> around
        questions a menu board can leave open. How much does a second dipping
        cup add? Does a smaller combo still have fewer calories after you choose
        a drink? Our <Link href="/blog">ordering guides</Link> link to examples
        you can adjust yourself.
      </p>
      <p>
        Raising Cane’s does not operate, sponsor or endorse this site. We don’t
        take orders or receive restaurant payments.
      </p>
      <div className="info-stats">
        <div>
          <strong>{nutritionItems.length}</strong>Published entries
        </div>
        <div>
          <strong>{new Set(nutritionItems.map((i) => i.category)).size}</strong>
          Menu categories
        </div>
        <div>
          <strong>1–12</strong>Servings per item
        </div>
      </div>
      <h2 id="sources">Where our numbers come from</h2>
      <NutritionSource />
      <p>
        We match each item to its serving size. A drink sold in three cup sizes
        has three entries. Regional combos keep their own values. The{" "}
        <Link href="/#table">nutrition table</Link> preserves the guide’s
        rounding and less-than symbols.
      </p>
      <p>
        We use the{" "}
        <a href="https://www.raisingcanes.com/menu/">restaurant’s US menu</a>{" "}
        for combo contents and advertised calorie ranges. Prices follow a
        separate, dated sample of delivery listings. See{" "}
        <Link href="/raising-canes-menu#sources">
          how the price examples were collected
        </Link>
        .
      </p>
      <h2 id="calculation">How we calculate a meal</h2>
      <p>
        For each nutrient, we multiply the listed amount by the number of
        servings and add the results. A standard combo is one entry, including
        its listed sides and sauce. Select a drink separately. For special
        bundles such as the Posty Way, check the published serving before adding
        extras.
      </p>
      <div className="info-receipt">
        <h3>Box Combo with regular sweet tea</h3>
        <div>
          Box Combo <b>{n(menuItem("box-combo").calories)} kcal</b>
        </div>
        <div>
          Sweet tea · 22 fl oz{" "}
          <b>{menuItem("sweet-tea-regular").calories} kcal</b>
        </div>
        <div>
          Total{" "}
          <b>
            {n(
              calculateTotals({ "box-combo": 1, "sweet-tea-regular": 1 })
                .calories,
            )}{" "}
            kcal
          </b>
        </div>
        <Link href="/?box-combo=1&sweet-tea-regular=1#calculator">
          Open this example →
        </Link>
      </div>
      <p>
        The macro chart estimates the share of calories from protein and
        carbohydrates at 4 kcal per gram and fat at 9 kcal per gram. The
        displayed calorie total uses published calories. Rounding and fiber can
        cause the two calculations to differ.
      </p>
      <h2 id="estimates">Where estimates enter the calculation</h2>
      <p>
        For arithmetic, we count a value listed as less than 1 g as 0.5 g, and
        less than 5 mg as 4 mg. These are working estimates. The source gives an
        upper limit rather than a measured amount.
      </p>
      <p>
        For the <Link href="/combo-comparison#toast">extra-toast swap</Link>, we
        subtract one standalone serving of coleslaw and add one slice of Texas
        Toast. The restaurant may use different portions. Allergen flags stay
        tied to the original combo. Check the replacement ingredients with
        staff.
      </p>
      <h2 id="verify-entry">How to verify a nutrition entry</h2>
      <p>
        To check a result against the restaurant’s guide, first match the item
        name, serving size and units. A gallon of sweet tea and a regular cup
        share a recipe name but represent very different amounts. For chicken,
        check whether the row covers a single finger or a complete meal.
      </p>
      <p>
        Our December comparison covered {nutritionItems.length} entries. For
        each matched serving we checked calories, total fat, saturated fat,
        trans fat, cholesterol, sodium, carbohydrates, fiber, sugar, protein and
        the allergen code. A match confirms that we transcribed that edition of
        the guide correctly. It can’t tell you how much a particular piece of
        chicken weighs.
      </p>
      <p>
        For a second check, try{" "}
        <Link href="/?chicken-finger=2#calculator">two individual fingers</Link>
        . At 12 g of protein each, the total should be 24 g. If the single
        serving matches the source but the total looks wrong, include the
        quantity in your{" "}
        <Link href="/contact-us#calculator-help">calculator report</Link>.
      </p>
      <h2 id="corrections">Reviews and corrections</h2>
      <p>
        In December 2026, we compared the existing records with the August guide
        and corrected 95 fields across 17 items. Those changes included chicken
        finger protein and Box Combo sodium.
      </p>
      <p>
        If a number looks wrong,{" "}
        <Link href="/contact-us#email">
          send the item, serving size and source edition
        </Link>
        . For questions about preparation or a food allergy, contact the
        restaurant directly. Our{" "}
        <Link href="/disclaimer#allergies">allergy notice</Link> explains the
        limits of the chart.
      </p>
    </LegalPage>
  );
}
