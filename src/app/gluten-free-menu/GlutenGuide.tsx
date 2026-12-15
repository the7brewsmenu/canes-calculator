import Image from "next/image";
import Link from "next/link";
import { menuItem, nutritionVersion } from "@/data/menu";

const options = [
  [
    "canes-sauce",
    "sauce",
    "Is Cane’s Sauce gluten-free?",
    "Yes. The restaurant names its signature sauce specifically. That statement covers the sauce in the cup. Once someone dips a breaded chicken finger into it, crumbs can enter the cup. Ask for your own portion before the food is shared.",
    "/raising-canes-sauce-nutrition",
    "Compare sauce portions",
  ],
  [
    "coleslaw",
    "slaw",
    "What about coleslaw?",
    "Coleslaw is the one side named in the gluten-free statement. If you’re ordering it alongside a breaded meal, ask how it’s portioned and whether staff can pack it separately. For an egg allergy, check the slaw’s egg flag as well.",
    "/allergen-menu#combo-allergens",
    "Check side allergens",
  ],
  [
    "unsweet-tea-regular",
    "drink",
    "Which drinks are included?",
    "The statement covers beverages as a category, including sweet tea, unsweet tea and lemonade. For a seasonal drink or an added flavor, ask about the specific mix or syrup if it isn’t in the published chart.",
    "/raising-canes-drink-calories",
    "Compare drink sizes",
  ],
] as const;

export function GlutenGuide() {
  return (
    <div className="field-guide gf-reading">
      <section id="gluten-free-options">
        <p className="eyebrow">
          <span className="checks" />A closer look
        </p>
        <h2>What can you order gluten-free at Raising Cane’s?</h2>
        <p>
          The {nutritionVersion} guide identifies a dip, a side and drinks. It
          lists wheat for every standard chicken entrée and combo. If you’re
          planning lunch with friends, check whether the available side and
          drink suit your plans before counting on a full meal here.
        </p>
        <div className="fg-cards">
          {options.map(([id, art, title, body, href, link]) => (
            <article className="surface" key={id}>
              <Image
                src={"/food/" + art + ".webp"}
                width={150}
                height={96}
                alt=""
                unoptimized
              />
              <h3>{title}</h3>
              <p>{body}</p>
              <Link href={href}>{link} →</Link>
            </article>
          ))}
        </div>
        <div className="fg-caption">
          <strong>Why are there so many beverage entries?</strong> A regular
          lemonade and a gallon jug have separate nutrition rows. The{" "}
          <a href="#check">menu checker</a> counts each size separately, so its
          result count can be much larger than the number of distinct recipes.
        </div>
      </section>
      <section className="fg-pair" id="side-and-drink">
        <div>
          <p className="eyebrow">
            <span className="checks" />
            Portions &amp; nutrition
          </p>
          <h2>Coleslaw and a drink, by the numbers</h2>
          <p>
            A serving of coleslaw is {menuItem("coleslaw").serving}. It provides{" "}
            {menuItem("coleslaw").protein} g of protein. The three drinks here
            add no protein, so even the highest-calorie pairing offers little
            protein for a main meal.
          </p>
          <p>
            Compare the same side with three regular 22 fl oz drinks. Each row
            includes the slaw and one drink. Select a pairing to open those two
            servings in the calculator, where you can also check sodium and
            total carbohydrates.
          </p>
          <p>
            If you add a separate 1.5 oz cup of Cane’s Sauce, count another{" "}
            {menuItem("canes-sauce").calories} calories and{" "}
            {menuItem("canes-sauce").sodium} mg of sodium. The sauce is optional
            and excluded from these totals.
          </p>
        </div>
        <div className="fg-list surface">
          <h3>One slaw + one regular drink</h3>
          {[
            ["unsweet-tea-regular", "Unsweet tea"],
            ["sweet-tea-regular", "Sweet tea"],
            ["lemonade-regular", "Lemonade"],
          ].map(([id, name]) => {
            const slaw = menuItem("coleslaw"),
              drink = menuItem(id);
            return (
              <div key={id}>
                <Link href={"/?coleslaw=1&" + id + "=1#calculator"}>
                  Slaw + {name.toLowerCase()} ↗
                </Link>
                <span>{slaw.calories + drink.calories} kcal</span>
              </div>
            );
          })}
          <p>
            These examples use published serving sizes. A different fill level
            or a refill changes the drink total.
          </p>
        </div>
      </section>
      <section id="gluten-swaps">
        <p className="eyebrow">
          <span className="checks" />
          Order changes
        </p>
        <h2>Can you make a Cane’s combo gluten-free with swaps?</h2>
        <p>
          None of the standard combos has a published gluten-free version. To
          evaluate a change, look at what stays on the tray. These examples use
          the{" "}
          <Link href="/raising-canes-menu#combos">standard combo contents</Link>
          . Your restaurant can confirm which substitutions it offers.
        </p>
        <div className="fg-list surface">
          <div>
            <h3>Chicken sandwich without the bun</h3>
            <p>
              The sandwich still contains three breaded chicken fingers. Each
              finger carries a wheat code. Requesting the sandwich without bread
              leaves that source of wheat in place.
            </p>
          </div>
          <div>
            <h3>Box Combo with coleslaw instead of fries</h3>
            <p>
              This removes the fries and their shared-oil warning from the
              order. The chicken fingers and Texas Toast both list wheat. The
              extra slaw does not change either item’s ingredients.
            </p>
          </div>
          <div>
            <h3>Kids Combo with a different drink</h3>
            <p>
              The standard Kids Combo comes without Texas Toast. It still
              includes two chicken fingers and fries. Switching the drink to
              juice changes only the beverage. Check the{" "}
              <Link href="/allergen-menu#faq">regional kids’ meal entries</Link>{" "}
              for other differences.
            </p>
          </div>
          <div>
            <h3>Honey mustard instead of Cane’s Sauce</h3>
            <p>
              Only the signature sauce is named in the gluten-free statement.
              Honey mustard has no wheat code, but the chart doesn’t establish
              its gluten status. Ask to see the current label or supplier
              information. The{" "}
              <Link href="/allergen-menu#dip-guide">condiment comparison</Link>{" "}
              covers other listed allergens.
            </p>
          </div>
        </div>
      </section>
      <section className="fg-dark" id="gluten-contact">
        <p className="eyebrow">
          <span className="checks" />
          Shared kitchens
        </p>
        <h2>How to check for gluten cross-contact</h2>
        <ol>
          <li>
            <h3>Before you order</h3>
            <p>
              Start with the foods you actually want. For fries, ask whether
              breaded chicken goes into the same oil. A separate basket can
              still sit in shared oil. Use the{" "}
              <a href="#questions">question builder</a> to keep your requests
              together.
            </p>
          </li>
          <li>
            <h3>While food is prepared</h3>
            <p>
              For a cold side, the fryer question tells you very little. Ask
              about the scoop, work surface and whether the person portioning
              the slaw has just handled toast or chicken. Find out what staff
              can do to prevent crumbs from reaching your serving.
            </p>
          </li>
          <li>
            <h3>When sharing a meal</h3>
            <p>
              For a{" "}
              <Link href="/raising-canes-menu#party-budget">
                Tailgate gathering
              </Link>
              , set aside individual portions before anyone starts dipping. Keep
              the lids on separate cups and use dedicated serving utensils so
              guests don’t move crumbs between dishes.
            </p>
          </li>
        </ol>
      </section>
      <p className="gf-evidence">
        For general guidance beyond the restaurant’s menu, see the{" "}
        <a href="https://celiac.org/what-is-gluten/sources-of-gluten/">
          Celiac Disease Foundation’s guide to sources of gluten
        </a>
        .
      </p>
    </div>
  );
}
