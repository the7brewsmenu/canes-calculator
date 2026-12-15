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
    </div>
  );
}
