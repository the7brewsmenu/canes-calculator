import Link from "next/link";
import { Article, articleMetadata } from "@/components/Guide";
import { NutritionSource } from "@/components/NutritionSource";
import { menuItem, toNumber } from "@/data/menu";
import { formatNumber as n } from "@/data/meal";

const slug = "raising-canes-sauce-nutrition";
export const metadata = articleMetadata(
  slug,
  "Cane’s Sauce Calories, Sodium & Allergens | Serving Guide",
);
const sauce = menuItem("canes-sauce");

export default function Sauce() {
  return (
    <Article
      slug={slug}
      intro={
        <>
          One {sauce.serving} cup of Cane’s Sauce has {sauce.calories} calories,{" "}
          {sauce.totalFat} g fat and {sauce.sodium} mg sodium.
        </>
      }
    >
      <h2>How much sauce did you use?</h2>
      <p>
        Here, a cup means one small dipping container. Half a dip is half its
        contents. That portion is an estimate based on the published full
        serving.
      </p>
      <table>
        <thead>
          <tr>
            <th>Portion</th>
            <th>kcal</th>
            <th>Fat</th>
            <th>Sodium</th>
          </tr>
        </thead>
        <tbody>
          {[0.5, 1, 2, 3].map((q) => (
            <tr key={q}>
              <th>
                {q === 0.5 ? (
                  "½ dip"
                ) : (
                  <Link href={"/?canes-sauce=" + q + "#calculator"}>
                    {q} {q === 1 ? "cup" : "cups"}
                  </Link>
                )}
              </th>
              <td>{n(q * sauce.calories)}</td>
              <td>{n(q * toNumber(sauce.totalFat))} g</td>
              <td>{n(q * toNumber(sauce.sodium))} mg</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        A full serving also contains {sauce.carbs} g carbohydrate, including{" "}
        {sauce.sugar} g sugar, and {sauce.protein} g protein.
      </p>
      <NutritionSource />
      <h2>Avoid counting the same cup twice</h2>
      <p>
        The standard Box and 3 Finger combos already include one sauce. The
        Caniac includes two. Use the sauce entry only for extra cups when
        starting with a published combo.
      </p>
      <p>
        A{" "}
        <Link href="/?box-combo=1&canes-sauce=1#calculator">
          Box Combo with one extra sauce
        </Link>{" "}
        comes to {n(menuItem("box-combo").calories + sauce.calories)} kcal
        before adding a drink.
      </p>
      <h2>What allergens are listed?</h2>
      <p>
        The guide lists egg, soy and fish (anchovies) for Cane’s Sauce. It
        identifies the sauce as gluten-free, but shared preparation areas can
        introduce cross-contact. Check the{" "}
        <Link href="/allergen-menu">allergen guide</Link> and ask staff about
        your order.
      </p>
      <h2>How much is one dip per chicken finger?</h2>
      <p>
        If three fingers share one dipping cup evenly, each gets about{" "}
        {n(sauce.calories / 3)} kcal and {n(toNumber(sauce.sodium) / 3)} mg of
        sodium from sauce. Three individual cups would triple the sauce total.
        For a shared container, count the portion you used.
      </p>
      <p>
        <Link href="/?chicken-finger=3&canes-sauce=1#calculator">
          Try three fingers with one cup
        </Link>
        . If you plan to change dips, compare{" "}
        <Link href="/allergen-menu#dip-guide">
          Cane’s Sauce and honey mustard allergen flags
        </Link>{" "}
        first.
      </p>
      <h2 id="partial-dips">How to estimate sauce left in the container</h2>
      <p>
        One serving is the restaurant’s small dipping container. If you leave
        sauce behind, estimate the fraction you ate. A container that’s still
        three-quarters full means you used about one quarter. The estimates
        below start with the published 43 g serving and round to the nearest
        tenth.
      </p>
      <table>
        <caption className="sr-only">
          Estimated sauce consumed from a single dipping container
        </caption>
        <thead>
          <tr>
            <th scope="col">Left over</th>
            <th scope="col">Eaten</th>
            <th scope="col">Calories</th>
            <th scope="col">Sodium</th>
          </tr>
        </thead>
        <tbody>
          {(
            [
              ["¾", 0.25],
              ["½", 0.5],
              ["¼", 0.75],
            ] as const
          ).map(([left, share]) => (
            <tr key={left}>
              <th scope="row">{left} left</th>
              <td>{n(43 * share)} g</td>
              <td>{n(sauce.calories * share)}</td>
              <td>{n(toNumber(sauce.sodium) * share)} mg</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        If the sauce is spread up the sides, judging the level by eye can be
        difficult. With a scale, weigh the same container before and after
        eating. A difference of 20 g corresponds to about 88 calories and 265 mg
        of sodium, assuming the missing sauce was eaten.
      </p>
      <h2 id="sauce-sodium">
        How much of the Box Combo’s sodium comes from sauce?
      </h2>
      <p>
        The published Box Combo contains 2,360 mg of sodium before the drink.
        Using the standalone dipping serving as a reference, 570 mg is about 24%
        of that total. Leaving half the included sauce would reduce the estimate
        by 285 mg of sodium and 95 calories.
      </p>
      <div className="guide-example">
        <h3>Two cups on the tray, one cup eaten</h3>
        <p>
          Imagine you order an extra dip with a Box and use half of each cup.
          Together that’s one full serving. Start with the{" "}
          <Link href="/?box-combo=1#calculator">standard Box entry</Link>.
          Adding another cup would count 190 calories you left behind.
        </p>
      </div>
      <p>
        The opposite applies when you start with{" "}
        <Link href="/calories-in-raising-canes-chicken-fingers">
          individual chicken fingers
        </Link>
        . Their entries cover chicken only. Add the amount of dip you used,
        including any share of a communal serving.
      </p>
      <h3>What about the sauce on a sandwich?</h3>
      <p>
        The sandwich entry already covers the assembled sandwich. The{" "}
        <a href="https://www.raisingcanes.com/menu/">menu description</a>{" "}
        includes sauce but gives no separate weight for the spread. Subtracting
        a whole dipping cup for a sandwich ordered without sauce would assume a
        portion the menu doesn’t specify.
      </p>
      <h2 id="dip-comparison">Cane’s Sauce vs. honey mustard vs. ketchup</h2>
      <p>
        For three individual fingers, the chicken contributes 390 calories. The
        table adds one published serving of each condiment. Package sizes
        differ, so these totals answer what happens when you use one whole
        container of each option.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Dip with 3 fingers</th>
            <th scope="col">Meal kcal</th>
            <th scope="col">Meal sodium</th>
          </tr>
        </thead>
        <tbody>
          {["canes-sauce", "honey-mustard", "ketchup"]
            .map(menuItem)
            .map((dip) => (
              <tr key={dip.id}>
                <th scope="row">
                  <Link
                    prefetch={false}
                    href={"/?chicken-finger=3&" + dip.id + "=1#calculator"}
                  >
                    {dip.name}
                  </Link>
                  <small>{dip.serving}</small>
                </th>
                <td>{390 + dip.calories}</td>
                <td>{n(690 + toNumber(dip.sodium))} mg</td>
              </tr>
            ))}
        </tbody>
      </table>
      <p>
        Honey mustard brings the meal down by 50 calories and 330 mg sodium
        compared with Cane’s Sauce, but the dip contains 13 g of sugar versus 4
        g. One ketchup pack has 250 mg sodium. Using two brings the ketchup
        alone to 500 mg, close to the 570 mg in one Cane’s Sauce.
      </p>
    </Article>
  );
}
