"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Flame,
  Minus,
  Plus,
  RotateCcw,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import {
  allergenLabels,
  categoryOrder,
  menuItem,
  toNumber,
  nutritionItems,
  type CategoryFilter,
  type NutritionItem,
} from "@/data/menu";
import {
  artwork,
  calculateTotals,
  featured,
  formatNumber as n,
  readCart,
  selected,
  setCart,
  swappable,
  type Cart,
} from "@/data/meal";
import { NutritionFactsModal } from "./NutritionFactsModal";

const tabs = ["All", "Food", "Combos", "Drinks", "Extras"];
const sortOptions = [
  "Popular",
  "Calories ↑",
  "Protein ↓",
  "Sodium ↑",
  "Name A–Z",
];
const popular = [
  "chicken-finger",
  "crinkle-cut-fries",
  "canes-sauce",
  "texas-toast",
  "coleslaw",
  "chicken-sandwich",
  ...featured.map((i) => i.id),
  "sandwich-combo",
  "sweet-tea-regular",
  "lemonade-regular",
];
const ordered = [...nutritionItems].sort(
  (a, b) =>
    (popular.includes(a.id) ? popular.indexOf(a.id) : 999) -
    (popular.includes(b.id) ? popular.indexOf(b.id) : 999),
);

function matches(item: NutritionItem, query: string) {
  if (query === "gluten" || query === "gluten free" || query === "gluten-free")
    return false;
  return (
    item.name.toLowerCase().replace(/[’']/g, "").includes(query) ||
    item.serving.toLowerCase().includes(query) ||
    item.allergen.toLowerCase() === query ||
    allergenLabels(item).some(
      ([label, code, aliases]) =>
        code.toLowerCase() === query ||
        (label + " " + aliases).toLowerCase().includes(query),
    )
  );
}
function change(id: string, delta: number) {
  setCart((current) => ({
    ...current,
    [id]: Math.max(0, Math.min(12, (current[id] ?? 0) + delta)),
  }));
}

function Difference({
  base,
  cart,
  onRestore,
  onClose,
}: {
  base: Cart;
  cart: Cart;
  onRestore: () => void;
  onClose: () => void;
}) {
  const a = calculateTotals(base),
    b = calculateTotals(cart);
  return (
    <div className="difference">
      <div className="row-title">
        <b>Order comparison</b>
        <button onClick={onClose} aria-label="Close comparison">
          <X size={18} />
        </button>
      </div>
      <p>
        Original ·{" "}
        {selected(base)
          .map((i) => base[i.id] + " × " + i.name)
          .join(", ")}
      </p>
      <table>
        <thead>
          <tr>
            <th>Measure</th>
            <th>Original</th>
            <th>Now</th>
            <th>Change</th>
          </tr>
        </thead>
        <tbody>
          {(
            [
              "calories",
              "protein",
              "carbs",
              "totalFat",
              "sodium",
              "sugar",
            ] as const
          ).map((key, i) => {
            const d = b[key] - a[key];
            return (
              <tr key={key}>
                <th>
                  {
                    [
                      "kcal",
                      "Protein g",
                      "Carbs g",
                      "Fat g",
                      "Sodium mg",
                      "Sugar g",
                    ][i]
                  }
                </th>
                <td>{n(a[key])}</td>
                <td>{n(b[key])}</td>
                <td>
                  {d > 0 ? "+" : ""}
                  {n(d)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <button className="under" onClick={onRestore}>
        Restore original meal
      </button>
    </div>
  );
}

export function NutritionCalculator() {
  const params = useSearchParams();
  const cart = useMemo(() => readCart(params), [params]);
  return <MealBuilder cart={cart} />;
}

// Keep the initial markup the same while Next resolves the URL-backed order.
export function MealBuilder({ cart }: { cart: Cart }) {
  const items = selected(cart);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const totals = calculateTotals(cart);
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(0);
  const [limit, setLimit] = useState(8);
  const [detail, setDetail] = useState<NutritionItem | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [base, setBase] = useState<Cart | null>(null);
  const [share, setShare] = useState("");
  const [mobileSummary, setMobileSummary] = useState(true);
  const summaryRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!summaryRef.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setMobileSummary(!entry.isIntersecting),
    );
    observer.observe(summaryRef.current);
    return () => observer.disconnect();
  }, []);
  const search = useRef<HTMLInputElement>(null);
  const normalized = query.trim().toLowerCase().replace(/[’']/g, "");
  const results = ordered.filter(
    (i) =>
      (category === "All" || category === i.category) && matches(i, normalized),
  );
  if (sort)
    results.sort((a, b) =>
      sort === 1
        ? a.calories - b.calories
        : sort === 2
          ? toNumber(b.protein) - toNumber(a.protein)
          : sort === 3
            ? toNumber(a.sodium) - toNumber(b.sodium)
            : a.name.localeCompare(b.name),
    );
  const macroCalories =
    totals.protein * 4 + totals.carbs * 4 + totals.totalFat * 9;
  const protein = macroCalories ? (totals.protein * 400) / macroCalories : 0;
  const carbs = macroCalories ? (totals.carbs * 400) / macroCalories : 0;
  const hasSwap = items.some(
    (i) => i.id.endsWith("-toast") && i.category === "Combination Meals",
  );
  const combos = items.filter(
    (i) =>
      featured.includes(i) ||
      i.id === "sandwich-combo" ||
      i.id === "kids-combo" ||
      i.id.endsWith("combo-toast"),
  );
  const drinks = items.filter((i) => i.category === "Drinks");
  const servings = (rows: NutritionItem[]) =>
    rows.reduce((total, item) => total + cart[item.id], 0);
  const comboCount = servings(combos);
  const drinkCount = servings(drinks);
  const needsDrink = comboCount > drinkCount;
  // Match the standard cup size first when more than one meal is selected.
  const sizes = ["regular", "large", "kids"] as const;
  const drinkSize =
    sizes.find(
      (size) =>
        servings(
          combos.filter(
            (i) =>
              (i.id.startsWith("caniac")
                ? "large"
                : i.id === "kids-combo"
                  ? "kids"
                  : "regular") === size,
          ),
        ) > servings(drinks.filter((i) => i.id.endsWith("-" + size))),
    ) ?? "regular";
  const drinkOptions = ["sweet-tea", "unsweet-tea", "lemonade"].map((id) =>
    menuItem(id + "-" + drinkSize),
  );

  function details(item: NutritionItem) {
    setDetail(item);
    setQuantity(cart[item.id] || 1);
  }
  function filter(next: CategoryFilter) {
    setCategory(next);
    setLimit(8);
    setQuery("");
  }
  function swap(id: string) {
    const target = swappable.includes(id)
      ? id + "-toast"
      : id.replace(/-toast$/, "");
    setCart((current) => ({
      ...current,
      [id]: 0,
      [target]: (current[target] || 0) + current[id],
    }));
  }
  async function copy() {
    const url = new URL("/", location.origin);
    for (const item of items)
      url.searchParams.set(item.id, String(cart[item.id]));
    url.hash = "calculator";
    try {
      await navigator.clipboard.writeText(url.href);
      setShare("Copied");
      setTimeout(() => setShare(""), 2200);
    } catch {
      window.prompt("Copy this meal link", url.href);
    }
  }

  return (
    <>
      <div className="workspace">
        <section className="picker surface" aria-label="Meal builder">
          <div className="row-title">
            <h2>Build your meal</h2>
            <span className="hint">Tap an item for details</span>
          </div>
          <div className="quick" aria-label="Quick add combos">
            {featured.map((i) => (
              <button
                type="button"
                key={i.id}
                onClick={() => change(i.id, 1)}
                disabled={cart[i.id] === 12}
                aria-label={"Quick add " + i.name}
              >
                <Image
                  unoptimized
                  alt=""
                  width={76}
                  height={56}
                  src={artwork(i)}
                />
                <span>
                  {i.name}
                  <small>{n(i.calories)} kcal</small>
                </span>
                <Plus size={15} />
              </button>
            ))}
          </div>
          <div className="tools">
            <label>
              <Search size={19} />
              <input
                ref={search}
                aria-label="Search menu items, servings or allergens"
                placeholder="Food or allergen"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLimit(8);
                }}
              />
            </label>
            <label>
              <select
                aria-label="Sort items"
                value={sort}
                onChange={(e) => setSort(Number(e.target.value))}
              >
                {sortOptions.map((v, i) => (
                  <option key={v} value={i}>
                    {v}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} />
            </label>
          </div>
          <div className="tabs" aria-label="Categories">
            {categoryOrder.map((c, i) => (
              <button
                title={c}
                aria-pressed={category === c}
                key={c}
                onClick={() => filter(c)}
              >
                {tabs[i]}
              </button>
            ))}
          </div>
          {normalized && (
            <p className="fine" role="status">
              {normalized.startsWith("gluten") ? (
                <>
                  The chart uses a wheat code. See the{" "}
                  <Link prefetch={false} href="/gluten-free-menu">
                    gluten and shared fryer guide
                  </Link>{" "}
                  for the restaurant’s statement.
                </>
              ) : (
                <>
                  {results.length} matches. Allergen searches show flagged items
                  and possible cross-contact. Check the{" "}
                  <Link prefetch={false} href="/allergen-menu">
                    allergen guide
                  </Link>
                  .
                </>
              )}
            </p>
          )}
          {!results.length && (
            <button className="under" onClick={() => filter("All")}>
              Reset search
            </button>
          )}
          <div className="products">
            {results.slice(0, limit).map((item) => {
              const qty = cart[item.id] || 0;
              return (
                <div key={item.id} className="product" data-active={!!qty}>
                  <button className="inspect" onClick={() => details(item)}>
                    <Image
                      unoptimized
                      src={artwork(item)}
                      width={85}
                      height={62}
                      alt=""
                    />
                    <span>
                      <b>{item.name}</b>
                      <small>
                        {n(item.calories)} kcal <i /> {item.protein}g protein
                      </small>
                      <small>
                        {item.serving}
                        {item.allergen.includes("*") ? " · Shared oil" : ""}
                      </small>
                    </span>
                  </button>
                  <button
                    className="add"
                    disabled={qty === 12}
                    onClick={() => change(item.id, 1)}
                    aria-label={"Add " + item.name}
                  >
                    {qty > 0 && qty}
                    <Plus size={18} />
                  </button>
                </div>
              );
            })}
          </div>
          {limit < results.length && (
            <button className="more" onClick={() => setLimit(limit + 12)}>
              Show more items ({results.length - limit}){" "}
              <ChevronDown size={16} />
            </button>
          )}
          <p className="fine">
            Fries share frying oil with breaded chicken. Check{" "}
            <Link prefetch={false} href="/allergen-menu">
              allergens and cross-contact
            </Link>{" "}
            before ordering.
          </p>
        </section>

        <div className="order-column" data-long={base !== null || count >= 3}>
          <div className="order surface" id="meal">
            <aside className="basket">
              <div className="row-title">
                <h2>
                  <ShoppingBag size={22} /> Your meal <span>{count}</span>
                </h2>
                <button
                  className="clear"
                  onClick={() => setCart({})}
                  disabled={!count}
                >
                  <RotateCcw size={14} /> Clear
                </button>
              </div>
              {count === 0 && (
                <p className="empty">Add an item to start your order.</p>
              )}
              {items.map((i) => {
                const canSwap =
                  swappable.includes(i.id) ||
                  swappable.some((id) => id + "-toast" === i.id);
                const target = swappable.includes(i.id)
                  ? i.id + "-toast"
                  : i.id.replace(/-toast$/, "");
                return (
                  <div key={i.id} className="line-item">
                    <div className="row-title">
                      <button className="edit" onClick={() => details(i)}>
                        {i.name}
                        <small>{n(cart[i.id] * i.calories)} kcal</small>
                      </button>
                      <div className="step">
                        <button
                          aria-label={"Remove " + i.name}
                          onClick={() => change(i.id, -1)}
                        >
                          <Minus size={15} />
                        </button>
                        {cart[i.id]}
                        <button
                          aria-label={"Increase " + i.name}
                          disabled={cart[i.id] === 12}
                          onClick={() => change(i.id, 1)}
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>
                    {canSwap && (
                      <button
                        className="swap"
                        disabled={(cart[target] || 0) + cart[i.id] > 12}
                        onClick={() => swap(i.id)}
                      >
                        <ArrowLeftRight size={14} />
                        {swappable.includes(i.id)
                          ? "Slaw → toast (+60 kcal est. each)"
                          : "Restore slaw"}
                      </button>
                    )}
                  </div>
                );
              })}
              {needsDrink && (
                <div className="drink-options">
                  <b>
                    {comboCount === 1
                      ? "Drink not counted yet"
                      : comboCount +
                        " combos · " +
                        drinkCount +
                        (drinkCount === 1 ? " drink" : " drinks") +
                        " counted"}
                  </b>
                  <p>Quick add one {drinkOptions[0].serving} drink</p>
                  <div>
                    {drinkOptions.map((drink) => (
                      <button
                        key={drink.id}
                        onClick={() => change(drink.id, 1)}
                      >
                        {drink.name.split(" - ")[0]}
                        <small>+{drink.calories} kcal</small>
                      </button>
                    ))}
                  </div>
                  <button
                    className="under"
                    onClick={() => {
                      filter("Drinks");
                      search.current?.focus();
                    }}
                  >
                    See all drinks <ArrowUpRight size={15} />
                  </button>
                </div>
              )}
              {hasSwap && (
                <p className="fine">
                  Estimated with one standalone toast replacing one coleslaw per
                  combo. Actual portions vary.
                </p>
              )}
            </aside>
            <aside className="totals" aria-label="Meal totals">
              <div className="energy" ref={summaryRef} aria-live="polite">
                <div>
                  <span>
                    <Flame size={17} />
                    Total calories
                  </span>
                  <strong key={totals.calories}>
                    {n(totals.calories)} <small>kcal</small>
                  </strong>
                </div>
                <div
                  className="donut"
                  aria-label="Estimated calorie distribution by macro"
                  style={{
                    background: macroCalories
                      ? "conic-gradient(#ff885e " +
                        protein +
                        "%, #ffd16b 0 " +
                        (protein + carbs) +
                        "%, #87d6b5 0)"
                      : "#45453f",
                  }}
                >
                  <span>
                    <Flame size={25} />
                  </span>
                </div>
              </div>
              <div className="macros">
                {(["protein", "carbs", "totalFat"] as const).map((k, i) => (
                  <div key={k}>
                    <span>
                      <i />
                      {["Protein", "Carbs", "Fat"][i]}
                    </span>
                    <b>{n(totals[k])}g</b>
                  </div>
                ))}
              </div>
              <div className="extras">
                <span>
                  Sodium <b>{n(totals.sodium)}mg</b>
                </span>
                <span>
                  Sugar <b>{n(totals.sugar)}g</b>
                </span>
                <span>
                  Fiber <b>{n(totals.dietaryFiber)}g</b>
                </span>
              </div>
            </aside>
            <div className="order-actions">
              {base && (
                <Difference
                  base={base}
                  cart={cart}
                  onClose={() => setBase(null)}
                  onRestore={() => setCart(base)}
                />
              )}
              <div>
                <button onClick={() => setBase(cart)} disabled={!count}>
                  <ArrowLeftRight size={16} />
                  {base ? "Reset baseline" : "Compare"}
                </button>
                <button onClick={copy} disabled={!count}>
                  {share ? <Check size={16} /> : <Copy size={16} />}
                  {share || "Copy link"}
                </button>
              </div>
              {base && (
                <p className="fine">
                  Change the meal to compare. The link shares your current order
                  only.
                </p>
              )}
            </div>
          </div>
          <Link prefetch={false} href="/about-us" className="method">
            How we calculate nutrition <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      {count > 0 && mobileSummary && (
        <a className="mobile-total" href="#meal">
          <ShoppingBag size={18} /> View meal ({count}){" "}
          <b>{n(totals.calories)} kcal</b>
        </a>
      )}
      {detail && (
        <NutritionFactsModal
          item={detail}
          quantity={quantity}
          onQuantityChange={setQuantity}
          onClose={() => setDetail(null)}
          onAdd={() => {
            setCart((current) => ({ ...current, [detail.id]: quantity }));
            setDetail(null);
          }}
        />
      )}
    </>
  );
}
