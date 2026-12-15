import Link from "next/link";
import { Article, articleMetadata } from "@/components/Guide";
import { NutritionSource } from "@/components/NutritionSource";
import { calculateTotals, formatNumber as n, type Cart } from "@/data/meal";

const slug = "high-protein-orders";
export const metadata = articleMetadata(
  slug,
  "Raising Cane’s High-Protein Orders | Protein per 100 Calories",
);
const meals: [string, Cart][] = [
  ["3 fingers", { "chicken-finger": 3 }],
  ["4 fingers + slaw", { "chicken-finger": 4, coleslaw: 1 }],
  ["3 fingers + sauce", { "chicken-finger": 3, "canes-sauce": 1 }],
  ["Chicken sandwich", { "chicken-sandwich": 1 }],
  ["3 Finger Combo", { "3-finger-combo": 1 }],
  ["Box Combo", { "box-combo": 1 }],
  ["Caniac Combo", { "caniac-combo": 1 }],
];
const rows = meals
  .map(([label, cart]) => {
    const totals = calculateTotals(cart);
    const params = new URLSearchParams();
    for (const [id, q] of Object.entries(cart)) params.set(id, String(q));
    return {
      label,
      url: "/?" + params + "#calculator",
      ...totals,
      ratio: (100 * totals.protein) / totals.calories,
    };
  })
  .sort((a, b) => b.ratio - a.ratio);

export default function Protein() {
  return (
    <Article
      slug={slug}
      intro="Among these seven orders, three fingers alone provide the most protein per 100 calories. The Caniac Combo provides the most total protein. Portion size changes the comparison."
    >
      <h2>Protein per serving and per 100 kcal</h2>
      <p>
        These examples use the listed items only. The combo rows use published
        meal values without an added drink. Select an order to see all
        nutrients.
      </p>
      <table className="compact">
        <thead>
          <tr>
            <th>Order</th>
            <th>kcal</th>
            <th>Protein</th>
            <th>g per 100 kcal</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th>
                <Link href={r.url}>{r.label}</Link>
                <small>{n(r.sodium)} mg sodium</small>
              </th>
              <td>{n(r.calories)}</td>
              <td>{r.protein} g</td>
              <td>{r.ratio.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <NutritionSource />
      <h2>How to read the last column</h2>
      <p>
        Divide grams of protein by total calories and multiply by 100. Three
        fingers give 36 g in 390 kcal. That works out to 9.2 g per 100 kcal. A
        cup of sauce adds 190 kcal and no protein, bringing the same three
        fingers to 6.2 g per 100 kcal.
      </p>
      <h2>Similar protein, different meals</h2>
      <p>
        Four fingers and a side of coleslaw provide 49 g protein. The 3 Finger
        Combo provides 46 g and includes toast, fries and sauce. Compare the
        sodium and portions above when deciding which order suits you.
      </p>
      <p>
        Explore{" "}
        <Link href="/calories-in-raising-canes-chicken-fingers">
          individual finger servings
        </Link>{" "}
        or see{" "}
        <Link href="/raising-canes-sauce-nutrition">
          how extra sauce changes the numbers
        </Link>
        .
      </p>
      <h2>Which orders reach 40 or 60 g of protein?</h2>
      <p>
        With chicken fingers alone, three provide 36 g and four provide 48 g. A
        fifth brings the total to 60 g in 650 calories. The Box Combo also lists
        60 g, spread across the chicken and the other components of a
        1,270-calorie meal.
      </p>
      <p>
        Compare <Link href="/?chicken-finger=5#calculator">five fingers</Link>{" "}
        with the <Link href="/?box-combo=1#calculator">standard Box</Link>. If
        you add a drink, the protein per 100 calories can change even when the
        total grams stay the same.
      </p>
      <h2 id="protein-budget">
        How much protein fits under 500, 700 or 1,000 calories?
      </h2>
      <p>
        Here are three examples built from individual items. Each stays below
        the listed calorie ceiling before a drink. The ceilings are comparison
        points, not recommended daily targets. Select an order to see its
        ingredients and change the portions.
      </p>
      <table>
        <caption className="sr-only">Chicken orders by calorie ceiling</caption>
        <thead>
          <tr>
            <th scope="col">Under</th>
            <th scope="col">Order</th>
            <th scope="col">kcal</th>
            <th scope="col">Protein</th>
          </tr>
        </thead>
        <tbody>
          {(
            [
              [500, "3 fingers + slaw", { "chicken-finger": 3, coleslaw: 1 }],
              [
                700,
                "4 fingers + toast",
                { "chicken-finger": 4, "texas-toast": 1 },
              ],
              [
                1000,
                "6 fingers + sauce",
                { "chicken-finger": 6, "canes-sauce": 1 },
              ],
            ] as [number, string, Cart][]
          ).map(([limit, name, cart]) => {
            const total = calculateTotals(cart);
            const params = new URLSearchParams(
              Object.entries(cart).map(([key, value]) => [key, String(value)]),
            );
            return (
              <tr key={limit}>
                <th scope="row">{n(limit)} kcal</th>
                <td>
                  <Link href={"/?" + params + "#calculator"}>{name}</Link>
                </td>
                <td>{total.calories}</td>
                <td>{total.protein} g</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p>
        For the middle example, four fingers with toast leave 30 calories before
        the 700 mark. One full sauce cup would bring the order to 860 calories.
        If the dip is the part you want most,{" "}
        <Link href="/?chicken-finger=3&canes-sauce=1&coleslaw=1#calculator">
          three fingers, sauce and slaw
        </Link>{" "}
        come to 670 calories and 37 g of protein.
      </p>
      <h2 id="protein-tradeoffs">
        When protein totals are close, compare the rest of the meal
      </h2>
      <p>
        The chicken sandwich supplies 45 g of protein in 810 calories. Four
        individual fingers provide 48 g in 520 calories. The difference is only
        3 g of protein, but the sandwich includes a bun, lettuce and sauce and
        has 1,650 mg sodium versus 920 mg for the four fingers.
      </p>
      <p>
        If you like the sandwich format, compare it with the Sandwich Combo
        instead. The combo entry adds 5 g of protein and 320 calories before
        your drink. That comparison uses the restaurant’s complete entries for
        both orders.
      </p>
      <h3>How a drink changes protein density</h3>
      <p>
        A Box with unsweet tea has 60 g of protein in 1,270 calories, or 4.7 g
        per 100 calories. With regular sweet tea the same 60 g is spread over
        1,500 calories, giving 4.0 g per 100 calories. Use the{" "}
        <Link href="/raising-canes-drink-calories#tea-sizes">
          tea size comparison
        </Link>{" "}
        to see what happens with a smaller pour.
      </p>
      <p>
        For more combinations, filter the{" "}
        <Link href="/#budget">calorie budget finder</Link> and sort by most
        protein. Check the portion name before comparing a plain chicken order
        with a complete combo.
      </p>
    </Article>
  );
}
