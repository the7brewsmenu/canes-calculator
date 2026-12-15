import Link from "next/link";
import { Article, articleMetadata } from "@/components/Guide";
import { NutritionSource } from "@/components/NutritionSource";
import { formatNumber as n, swappedItem } from "@/data/meal";
import { menuItem, toNumber } from "@/data/menu";

const slug = "combo-comparison";
export const metadata = articleMetadata(
  slug,
  "Raising Cane’s Box vs Caniac vs 3 Finger | Calories & Protein",
);
const box = menuItem("box-combo");
const three = menuItem("3-finger-combo");
const caniac = menuItem("caniac-combo");
const extra = swappedItem("box-combo");

export default function Comparison() {
  return (
    <Article
      slug={slug}
      intro={
        <>
          The Box Combo adds {box.calories - three.calories} calories over the 3
          Finger Combo. Moving from the Box to the Caniac adds{" "}
          {caniac.calories - box.calories} calories before your drink.
        </>
      }
    >
      <h2>Compare the three base meals</h2>
      <p>
        Select a combo to load its published nutrition into the calculator.
        Choose your drink separately to get the total for your order.
      </p>
      <table>
        <thead>
          <tr>
            <th>Combo</th>
            <th>kcal</th>
            <th>Protein</th>
            <th>Sodium</th>
          </tr>
        </thead>
        <tbody>
          {[three, box, caniac].map((i, index) => (
            <tr key={i.id}>
              <th>
                <Link href={"/?" + i.id + "=1#calculator"}>{i.name}</Link>
                <small>{[3, 4, 6][index]} fingers</small>
              </th>
              <td>{n(i.calories)}</td>
              <td>{i.protein} g</td>
              <td>{n(toNumber(i.sodium))} mg</td>
            </tr>
          ))}
        </tbody>
      </table>
      <NutritionSource />
      <h2>What changes between sizes?</h2>
      <p>
        The 3 Finger Combo has fries, toast and one sauce. The Box includes a
        fourth finger and coleslaw. The Caniac comes with six fingers, two
        sauces and a larger standard drink size. See the{" "}
        <Link href="/raising-canes-menu#combos">menu and price examples</Link>.
      </p>
      <p>
        For the Box to Caniac comparison, the published difference is{" "}
        {toNumber(caniac.protein) - toNumber(box.protein)} g of protein and{" "}
        {n(toNumber(caniac.sodium) - toNumber(box.sodium))} mg of sodium.
        Combining individual entries can give a different answer because serving
        sizes vary.
      </p>
      <h2 id="toast">Box Combo with no slaw and extra toast</h2>
      <p>
        Using standalone portions, remove {menuItem("coleslaw").calories} kcal
        for slaw and add {menuItem("texas-toast").calories} kcal for toast. That
        changes the estimate from {n(box.calories)} to{" "}
        <strong>{n(extra.calories)} kcal</strong>. Estimated protein rises from{" "}
        {box.protein} to {extra.protein} g.
      </p>
      <p>
        <Link href="/?box-combo-toast=1#calculator">
          Load the extra-toast estimate
        </Link>
        . This is a modeled swap. It is not a separate figure published by the
        restaurant. Ask your location about availability and{" "}
        <Link href="/allergen-menu">allergens</Link>.
      </p>
      <h2>When a smaller combo has more calories</h2>
      <p>
        A 3 Finger Combo with regular sweet tea totals{" "}
        {n(three.calories + menuItem("sweet-tea-regular").calories)} kcal. A Box
        with regular unsweet tea totals{" "}
        {n(box.calories + menuItem("unsweet-tea-regular").calories)} kcal. The
        drink changes which order has fewer calories. Compare{" "}
        <Link href="/raising-canes-drink-calories">cup sizes and sugar</Link>.
      </p>
      <h2>One Caniac or two 3 Finger Combos?</h2>
      <p>
        Both orders include six fingers and two sauces. Two smaller meals give
        you two servings each of toast and fries. The Caniac gives you one of
        each plus coleslaw. With drinks left out, the two smaller meals total{" "}
        {n(2 * three.calories)} kcal and {2 * toNumber(three.protein)} g
        protein. That’s {n(2 * three.calories - caniac.calories)} kcal more than
        a Caniac.
      </p>
      <p>
        <Link href="/?3-finger-combo=2#calculator">
          Load both smaller meals
        </Link>{" "}
        if you’re splitting the order. Add each person’s drink once. For costs,
        check the{" "}
        <Link href="/raising-canes-menu#combo-value">
          six-finger price comparison
        </Link>
        .
      </p>
      <h2 id="with-drinks">
        How many calories are in each combo with a drink?
      </h2>
      <p>
        A regular drink comes with the 3 Finger and Box combos. The Caniac comes
        with a large. That change in cup size matters when you compare a full
        order. The table uses 22 fl oz for the first two meals and 32 fl oz for
        the Caniac. Choose a total to load both the food and the drink.
      </p>
      <table className="combo-drinks">
        <caption className="sr-only">
          Combo calories with the standard size of each drink
        </caption>
        <thead>
          <tr>
            <th scope="col">Combo</th>
            <th scope="col">Unsweet tea</th>
            <th scope="col">Sweet tea</th>
            <th scope="col">Lemonade</th>
          </tr>
        </thead>
        <tbody>
          {[three, box, caniac].map((meal, i) => {
            const size = i === 2 ? "large" : "regular";
            return (
              <tr key={meal.id}>
                <th scope="row">
                  {meal.name}
                  <small>{i === 2 ? 32 : 22} fl oz</small>
                </th>
                {["unsweet-tea", "sweet-tea", "lemonade"].map((key) => {
                  const drink = menuItem(key + "-" + size);
                  return (
                    <td key={key}>
                      <Link
                        aria-label={
                          meal.name +
                          " with " +
                          drink.name +
                          ", " +
                          (meal.calories + drink.calories) +
                          " kcal"
                        }
                        href={
                          "/?" + meal.id + "=1&" + drink.id + "=1#calculator"
                        }
                      >
                        {n(meal.calories + drink.calories)}
                      </Link>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
      <p>
        With sweet tea, moving from the Box to the Caniac adds 650 calories. The
        food accounts for 540 of those calories. The larger tea accounts for the
        remaining 110. If you choose unsweet tea with both, the entire
        difference comes from the food.
      </p>
      <h3>Why the menu board may show a different number</h3>
      <p>
        The <a href="https://www.raisingcanes.com/menu/">US menu</a> shows a
        calorie range for each bundle. For example, the Box range begins at
        1,290 kcal. The nutrition guide used here gives the base Box entry as
        1,270 kcal. The publications differ by 20 kcal at that starting point.
        We keep each source’s numbers intact instead of assigning those 20
        calories to a particular ingredient.
      </p>
      <h2 id="four-fingers">A fourth finger or the full Box Combo?</h2>
      <p>
        If you want four fingers but don’t plan to eat coleslaw, compare the
        smaller combo plus an individual finger with the standard Box. Starting
        with the 3 Finger Combo and adding one finger gives{" "}
        {n(three.calories + menuItem("chicken-finger").calories)} kcal and 58 g
        of protein before a drink. That’s 90 kcal and 2 g of protein below the
        published Box entry.
      </p>
      <p>
        <Link href="/?3-finger-combo=1&chicken-finger=1#calculator">
          Try the four-finger order without slaw
        </Link>{" "}
        and check the{" "}
        <Link href="/raising-canes-menu#combo-value">
          price difference at the sampled stores
        </Link>
        . In the Houston example the two choices are only a cent apart, so the
        side you want may matter more than the price.
      </p>
    </Article>
  );
}
