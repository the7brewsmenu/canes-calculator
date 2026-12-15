"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  RotateCcw,
} from "lucide-react";
import {
  artwork,
  calculateTotals,
  formatNumber as n,
  readCart,
  selected,
  swappedItem,
  type Cart,
} from "@/data/meal";
import {
  allergenLabels,
  menuItem,
  toNumber,
  type NutritionItem,
} from "@/data/menu";
import { MealModel } from "./MealModel";

type Idea = { name: string; cart: Cart };
function fingers(count: number, sides: Cart = {}): Cart {
  return { "chicken-finger": count, ...sides };
}
const combos = [
  "kids-combo",
  "3-finger-combo",
  "sandwich-combo",
  "box-combo",
  "caniac-combo",
].map(menuItem);
const box = menuItem("box-combo");
const toastBox = swappedItem(box.id);
const sauce = menuItem("canes-sauce");
const picks: Idea[] = [
  { name: "Three fingers", cart: fingers(3) },
  { name: "Three fingers & sauce", cart: fingers(3, { [sauce.id]: 1 }) },
  { name: "Four fingers & sauce", cart: fingers(4, { [sauce.id]: 1 }) },
  { name: "Box Combo", cart: { [box.id]: 1 } },
  { name: "Box · no slaw, extra toast", cart: { [toastBox.id]: 1 } },
  {
    name: "Box & regular sweet tea",
    cart: { [box.id]: 1, "sweet-tea-regular": 1 },
  },
  { name: "Caniac Combo", cart: { "caniac-combo": 1 } },
  {
    name: "Caniac & large lemonade",
    cart: { "caniac-combo": 1, "lemonade-large": 1 },
  },
];
const choices: Idea[] = [
  ...picks,
  { name: "Two fingers & toast", cart: fingers(2, { "texas-toast": 1 }) },
  { name: "Three fingers & slaw", cart: fingers(3, { coleslaw: 1 }) },
  { name: "Four fingers & slaw", cart: fingers(4, { coleslaw: 1 }) },
  { name: "Four fingers & toast", cart: fingers(4, { "texas-toast": 1 }) },
  { name: "Five fingers & sauce", cart: fingers(5, { [sauce.id]: 1 }) },
  {
    name: "Three fingers & fries",
    cart: fingers(3, { "crinkle-cut-fries": 1 }),
  },
  { name: "Chicken sandwich", cart: { "chicken-sandwich": 1 } },
  { name: "3 Finger Combo", cart: { "3-finger-combo": 1 } },
  { name: "Sandwich Combo", cart: { "sandwich-combo": 1 } },
  {
    name: "3 Finger Combo & regular lemonade",
    cart: { "3-finger-combo": 1, "lemonade-regular": 1 },
  },
];
const meals = choices.map((i) => ({ ...i, ...calculateTotals(i.cart) }));
const example = fingers(3, { "texas-toast": 1, [sauce.id]: 1 });

function OrderLink({
  cart,
  children,
  className = "tool-link",
  label,
}: {
  cart: Cart;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const params = new URLSearchParams();
  for (const [id, q] of Object.entries(cart)) if (q) params.set(id, String(q));
  return (
    <Link
      prefetch={false}
      href={"/?" + params + "#calculator"}
      className={className}
      aria-label={label}
    >
      {children}
    </Link>
  );
}
function Segments({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly string[];
  value: number;
  onChange: (index: number) => void;
}) {
  return (
    <div role="group" aria-label={label} className="segments">
      {options.map((option, i) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(i)}
          aria-pressed={i === value}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
function Heading({ tag, children }: { tag: string; children: ReactNode }) {
  return (
    <>
      <p className="eyebrow">
        <span className="checks" />
        {tag}
      </p>
      <h2>{children}</h2>
    </>
  );
}
export function PopularOrders() {
  return (
    <section id="popular" className="wrap hub-section">
      <Heading tag="Quick picks">Popular Raising Cane’s orders</Heading>
      <p>
        Load an example to replace the current meal. Drinks count only when
        named.
      </p>
      <div className="pick-grid">
        {meals
          .slice(0, picks.length)
          .map(({ name, cart, calories, protein }) => {
            const [first, second] = selected(cart);
            const image = artwork(first);
            const badge = cart["chicken-finger"]
              ? cart["chicken-finger"] + "×"
              : cart[toastBox.id]
                ? "Toast swap"
                : second
                  ? second.serving
                  : "Food only";
            return (
              <OrderLink
                key={name}
                className="pick"
                label={"Load " + name + " · " + n(calories) + " kcal"}
                cart={cart}
              >
                <div className="pick-art">
                  <Image
                    width={130}
                    height={78}
                    unoptimized
                    alt=""
                    src={image}
                  />
                  {second?.id === sauce.id && (
                    <Image
                      unoptimized
                      alt=""
                      width={54}
                      height={45}
                      src={artwork(second)}
                    />
                  )}
                  <span className="pick-badge">{badge}</span>
                  <ArrowUpRight size={18} />
                </div>
                <strong>{name}</strong>
                <span>
                  {n(calories)} kcal{cart[toastBox.id] ? " est." : ""} ·{" "}
                  {protein} g protein
                </span>
              </OrderLink>
            );
          })}
      </div>
    </section>
  );
}

const measures = [
  "calories",
  "protein",
  "carbs",
  "totalFat",
  "sodium",
] as const;
const units = ["kcal", "g", "g", "g", "mg"];
export function ComboChart() {
  const [metric, select] = useState(0);
  const value = (i: NutritionItem) => toNumber(i[measures[metric]]);
  const max = Math.max(...combos.map(value));
  return (
    <section id="combos" className="wrap hub-section chart-pair">
      <div>
        <Heading tag="Five base meals">Compare Cane’s combos</Heading>
        <p>
          Each bar shows one published combo before you add a drink. The Kids
          Combo uses the standard entry. Regional versions are in the{" "}
          <a href="#table">full nutrition table</a>.
        </p>
        <div className="callout" aria-live="polite">
          <b>
            {n(Math.abs(value(combos[4]) - value(box)))} {units[metric]}
          </b>
          <span>
            {value(combos[4]) >= value(box) ? "more" : "less"} in the Caniac
            than the Box Combo
          </span>
        </div>
        <Link className="more-link" href="/combo-comparison">
          Compare portions and sides <ArrowRight size={16} />
        </Link>
      </div>
      <div className="surface tool-pad">
        <Segments
          label="Combo metric"
          options={["Calories", "Protein", "Carbs", "Fat", "Sodium"]}
          value={metric}
          onChange={select}
        />
        {combos.map((item) => (
          <OrderLink
            className="measure-row"
            cart={{ [item.id]: 1 }}
            key={item.id}
          >
            <span>
              {item.name} <ArrowUpRight size={14} />
            </span>
            <strong>
              {n(value(item))} {units[metric]}
            </strong>
            <div className="rail">
              <div style={{ width: (100 * value(item)) / max + "%" }} />
            </div>
          </OrderLink>
        ))}
      </div>
    </section>
  );
}

const additions = [
  ["chicken-finger", "Extra chicken finger"],
  ["canes-sauce", "Extra sauce"],
  ["texas-toast", "Extra toast"],
  ["coleslaw", "Extra coleslaw"],
];
const drinkTypes = [
  "",
  "sweet-tea-regular",
  "unsweet-tea-regular",
  "lemonade-regular",
];
export function Customizer() {
  const [swap, setSwap] = useState(false);
  const [extras, setExtras] = useState<string[]>([]);
  const [drink, setDrink] = useState(0);
  const cart: Cart = { [swap ? toastBox.id : box.id]: 1 };
  extras.forEach((id) => (cart[id] = 1));
  if (drink) cart[drinkTypes[drink]] = 1;
  const result = calculateTotals(cart);
  const delta = result.calories - box.calories;
  const options: [string, boolean, number, () => void][] = [
    [
      "Swap slaw for toast",
      swap,
      toastBox.calories - box.calories,
      () => setSwap(!swap),
    ],
    ...additions.map(([id, label]): [string, boolean, number, () => void] => [
      label,
      extras.includes(id),
      menuItem(id).calories,
      () =>
        setExtras((prev) =>
          prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id],
        ),
    ]),
  ];
  return (
    <section id="customize" className="wrap hub-section customizer">
      <div className="custom-left">
        <Heading tag="Try a change">Customize a Box Combo</Heading>
        <p>Start with the base meal. Each extra adds one standalone serving.</p>
        {options.map(([label, active, cal, toggle]) => (
          <button
            key={label}
            role="switch"
            aria-checked={active}
            onClick={toggle}
          >
            <span>{label}</span>
            <small>+{cal} kcal</small>
            <i>{active && <Check size={13} />}</i>
          </button>
        ))}
        <label>
          Regular drink · 22 fl oz
          <select
            value={drink}
            onChange={(e) => setDrink(Number(e.target.value))}
          >
            {drinkTypes.map((id, i) => (
              <option key={id} value={i}>
                {id
                  ? menuItem(id).name.split(" - ")[0] +
                    " (+" +
                    menuItem(id).calories +
                    " kcal)"
                  : "No drink"}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="custom-receipt">
        <button
          className="restart"
          onClick={() => {
            setSwap(false);
            setDrink(0);
            setExtras([]);
          }}
        >
          <RotateCcw size={14} /> Reset
        </button>
        <Image
          unoptimized
          alt=""
          width={250}
          height={150}
          src="/food/box.webp"
        />
        <p>Base order · {n(box.calories)} kcal</p>
        <div className="price-total" aria-live="polite">
          <strong key={result.calories}>{n(result.calories)}</strong> kcal{" "}
          <span>+{n(delta)}</span>
        </div>
        <p>
          {result.protein} g protein · {n(result.sodium)} mg sodium
        </p>
        <OrderLink cart={cart}>
          Load customized meal <ArrowRight size={17} />
        </OrderLink>
        <small>
          The swap uses standalone portions of slaw and toast. Actual combo
          portions can vary.
        </small>
      </div>
    </section>
  );
}

const limits = [500, 700, 1000, 1500];
export function Budget() {
  const [ceiling, setCeiling] = useState(1);
  const [sort, setSort] = useState(0);
  const list = meals
    .filter((m) => m.calories < limits[ceiling])
    .sort((a, b) => (sort ? b.protein - a.protein : a.calories - b.calories));
  return (
    <section id="budget" className="wrap hub-section">
      <Heading tag="Calorie budget">Find an order under your limit</Heading>
      <p>
        Choose a ceiling for these sample orders. Add a side or drink in the
        calculator to check the final total.
      </p>
      <div className="finder surface tool-pad">
        <div className="finder-controls">
          <Segments
            label="Calorie limit"
            options={limits.map((l) => "Under " + n(l))}
            value={ceiling}
            onChange={setCeiling}
          />
          <label>
            Sort by{" "}
            <select
              value={sort}
              onChange={(e) => setSort(Number(e.target.value))}
            >
              <option value={0}>Lowest calories</option>
              <option value={1}>Most protein</option>
            </select>
          </label>
        </div>
        <p className="result-count" aria-live="polite">
          {list.length} orders under {n(limits[ceiling])} kcal
        </p>
        <div className="finder-list">
          {list.map((m) => (
            <OrderLink key={m.name} cart={m.cart} className="finder-row">
              <span>
                {m.name}
                {m.cart[toastBox.id] ? " (est.)" : ""}
                <small>
                  {m.protein} g protein · {n(m.sodium)} mg sodium
                </small>
              </span>
              <b>{n(m.calories)} kcal</b>
              <ArrowUpRight size={16} />
            </OrderLink>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Protein() {
  const [mode, setMode] = useState(0);
  const samples = meals.filter((m) =>
    [
      "Three fingers",
      "Four fingers & slaw",
      "Three fingers & sauce",
      "Box Combo",
      "Caniac Combo",
      "Chicken sandwich",
    ].includes(m.name),
  );
  const value = (i: (typeof samples)[number]) =>
    mode ? i.protein : (i.protein * 100) / i.calories;
  samples.sort((a, b) => value(b) - value(a));
  return (
    <section id="protein" className="wrap hub-section chart-pair">
      <div>
        <Heading tag="Protein per serving">
          High-protein orders at Cane’s
        </Heading>
        <p>
          For protein per 100 calories, divide grams of protein by calories and
          multiply by 100. Switch to total grams to compare whole orders.
        </p>
        <div className="callout">
          <b>{samples[0].name}</b>
          <span>
            {mode
              ? "Most total protein in this selection"
              : "Most protein per 100 kcal in this selection"}
          </span>
        </div>
        <Link href="/high-protein-orders" className="more-link">
          See serving sizes and sodium <ArrowRight size={16} />
        </Link>
      </div>
      <div className="surface tool-pad">
        <Segments
          label="Protein measure"
          options={["Per 100 kcal", "Total protein"]}
          value={mode}
          onChange={setMode}
        />
        {samples.map((m) => (
          <OrderLink className="measure-row" cart={m.cart} key={m.name}>
            <span>
              {m.name} <small>{n(m.calories)} kcal</small>
            </span>
            <strong>{n(value(m))} g</strong>
            <div className="rail">
              <div
                style={{ width: (100 * value(m)) / value(samples[0]) + "%" }}
              />
            </div>
          </OrderLink>
        ))}
      </div>
    </section>
  );
}

const colors = [
  "#c73221",
  "#ed9f27",
  "#33866d",
  "#49669a",
  "#926096",
  "#866343",
  "#73716c",
];

export function LiveBreakdown() {
  const cart = readCart(useSearchParams());
  return <Breakdown cart={cart} />;
}
export function Breakdown({ cart = {} }: { cart?: Cart }) {
  const [index, setIndex] = useState(0);
  const isExample = selected(cart).length === 0;
  const order = isExample ? example : cart;
  const items = selected(order);
  const totals = calculateTotals(order);
  const key = index ? "sodium" : "calories";
  const unit = index ? "mg" : "kcal";
  const amount = totals[key];
  const groups = items
    .map((i) => ({
      id: i.id,
      label: (order[i.id] > 1 ? order[i.id] + " × " : "") + i.name,
      contribution: toNumber(i[key]) * order[i.id],
    }))
    .sort((a, b) => b.contribution - a.contribution);
  const slices =
    groups.length > colors.length
      ? [
          ...groups.slice(0, 6),
          {
            id: "other",
            label: "Other items",
            contribution: groups
              .slice(6)
              .reduce((t, i) => t + i.contribution, 0),
          },
        ]
      : groups;
  const parts = slices.map((item, i) => {
    const start = slices
      .slice(0, i)
      .reduce((sum, el) => sum + el.contribution, 0);
    return {
      ...item,
      share: amount ? (100 * item.contribution) / amount : 0,
      arc:
        colors[i] +
        " " +
        (100 * start) / (amount || 1) +
        "% " +
        (100 * (start + item.contribution)) / (amount || 1) +
        "%",
    };
  });
  const names = Array.from(
    new Set(items.flatMap((i) => allergenLabels(i).map(([name]) => name))),
  );
  return (
    <section id="breakdown" className="wrap hub-section">
      <Heading tag={isExample ? "Sample order" : "Your live order"}>
        Where do your calories come from?
      </Heading>
      <p>
        {isExample
          ? "Try three fingers, one toast and a sauce cup. Your meal replaces this example as soon as you select items."
          : "Each slice reflects a line in your meal. Published combos stay together because individual side portions can differ."}
      </p>
      <div className="break-grid">
        <div className="surface tool-pad">
          <Segments
            label="Meal breakdown"
            options={["Calories", "Sodium"]}
            value={index}
            onChange={setIndex}
          />
          <div className="break-layout">
            <div
              key={index}
              className="wheel"
              style={{
                background: amount
                  ? "conic-gradient(" + parts.map((p) => p.arc).join(",") + ")"
                  : "#eee9e1",
              }}
            >
              <div>
                <b>{n(amount)}</b>
                <span>{unit}</span>
              </div>
            </div>
            <div>
              {parts.map((p, i) => (
                <div className="legend-entry" key={p.id}>
                  <i style={{ background: colors[i] }} />
                  <span>
                    {p.label}
                    <small>
                      {n(p.contribution)} {unit}
                    </small>
                  </span>
                  <b>{amount ? n(p.share) + "%" : "—"}</b>
                </div>
              ))}
            </div>
          </div>
          <p className="fine">
            Shares are rounded. Zero totals have no percentage split.
          </p>
          {isExample ? (
            <OrderLink cart={example}>
              Try this order <ArrowRight size={16} />
            </OrderLink>
          ) : (
            <a href="#meal" className="tool-link">
              Edit your meal <ArrowRight size={16} />
            </a>
          )}
        </div>
        <div className="sodium-note" id="allergens">
          <h3>Sodium &amp; allergen check</h3>
          <p>
            <strong>{n(totals.sodium)} mg sodium</strong> in{" "}
            {isExample ? "this example" : "your order"}. Select Sodium to see
            how much each item contributes.
          </p>
          <p>
            <b>Allergens flagged in the guide</b>
          </p>
          <div className="flags">
            {names.length ? (
              names.map((name) => <span key={name}>{name}</span>)
            ) : (
              <span>None listed</span>
            )}
          </div>
          <p>
            Shared frying oil may expose fries to egg, milk and wheat. A missing
            code does not guarantee safety. Ask the restaurant about ingredients
            and preparation.
          </p>
          {items.some((i) => i.id.endsWith("-combo-toast")) && (
            <p>The toast swap is estimated. Flags use the original combo.</p>
          )}
          <Link href="/allergen-menu">Allergen table →</Link>{" "}
          <Link href="/gluten-free-menu">Gluten and fryers →</Link>
        </div>
      </div>
    </section>
  );
}

export function Sauce() {
  const [cups, setCups] = useState(1);
  const meal = calculateTotals({ [sauce.id]: cups });
  return (
    <section className="surface tool-pad" id="sauce">
      <Heading tag="Dipping cups">Cane’s Sauce nutrition</Heading>
      <p>
        One dipping cup is {sauce.serving}. Count only extra cups when you start
        with a combo.
      </p>
      <div className="sauce-stage">
        <MealModel variant="sauce" />
        <div>
          <div className="cup-count">
            <button
              disabled={cups === 1}
              aria-label="One fewer sauce cup"
              onClick={() => setCups(cups - 1)}
            >
              <Minus size={16} />
            </button>
            <strong>
              {cups} {cups === 1 ? "cup" : "cups"}
            </strong>
            <button
              disabled={cups === 12}
              aria-label="One more sauce cup"
              onClick={() => setCups(cups + 1)}
            >
              <Plus size={16} />
            </button>
          </div>
          <p aria-live="polite">
            <b key={cups}>{n(meal.calories)}</b> kcal
          </p>
        </div>
      </div>
      <dl className="sauce-values">
        {(["totalFat", "carbs", "sodium", "sugar", "protein"] as const).map(
          (key, i) => (
            <div key={key}>
              <dt>{["Fat", "Carbs", "Sodium", "Sugar", "Protein"][i]}</dt>
              <dd>
                {n(meal[key])} {key === "sodium" ? "mg" : "g"}
              </dd>
            </div>
          ),
        )}
      </dl>
      <p className="fine">
        Listed allergens include egg, soy and fish (anchovies).
      </p>
      <OrderLink cart={{ [sauce.id]: cups }}>
        Start with {cups} sauce {cups === 1 ? "cup" : "cups"}{" "}
        <ArrowRight size={16} />
      </OrderLink>
      <Link className="more-link" href="/raising-canes-sauce-nutrition">
        Half portions and extra sauce →
      </Link>
    </section>
  );
}

const drinks = [
  "unsweet-tea",
  "sweet-tea",
  "lemonade",
  "half-sweet-half-lemonade",
  "half-unsweet-half-lemonade",
];
export function Drinks() {
  const [size, setSize] = useState(1);
  const [measure, setMeasure] = useState(0);
  const [choice, setChoice] = useState(1);
  const rows = drinks.map((id) =>
    menuItem(id + "-" + ["kids", "regular", "large"][size]),
  );
  const label = [
    "Unsweet tea",
    "Sweet tea",
    "Lemonade",
    "Sweet tea + lemonade",
    "Unsweet tea + lemonade",
  ];
  const val = (i: NutritionItem) => (measure ? toNumber(i.sugar) : i.calories);
  const max = Math.max(...rows.map(val));
  const drink = rows[choice];
  return (
    <section id="drinks" className="surface tool-pad">
      <Heading tag="Tea & lemonade">Drink calories and sugar</Heading>
      <p>
        Choose a size and drink to see how it changes a Box Combo. Volumes
        exclude ice.
      </p>
      <Segments
        label="Drink volume"
        options={["12 oz", "22 oz", "32 oz"]}
        value={size}
        onChange={setSize}
      />
      <Segments
        label="Drink nutrient"
        options={["Calories", "Sugar"]}
        value={measure}
        onChange={setMeasure}
      />
      {rows.map((item, i) => (
        <button
          className="drink-row"
          key={drinks[i]}
          aria-pressed={i === choice}
          onClick={() => setChoice(i)}
        >
          <span className="glass">
            <i
              style={{
                height: (size + 1) * 27 + "%",
                background: [
                  "#ae5f2a",
                  "#89431c",
                  "#ffce43",
                  "#e09233",
                  "#f4ab3d",
                ][i],
              }}
            />
          </span>
          <span>
            {label[i]}
            <span className="rail">
              <span style={{ width: (100 * val(item)) / max + "%" }} />
            </span>
          </span>
          <b>
            {n(val(item))} {measure ? "g" : "kcal"}
          </b>
        </button>
      ))}
      <p className="fine" aria-live="polite">
        Box + {drink.serving} {label[choice].toLowerCase()} ·{" "}
        <b>{n(box.calories + drink.calories)} kcal</b> and{" "}
        {toNumber(box.sugar) + toNumber(drink.sugar)} g sugar in total.
      </p>
      <OrderLink cart={{ [box.id]: 1, [drink.id]: 1 }}>
        Load Box Combo with drink <ArrowRight size={16} />
      </OrderLink>
      <Link className="more-link" href="/raising-canes-drink-calories">
        Compare all drink sizes →
      </Link>
    </section>
  );
}
