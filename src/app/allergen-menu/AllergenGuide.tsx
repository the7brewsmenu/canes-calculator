import Image from "next/image";
import Link from "next/link";
import { allergenLabels, menuItem } from "@/data/menu";

const topics = [
  [
    "E",
    "Egg in chicken, slaw and dips",
    "Chicken fingers, coleslaw and Cane’s Sauce each carry an egg code. Ordering a Box without slaw still leaves two listed sources. Check honey mustard and mayonnaise separately if you change the dip.",
  ],
  [
    "M",
    "Milk beyond the drink cup",
    "Chicken fingers and Texas Toast both list milk. A switch from the 1% milk box to lemonade only changes the drink. Honey mustard also carries a milk flag, and the fries have a shared-oil warning.",
  ],
  [
    "F",
    "Fish in a chicken meal",
    "The fish code on Cane’s Sauce refers to anchovies. The chicken sandwich comes with sauce already on the bun. If you usually check only the dipping cups, check the sandwich entry too.",
  ],
  [
    "S",
    "Soy in toast and sauce",
    "Texas Toast and Cane’s Sauce both list soy. The codes on these items are a separate issue from the restaurant’s explanation of refined soybean oil in its fryers. Ask about each if you need to avoid soy.",
  ],
  [
    "W",
    "Wheat and shared equipment",
    "Chicken fingers, Texas Toast and the sandwich carry a wheat code. Fries have an asterisk for possible contact in the oil. Check the fryer even when ordering fries on their own.",
  ],
  [
    "SS",
    "Sesame on the menu",
    "The guide uses SS for sesame and S for soy. Texas Toast lists both. The sandwich has its own sesame flag, so a sandwich order without a side of toast still needs a sesame check.",
  ],
] as const;

export function AllergenGuide({ show }: { show: (code: string) => void }) {
  return (
    <div className="field-guide">
      <section id="allergen-key">
        <p className="eyebrow">
          <span className="checks" />
          Read the chart
        </p>
        <h2>Where common allergens appear at Raising Cane’s</h2>
        <p>
          Start with the allergen you need to check. Each example explains how
          the same code can appear in different parts of a meal. Use the button
          on a card to see every matching entry in the menu above.
        </p>
        <div className="fg-cards">
          {topics.map(([code, title, body]) => (
            <article className="surface" key={code}>
              <span className="fg-code">{code}</span>
              <h3>{title}</h3>
              <p>{body}</p>
              <button onClick={() => show(code)}>
                Show {title.split(" ")[0].toLowerCase()} flags ↑
              </button>
            </article>
          ))}
        </div>
        <div className="fg-caption">
          <strong>What about nuts or shellfish?</strong> The guide includes N
          for nuts. None of the entries in this edition carry N, and its key has
          no separate shellfish code. Fish and shellfish are different questions
          for staff. If a code is missing, ask about the specific ingredient and
          shared equipment.
        </div>
      </section>
      <section id="combo-allergens" className="fg-pair">
        <div>
          <p className="eyebrow">
            <span className="checks" />
            One order, several sources
          </p>
          <h2>Box Combo allergens, item by item</h2>
          <p>
            The standard{" "}
            <Link href="/raising-canes-menu#combos">Box Combo</Link> lists egg,
            fish, milk, soy, wheat and sesame. A single combo row tells you
            which flags apply to the published meal. To discuss a change with
            staff, it helps to know where those flags appear.
          </p>
          <p>
            For example, leaving out the dipping cup removes one listed source
            of soy. Texas Toast still carries soy. If the restaurant replaces
            toast with fries, the extra fries still carry the shared-oil
            warning.
          </p>
          <p>
            Check your drink separately. The 1% milk box is a useful example of
            why a beverage choice matters even when a combo already has a milk
            flag.
          </p>
        </div>
        <div className="fg-list surface">
          <Image
            width={240}
            height={144}
            alt=""
            src="/food/box.webp"
            unoptimized
          />
          {[
            ["chicken-finger", "4 chicken fingers"],
            ["texas-toast", "Texas Toast"],
            ["coleslaw", "Coleslaw"],
            ["canes-sauce", "Cane’s Sauce"],
            ["crinkle-cut-fries", "Crinkle-cut fries"],
          ].map(([id, name]) => {
            const food = menuItem(id);
            return (
              <div key={id}>
                <b>{name}</b>
                <span>
                  {food.allergen.includes("*") ? "Shared oil · " : ""}
                  {allergenLabels(food)
                    .map(([n]) => n)
                    .join(", ")}
                </span>
              </div>
            );
          })}
        </div>
      </section>
      <section id="dip-guide">
        <p className="eyebrow">
          <span className="checks" />
          Sauces & packets
        </p>
        <h2>Cane’s Sauce vs. honey mustard and other condiments</h2>
        <p>
          A sauce change can introduce a different allergen. Compare the codes
          for the individual servings before asking for a substitution. For a
          packaged condiment, match the brand and product to the packet you
          receive.
        </p>
        <div className="fg-list surface">
          {[
            [
              "canes-sauce",
              "Fish refers to anchovies. Remember the sauce inside the sandwich.",
            ],
            [
              "honey-mustard",
              "Switching from Cane’s Sauce keeps egg and introduces a milk flag.",
            ],
            [
              "kraft-mayonnaise",
              "Check the actual packet if a different brand is supplied.",
            ],
            [
              "ketchup",
              "The chart has a dash. Read the current cup label with staff.",
            ],
            [
              "louisiana-hot-sauce",
              "This entry covers the Louisiana packet only.",
            ],
          ].map(([id, note]) => {
            const i = menuItem(id);
            return (
              <div key={id}>
                <b>{i.name}</b>
                <span>
                  {allergenLabels(i)
                    .map(([n]) => n)
                    .join(", ") || "None listed"}
                </span>
                <p>{note}</p>
              </div>
            );
          })}
        </div>
        <p>
          For serving sizes and sodium, see the{" "}
          <Link href="/raising-canes-sauce-nutrition">
            Cane’s Sauce nutrition guide
          </Link>
          . To check the restaurant’s separate gluten statement, see{" "}
          <Link href="/gluten-free-menu">
            gluten-free options and shared fryers
          </Link>
          .
        </p>
      </section>
      <section id="ordering-check" className="fg-dark">
        <p className="eyebrow">
          <span className="checks" />
          Pickup & group orders
        </p>
        <h2>How to check a custom order at the counter</h2>
        <ol>
          <li>
            <h3>Describe the exact meal</h3>
            <p>
              Name the allergen, the main item, any replacements and every dip.
              For a sandwich, mention the sauce on the bun. For a kids’ meal,
              include the drink and the location.
            </p>
          </li>
          <li>
            <h3>Ask about preparation</h3>
            <p>
              Ask staff to check the current ingredient labels and explain which
              fryers, utensils and work surfaces are shared. A request for a
              separate bag only addresses how the order is packed.
            </p>
          </li>
          <li>
            <h3>Check the handoff</h3>
            <p>
              For a{" "}
              <Link href="/raising-canes-menu#tailgates">Tailgate order</Link>,
              ask staff to identify the individual meal and any separate sauces
              before serving. If a label or preparation detail is unclear, ask
              for clarification before eating.
            </p>
          </li>
        </ol>
      </section>
    </div>
  );
}
