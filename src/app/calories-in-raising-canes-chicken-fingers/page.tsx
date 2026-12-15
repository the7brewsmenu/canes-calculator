import { Article, articleMetadata } from "@/components/Guide";
import { menuItem, toNumber } from "@/data/menu";
import { NutritionSource } from "@/components/NutritionSource";
import Link from "next/link";

const slug = "calories-in-raising-canes-chicken-fingers";
export const metadata = articleMetadata(
  slug,
  "Raising Cane’s Chicken Fingers Calories and Protein | 1 to 6 Pieces",
);

const finger = menuItem("chicken-finger");
const sauce = menuItem("canes-sauce");
const combos = [
  "3-finger-combo",
  "box-combo",
  "caniac-combo",
  "sandwich-combo",
].map(menuItem);
const number = (value: number) => value.toLocaleString("en-US");

export default function ChickenFingerCaloriesPage() {
  return (
    <Article
      slug={slug}
      intro={
        <>
          One breaded chicken finger ({finger.serving}) has {finger.calories}{" "}
          calories and {finger.protein} g of protein before sides, sauce or a
          drink.
        </>
      }
    >
      <h2>Nutrition per chicken finger</h2>
      <p>
        One serving also contains {finger.totalFat} g of fat, {finger.carbs} g
        of carbohydrates and {finger.sodium} mg of sodium. For four fingers
        alone, multiply each value by four. That gives {4 * finger.calories}{" "}
        calories and {4 * toNumber(finger.protein)} g protein.
      </p>
      <NutritionSource />
      <h2>One to six fingers, with or without sauce</h2>
      <p>
        One {sauce.serving} cup of sauce adds {sauce.calories} calories and{" "}
        {sauce.sodium} mg sodium. The last column includes one cup for the whole
        order. Select a quantity to open it in the calculator.
      </p>
      <table className="w-full text-left text-sm tabular-nums">
        <thead>
          <tr>
            <th>Fingers</th>
            <th>Calories</th>
            <th>Protein</th>
            <th>Calories with sauce</th>
          </tr>
        </thead>
        <tbody>
          {[1, 2, 3, 4, 5, 6].map((count) => (
            <tr className="border-t border-black/10" key={count}>
              <th scope="row" className="py-3">
                <Link
                  className="text-[#b9151b] underline"
                  href={"/?chicken-finger=" + count + "#calculator"}
                >
                  {count}
                </Link>
              </th>
              <td>{count * finger.calories}</td>
              <td>{count * toNumber(finger.protein)} g</td>
              <td>{count * finger.calories + sauce.calories}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>How many calories are in each combo?</h2>
      <p>
        These are the published combo entries. Add the drink you choose
        separately. Standalone servings may differ from combo portions, so
        adding full sides to a finger count can give a different total.
      </p>
      {combos.map((combo) => (
        <Link
          key={combo.id}
          className="flex flex-wrap justify-between gap-2 border-t border-black/10 py-3"
          href={"/?" + combo.id + "=1#calculator"}
        >
          <strong className="text-[#b9151b] underline">{combo.name}</strong>
          <span>
            {number(combo.calories)} calories · {combo.protein} g protein ·{" "}
            {number(toNumber(combo.sodium))} mg sodium
          </span>
        </Link>
      ))}
      <p>
        The{" "}
        <Link href="/raising-canes-menu" className="underline">
          menu page
        </Link>{" "}
        shows restaurant ranges with drinks. Those ranges can differ from the
        dated nutrition guide used here.
      </p>
      <h2>What changes when you add a drink?</h2>
      <p>
        A regular sweet tea adds {menuItem("sweet-tea-regular").calories}{" "}
        calories. A regular unsweet tea adds{" "}
        {menuItem("unsweet-tea-regular").calories}. Compare the same order with
        each drink in the{" "}
        <Link
          className="underline"
          href="/?box-combo=1&sweet-tea-regular=1#calculator"
        >
          Box Combo calculator
        </Link>
        .
      </p>
      <p>
        Chicken fingers list egg, milk and wheat. See the{" "}
        <Link className="underline" href="/allergen-menu">
          allergen guide
        </Link>{" "}
        for shared frying oil information.
      </p>
      <p>
        For more detail, see{" "}
        <Link href="/high-protein-orders">protein per 100 calories</Link> or{" "}
        <Link href="/raising-canes-sauce-nutrition">sauce serving sizes</Link>.
      </p>
      <h2>How to count your share of a Tailgate</h2>
      <p>
        Count the fingers you ate and the amount of sauce you used. Four fingers
        and one dip come to {number(4 * finger.calories + sauce.calories)} kcal
        and {number(4 * toNumber(finger.sodium) + toNumber(sauce.sodium))} mg
        sodium. A second dip brings that to{" "}
        {number(4 * finger.calories + 2 * sauce.calories)} kcal.
      </p>
      <p>
        <Link href="/?chicken-finger=4&canes-sauce=1#calculator">
          Load four fingers and one sauce
        </Link>{" "}
        to add your own sides. The{" "}
        <Link href="/raising-canes-menu#tailgates">Tailgate sizes</Link> show
        how many cups are included in each pack.
      </p>
      <h2 id="weight">How to estimate a portion by weight</h2>
      <p>
        When the pieces are different sizes, a kitchen scale can help you
        describe the portion more closely. Use the weight of the cooked fingers,
        including the breading. Leave the plate, sauce and sides off the scale.
        Divide the weight in grams by 55 g and multiply by the nutrition value
        for one finger.
      </p>
      <div className="guide-example">
        <h3>Worked example for 165 g of chicken</h3>
        <p>
          165 g divided by 55 g gives three listed servings. At 130 calories per
          serving, that’s 390 calories. The same three servings contribute 36 g
          protein, 18 g fat, 15 g carbohydrates and 690 mg sodium.
        </p>
      </div>
      <p>
        For a smaller amount, 82.5 g works out to one and a half servings, or
        about 195 calories and 18 g protein. That estimate assumes the same
        proportion of chicken, breading and oil throughout the portion. A
        breading-heavy end piece can differ from a slice through the center.
      </p>
      <h3>What if you leave part of a finger?</h3>
      <p>
        If you started with four similar fingers and left half of one, count
        about 3½ fingers. That’s roughly 455 kcal and 42 g protein. The serving
        control on this page counts whole fingers, so keep that half-piece
        adjustment separate when logging leftovers.
      </p>
      <h2 id="finger-sides">
        What adds more calories, a fourth finger or a side?
      </h2>
      <p>
        Start with three plain fingers and add just one item. A fourth finger
        adds 130 kcal and 12 g protein. Toast adds 150 kcal and 4 g protein. A
        full order of fries adds 420 kcal and 5 g protein. These are individual
        menu servings with no sauce or beverage included.
      </p>
      <ul>
        <li>
          <Link href="/?chicken-finger=3&texas-toast=1#calculator">
            Three fingers with toast
          </Link>{" "}
          total 540 calories and 40 g protein.
        </li>
        <li>
          <Link href="/?chicken-finger=3&crinkle-cut-fries=1#calculator">
            Three fingers with fries
          </Link>{" "}
          total 810 calories and 41 g protein.
        </li>
      </ul>
      <p>
        Those two orders differ by just 1 g of protein but 270 calories. For the
        serving weights and carbohydrates behind that gap, see the{" "}
        <Link href="/does-raising-canes-have-macaroni-and-cheese#side-portions">
          side-by-side portion chart
        </Link>
        .
      </p>
    </Article>
  );
}
