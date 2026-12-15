import { useState } from "react";
import { menuItem } from "@/data/menu";
import Link from "next/link";
import { combos, stores, catalog } from "./prices";

type Basket = Record<string, number>;
const examples: {
  title: string;
  basket: Basket;
  note: string;
  people: number;
}[] = [
  {
    title: "Three fingers and a dip",
    basket: { "chicken-finger": 3, "canes-sauce": 1 },
    people: 1,
    note: "For a chicken-only order, three individual fingers and one sauce leave out the fries, toast and drink. Compare this with the 3 Finger Combo if you plan to add sides.",
  },
  {
    title: "Two meals with extra sauce",
    basket: { "box-combo": 1, "3-finger-combo": 1, "canes-sauce": 2 },
    people: 2,
    note: "One Box and one 3 Finger Combo give you seven fingers and two drinks. Both meals include a sauce. The two extras bring the order to four dipping cups.",
  },
  {
    title: "Dinner for four",
    basket: { "box-combo": 2, "kids-combo": 2 },
    people: 4,
    note: "Two Boxes and two Kids Combos include twelve fingers, four servings of fries and four drinks. This is a mix of adult and kids’ portions. An equal bill split won’t reflect the different meal prices.",
  },
];
function dollars(n: number) {
  return "$" + (n / 100).toFixed(2);
}
export function BuyingGuide({
  store,
  load,
}: {
  store: number;
  load: (basket: Basket, people: number) => void;
}) {
  const [pour, setPour] = useState(16);
  const city = stores[store][0];
  function cost(basket: Basket, index = store) {
    let sum = 0;
    for (const [id, q] of Object.entries(basket)) {
      const cents = catalog.find((i) => i.id === id)?.prices[index];
      if (cents == null) return null;
      sum += cents * q;
    }
    return sum;
  }
  const ranked = combos
    .map(({ id, name, prices }) => {
      const grams = Number(menuItem(id).protein);
      const cents = prices[store]!;
      return { id, name, grams, cents, ratio: (grams * 100) / cents };
    })
    .sort((a, b) => b.ratio - a.ratio);
  const glasses = Math.floor(128 / pour);
  const tea = cost({ "sweet-tea-jug": 1 })!;
  const lemonade = cost({ "lemonade-jug": 1 })!;
  const plus = cost({ "3-finger-combo": 1, "chicken-finger": 1 })!;
  const box = cost({ "box-combo": 1 })!;
  const two = cost({ "3-finger-combo": 2 })!;
  const caniac = cost({ "caniac-combo": 1 })!;
  const sandwich = cost({
    "chicken-sandwich": 1,
    "crinkle-cut-fries": 1,
    fountain: 1,
  })!;
  const full = cost({ "sandwich-combo": 1 })!;
  return (
    <div className="field-guide">
      <section id="city-prices">
        <p className="eyebrow">
          <span className="checks" />
          Three stores side by side
        </p>
        <h2>Raising Cane’s combo prices in Houston, Chicago and Dallas</h2>
        <p>
          What changes when you order the same meal in a different city? These
          are the original November 6, 2026 Uber Eats listings for one
          restaurant in each city. The comparisons below use those published
          prices, before tax, fees, tips or any edits in your estimate.
        </p>
        <div className="fg-matrix surface">
          <table>
            <caption className="sr-only">
              Sample combo prices in US dollars
            </caption>
            <thead>
              <tr>
                <th scope="col">Combo</th>
                {stores.map(([name], i) => (
                  <th scope="col" key={name} data-current={i === store}>
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {combos.map((food) => (
                <tr key={food.id}>
                  <th scope="row">{food.name}</th>
                  {food.prices.map((p, i) => (
                    <td key={i} data-current={i === store}>
                      {p === null ? "—" : dollars(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The two Texas listings matched on all five combos. The largest gap was
          on the Caniac, which cost $1.10 more at the Chicago store. The
          sandwich had the smallest gap at 50 cents. These differences describe
          the three restaurants sampled, not citywide averages.
        </p>
      </section>
      <section id="budget-orders">
        <p className="eyebrow">
          <span className="checks" />
          {city} · Sample subtotals
        </p>
        <h2>How much does a meal cost for one, two or four?</h2>
        <p>
          Use these examples as a starting point for your own order. Loading one
          replaces your current estimate and clears manual price edits.{" "}
          <a href="#stores">Switch sample stores</a> to compare the same
          baskets.
        </p>
        <div className="fg-cards">
          {examples.map(({ title, basket, people, note }) => {
            const total = cost(basket);
            return (
              <article key={title} className="surface">
                <h3>{title}</h3>
                <strong className="fg-price">
                  {total === null ? "No sample" : dollars(total)}
                </strong>
                <small>
                  {people === 1
                    ? "One person"
                    : people +
                      " people" +
                      (total === null
                        ? ""
                        : " · about " + dollars(total / people) + " each")}
                </small>
                <p>{note}</p>
                <button onClick={() => load(basket, people)}>
                  Load order for {people} →
                </button>
              </article>
            );
          })}
        </div>
        <div className="fg-caption">
          <strong>What can you order under $10?</strong> The 3 Finger Combo came
          in at $9.89 in Houston and Dallas and $10.79 in Chicago. Adding a
          45-cent sauce to the $9.89 meal brings it to $10.34. If $10 is your
          checkout limit, remember to leave room for tax and fees.
        </div>
      </section>
      <section id="combo-value" className="fg-dark">
        <p className="eyebrow">
          <span className="checks" />
          {city} · Compare the extras
        </p>
        <h2>When is a combo better value?</h2>
        <ol>
          <li>
            <h3>Four chicken fingers</h3>
            <p>
              A 3 Finger Combo plus one extra finger costs {dollars(plus)}. The
              Box costs {dollars(box)} and includes coleslaw.{" "}
              {box > plus
                ? "Leaving off the slaw by ordering the smaller combo plus a finger saves just " +
                  dollars(box - plus) +
                  "."
                : "The Box costs " +
                  dollars(plus - box) +
                  " less and includes the extra side."}
            </p>
          </li>
          <li>
            <h3>Six fingers for two</h3>
            <p>
              Two 3 Finger Combos cost {dollars(two)}. A Caniac costs{" "}
              {dollars(caniac)}, saving {dollars(two - caniac)}. Both give you
              six fingers and two sauces. The pair of combos gives you two
              portions each of fries and toast, plus two 22 oz drinks. The
              Caniac has one of each side, coleslaw and one 32 oz drink.
            </p>
          </li>
          <li>
            <h3>Sandwich with sides</h3>
            <p>
              A standalone sandwich, fries and the starting fountain drink price
              add up to {dollars(sandwich)}. The Sandwich Combo is{" "}
              {dollars(full)}, a difference of {dollars(sandwich - full)}. Check
              the standalone cup size before comparing it with the combo’s 22 oz
              drink.
            </p>
          </li>
        </ol>
      </section>
      <section id="protein-value" className="fg-pair">
        <div>
          <p className="eyebrow">
            <span className="checks" />
            {city} · Protein per dollar
          </p>
          <h2>
            Which Raising Cane’s combo gives you the most protein for your
            money?
          </h2>
          <p>
            The {ranked[0].name} leads at{" "}
            <strong>
              {ranked[0].ratio.toFixed(2)} g of protein per dollar
            </strong>{" "}
            in this store’s sample. If you want at least 50 g for the lowest
            total price, the Sandwich Combo reaches that mark for{" "}
            {dollars(full)}. That leaves {dollars(caniac - full)} in your budget
            compared with the Caniac.
          </p>
          <p>
            To compare your local prices, divide the grams of protein in the
            standard meal by its price in dollars. Use the full combo price even
            if you skip the drink. The figures here use the nutrition guide’s
            combo values before any drink or extra items.
          </p>
          <p>
            See{" "}
            <Link prefetch={false} href="/high-protein-orders">
              high-protein orders at Cane’s
            </Link>{" "}
            for options with different calorie totals.
          </p>
        </div>
        <div className="fg-list surface">
          <h3>Combo rankings at {city} prices</h3>
          {ranked.map(({ id, name, grams, cents, ratio }) => (
            <div key={id}>
              <b>
                {name}
                <small className="pm-equation">
                  {grams} g ÷ {dollars(cents)}
                </small>
              </b>
              <span>{ratio.toFixed(2)} g/$</span>
            </div>
          ))}
        </div>
      </section>
      <section id="box-extras">
        <p className="eyebrow">
          <span className="checks" />
          {city} · Custom orders
        </p>
        <h2>How much does a Box Combo cost with extras?</h2>
        <p>
          Start with the {dollars(box)} Box Combo. It already comes with four
          fingers, one toast and one sauce, so each example adds a second
          serving of one item or a fifth finger. These are separate purchases.
          Ask your restaurant about substitutions before assuming a swap costs
          the same.
        </p>
        <div className="fg-cards">
          {["canes-sauce", "texas-toast", "chicken-finger"].map((id) => {
            const food = menuItem(id);
            const extra = cost({ [id]: 1 })!;
            return (
              <article className="surface" key={id}>
                <h3>Extra {food.name}</h3>
                <strong className="fg-price">{dollars(box + extra)}</strong>
                <small>Box price + {dollars(extra)}</small>
                <p>
                  Adds {food.calories} calories and {food.protein} g of protein.
                  The food total comes to{" "}
                  {(
                    menuItem("box-combo").calories + food.calories
                  ).toLocaleString("en-US")}{" "}
                  calories before your drink.
                </p>
                <Link
                  prefetch={false}
                  href={"/?box-combo=1&" + id + "=1#calculator"}
                >
                  Calculate with {food.name} →
                </Link>
              </article>
            );
          })}
        </div>
        <div className="fg-caption">
          If you want a fifth finger and a second sauce, the Box with both costs{" "}
          {dollars(box + cost({ "chicken-finger": 1, "canes-sauce": 1 })!)}. For{" "}
          {dollars(
            caniac - box - cost({ "chicken-finger": 1, "canes-sauce": 1 })!,
          )}{" "}
          more, the Caniac gives you a sixth finger and a 32 oz drink instead of
          22 oz. Compare{" "}
          <Link prefetch={false} href="/combo-comparison">
            full combo nutrition
          </Link>{" "}
          before choosing.
        </div>
      </section>
      <section id="party-budget" className="fg-pair">
        <div>
          <p className="eyebrow">
            <span className="checks" />
            Party planning
          </p>
          <h2>How many chicken fingers should you order for a group?</h2>
          <p>
            Start with how many fingers each guest wants. For eight guests at
            three each, you need 24 fingers. One 25-Finger Tailgate leaves one
            spare and gives everyone one sauce. For eight guests at four each,
            you need 32, so a single 25-pack comes up seven short.
          </p>
          <p>
            The example uses the Houston and Dallas listings. A 50-pack serves
            the same number of fingers as two 25-packs and includes the same 16
            sauces. At $79.99 versus $83.98, the larger pack saves $3.99.
          </p>
          <p>
            Check the <a href="#tailgates">Tailgate size guide</a> for larger
            groups. For mixed orders, check the{" "}
            <Link href="/allergen-menu#ordering-check">
              group allergen checklist
            </Link>{" "}
            before sharing food.
          </p>
        </div>
        <div className="fg-list surface">
          <h3>Sample order for eight</h3>
          <div>
            <b>25 fingers with 8 sauces</b>
            <span>$41.99</span>
          </div>
          <div>
            <b>4 fries to share</b>
            <span>$9.96</span>
          </div>
          <div>
            <b>1 gallon of sweet tea</b>
            <span>$5.99</span>
          </div>
          <div>
            <b>Subtotal</b>
            <span>$57.94</span>
          </div>
          <div>
            <b>Per person</b>
            <span>≈ $7.24</span>
          </div>
          <p>
            One US gallon divides into eight 16 oz servings before ice. If you
            want one full order of fries per guest, add another $9.96 at these
            stores.
          </p>
        </div>
      </section>
      <section id="gallon-prices" className="fg-pair">
        <div>
          <p className="eyebrow">
            <span className="checks" />
            {city} · Drinks for a group
          </p>
          <h2>
            How much is a gallon of Raising Cane’s tea or lemonade per glass?
          </h2>
          <p>
            Sweet and unsweet tea each cost {dollars(tea)} per gallon at this
            sample store. Lemonade costs {dollars(lemonade)}, so switching one
            jug to tea saves {dollars(lemonade - tea)}. For a mixed order, one
            tea and one lemonade cost {dollars(tea + lemonade)}.
          </p>
          <p>
            Choose how much liquid you plan to pour into each cup. A US gallon
            holds 128 fluid ounces. For a cup filled partly with ice, use the
            amount of drink you pour. Count refills as extra servings.
          </p>
          <p>
            Compare{" "}
            <Link prefetch={false} href="/raising-canes-drink-calories">
              tea and lemonade calories by size
            </Link>{" "}
            or <a href="#drinks">add jugs to your estimate</a>.
          </p>
        </div>
        <div className="fg-list surface">
          <h3>Cost per full glass</h3>
          <div
            role="group"
            aria-label="Drink poured per glass"
            className="pm-pours"
          >
            {[8, 12, 16].map((oz) => (
              <button
                key={oz}
                aria-pressed={pour === oz}
                onClick={() => setPour(oz)}
              >
                {oz} oz
              </button>
            ))}
          </div>
          <p aria-live="polite">
            <strong>{glasses} full glasses</strong> per gallon · {128 % pour} fl
            oz left over
          </p>
          <div>
            <b>Sweet or unsweet tea</b>
            <span>{dollars(tea / glasses)}</span>
          </div>
          <div>
            <b>Lemonade</b>
            <span>{dollars(lemonade / glasses)}</span>
          </div>
          <p>
            Each price divides the whole jug cost among full glasses only,
            rounded to the nearest cent.
          </p>
        </div>
      </section>
    </div>
  );
}
