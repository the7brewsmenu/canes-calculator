"use client";
import { ServingFinder } from "./ServingFinder";
import { BuyingGuide } from "./BuyingGuide";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MapPin, Minus, Plus, ReceiptText, RotateCcw } from "lucide-react";
import { artwork, formatNumber } from "@/data/meal";
import { menuItem } from "@/data/menu";
import {
  catalog,
  stores,
  combos,
  extras,
  drinks,
  packs,
  otherOrders,
  references,
  type Entry,
} from "./prices";
function money(cents: number) {
  return "$" + (cents / 100).toFixed(2);
}
export default function PriceMenu() {
  const [store, setStore] = useState(0);
  const [qty, setQty] = useState<Record<string, number>>({});
  const [edits, setEdits] = useState<Record<string, string>>({});
  const [people, setPeople] = useState(1);
  const key = (i: Entry) => store + "-" + i.id;
  function price(i: Entry) {
    const custom = edits[key(i)];
    if (custom === undefined) return i.prices[store];
    return /^\d{1,5}(\.\d{1,2})?$/.test(custom)
      ? Math.round(Number(custom) * 100)
      : null;
  }
  const order = catalog.filter((i) => qty[i.id]);
  const unknown = order.filter((i) => price(i) === null);
  const total = order.reduce((n, i) => n + (price(i) ?? 0) * qty[i.id], 0);
  const units = order.reduce((n, i) => n + qty[i.id], 0);
  function adjust(i: Entry, delta: number) {
    setQty((prev) => ({ ...prev, [i.id]: (prev[i.id] || 0) + delta }));
  }
  function controls(i: Entry) {
    const q = qty[i.id] || 0;
    return (
      <div className="pm-qty">
        {q > 0 && (
          <>
            <button
              aria-label={"Remove one " + i.name}
              onClick={() => adjust(i, -1)}
            >
              <Minus size={15} />
            </button>
            <b>{q}</b>
          </>
        )}
        <button
          disabled={q >= 99}
          aria-label={"Add " + i.name}
          onClick={() => adjust(i, 1)}
        >
          <Plus size={16} />
          {!q && "Add"}
        </button>
      </div>
    );
  }
  function amount(i: Entry) {
    const p = price(i);
    return (
      <div className="pm-amount">
        <strong>
          {p === null
            ? edits[key(i)] === undefined
              ? "No sample"
              : "Enter price"
            : (drinks.includes(i) &&
              !i.id.endsWith("-jug") &&
              edits[key(i)] === undefined
                ? "From "
                : "") + money(p)}
          {edits[key(i)] !== undefined && p !== null && (
            <small>Your price</small>
          )}
        </strong>
        {controls(i)}
      </div>
    );
  }
  function rows(items: Entry[]) {
    return (
      <div className="surface pm-rows">
        {items.map((i) => {
          const p = price(i);
          return (
            <div
              key={i.id}
              className="pm-row"
              id={i.id === "canes-sauce" ? "sauce" : undefined}
            >
              <div>
                {extras.includes(i) ||
                i.id.endsWith("-jug") ||
                i.id === "ketchup" ? (
                  <Link prefetch={false} href={"/?" + i.id + "=1#calculator"}>
                    {i.name} ↗
                  </Link>
                ) : (
                  <b>{i.name}</b>
                )}
                <small>
                  {i.detail}
                  {i.count && p !== null
                    ? " · " + money(p / i.count) + " per finger"
                    : ""}
                </small>
                {i.prices[store] === null && (
                  <small className="pm-reference">
                    {references[i.id] ? (
                      <>
                        Other stores · {references[i.id]}{" "}
                        <a href="#sources">Oct 26 sample</a>
                      </>
                    ) : (
                      <>
                        Houston &amp; Dallas · from {money(i.prices[0]!)}{" "}
                        <a href="#city-prices">Nov 6 sample</a>
                      </>
                    )}
                  </small>
                )}
              </div>
              {amount(i)}
            </div>
          );
        })}
      </div>
    );
  }
  const difference = price(combos[0])! - price(combos[1])!;
  return (
    <>
      <section className="pm-location surface" id="stores">
        <div>
          <h2>
            <MapPin size={20} /> Choose a sample store
          </h2>
          <p>{stores[store][1]} · Uber Eats · Nov 6, 2026</p>
        </div>
        <div role="group" aria-label="Sample store">
          {stores.map(([city], index) => (
            <button
              key={city}
              aria-pressed={index === store}
              onClick={() => setStore(index)}
            >
              {city}
            </button>
          ))}
        </div>
      </section>
      <nav className="jump-links" aria-label="Menu categories">
        {[
          ["combos", "Combos"],
          ["extras", "Sides & sauce"],
          ["drinks", "Drinks"],
          ["tailgates", "Tailgates"],
          ["more-orders", "Bulk orders & ketchup"],
          ["servings", "All drink sizes & nutrition"],
          ["city-prices", "Compare stores"],
          ["budget-orders", "Meal budgets"],
          ["combo-value", "Combo value"],
          ["protein-value", "Protein per dollar"],
          ["box-extras", "Box extras"],
          ["party-budget", "Group orders"],
          ["gallon-prices", "Cost per glass"],
        ].map(([id, name]) => (
          <a key={id} href={"#" + id}>
            {name}
          </a>
        ))}
        <a href="#estimate">My estimate ({units}) ↓</a>
      </nav>
      <div className="pm-layout">
        <div>
          <section id="combos">
            <p className="eyebrow">
              <span className="checks" />
              {stores[store][0]} · Delivery menu
            </p>
            <h2>Combo prices and calories</h2>
            <p>
              Menu ranges include a drink. Calculator links start with the food
              only, using the separate nutrition guide. Add your drink there to
              track it.
            </p>
            <div className="pm-cards">
              {combos.map((i) => {
                const food = menuItem(i.id);
                return (
                  <article className="surface" key={i.id}>
                    <div className="pm-art">
                      <Image
                        unoptimized
                        width={230}
                        height={144}
                        src={artwork(food)}
                        alt=""
                      />
                    </div>
                    <h3>{i.name}</h3>
                    <p>{i.detail}</p>
                    <small>Menu range · {i.range} kcal</small>
                    {amount(i)}
                    <Link prefetch={false} href={"/?" + i.id + "=1#calculator"}>
                      Build from {formatNumber(food.calories)} kcal →
                    </Link>
                  </article>
                );
              })}
              <article className="pm-delta">
                <p className="eyebrow">
                  <span className="checks" />
                  Compare orders
                </p>
                <h3>3 Finger or Box?</h3>
                {price(combos[0]) !== null && price(combos[1]) !== null && (
                  <strong>
                    {difference === 0
                      ? "Same price"
                      : money(Math.abs(difference)) +
                        (difference > 0 ? " more" : " less")}
                  </strong>
                )}
                <p>
                  The Box adds one chicken finger and coleslaw. Both include
                  fries, toast, a sauce and the same drink size.
                </p>
                <Link prefetch={false} href="/combo-comparison">
                  Compare protein and sodium →
                </Link>
              </article>
            </div>
          </section>
          <section id="extras">
            <h2>Sides, sauce and individual items</h2>
            <p>
              Count only extras beyond what your combo includes. Where two
              calorie values appear, the first comes from the US menu and the
              second from the nutrition guide used by the calculator. Check{" "}
              <Link prefetch={false} href="/raising-canes-sauce-nutrition">
                sauce portions
              </Link>{" "}
              or explore{" "}
              <Link
                prefetch={false}
                href="/does-raising-canes-have-macaroni-and-cheese"
              >
                side options
              </Link>
              .
            </p>
            {rows(extras)}
          </section>
          <section id="drinks">
            <h2>Drinks and gallon jugs</h2>
            <p>
              Cup prices are starting prices. Calories use the size shown, which
              may differ from the lowest-priced size. Jugs are priced by the
              gallon. Bottled water, mixed sweet and unsweet tea and kids’
              drinks come from the delivery listings. Compare{" "}
              <Link prefetch={false} href="/raising-canes-drink-calories">
                drink calories by size
              </Link>
              .
            </p>
            {rows(drinks)}
          </section>
          <section id="tailgates">
            <h2>Tailgate prices for groups</h2>
            <p>
              Cane’s lists 130 calories per finger and 190 per 1.5 oz sauce. We
              multiply these by the quantities in each pack. Subtract 190
              calories for each untouched cup. Price per finger divides the
              whole pack price, including sauces, by the finger count. Budget
              separately for sides and drinks.
            </p>
            {rows(packs)}
            <p>
              Use the{" "}
              <Link
                prefetch={false}
                href="/calories-in-raising-canes-chicken-fingers"
              >
                chicken finger guide
              </Link>{" "}
              to calculate one person’s portion.
            </p>
          </section>
          <section id="more-orders">
            <h2>Large orders and ketchup</h2>
            <p>
              These additional listings come from an October ordering sample.
              Confirm availability, sauce portions and prices with your
              restaurant. Add an item and enter your local price in{" "}
              <a href="#estimate">My estimate</a>, including zero for a
              complimentary packet.
            </p>
            {rows(otherOrders)}
          </section>
          <ServingFinder />
        </div>
        <aside className="pm-bill" id="estimate">
          <div className="pm-bill-head">
            <ReceiptText size={23} />
            <h2>My estimate</h2>
            <button
              aria-label="Reset estimate"
              onClick={() => {
                setQty({});
                setEdits({});
                setPeople(1);
              }}
            >
              <RotateCcw size={18} />
            </button>
          </div>
          <p>
            {stores[store][0]} · {units} {units === 1 ? "item" : "items"}
          </p>
          {!order.length ? (
            <p>
              Add a combo, side, drink or Tailgate to start. You can replace any
              sample price with a local one.
            </p>
          ) : (
            <>
              {order.map((i) => {
                const p = price(i);
                return (
                  <div className="pm-line" key={i.id}>
                    <div>
                      <b>{i.name}</b>
                      {controls(i)}
                    </div>
                    <div>
                      <label>
                        Unit ${" "}
                        <input
                          inputMode="decimal"
                          aria-label={i.name + " unit price"}
                          placeholder="0.00"
                          value={
                            edits[key(i)] ??
                            (p === null ? "" : (p / 100).toFixed(2))
                          }
                          onFocus={(e) => e.target.select()}
                          onChange={(e) =>
                            setEdits({ ...edits, [key(i)]: e.target.value })
                          }
                        />
                      </label>
                      <strong>{p === null ? "—" : money(p * qty[i.id])}</strong>
                    </div>
                    {edits[key(i)] !== undefined && (
                      <button
                        className="pm-undo"
                        onClick={() => {
                          const copy = { ...edits };
                          delete copy[key(i)];
                          setEdits(copy);
                        }}
                      >
                        Undo price edit
                      </button>
                    )}
                  </div>
                );
              })}
              <p>
                Price edits apply to this store only. Switching stores keeps
                quantities.
              </p>
            </>
          )}
          <div className="pm-total" aria-live="polite">
            {unknown.length ? (
              <p>
                Enter a price in dollars and cents for{" "}
                {unknown.map((i) => i.name).join(", ")} to calculate the
                subtotal.
              </p>
            ) : (
              <>
                <div>
                  Subtotal <strong>{money(total)}</strong>
                </div>
                {order.length > 0 && (
                  <div>
                    <label>
                      Split between{" "}
                      <select
                        aria-label="People"
                        value={people}
                        onChange={(e) => setPeople(Number(e.target.value))}
                      >
                        {Array.from({ length: 100 }, (_, i) => (
                          <option key={i}>{i + 1}</option>
                        ))}
                      </select>
                    </label>
                    <b>≈ {money(total / people)} each</b>
                  </div>
                )}
              </>
            )}
          </div>
          <p>Before taxes, fees, tips and upgrades.</p>
          <a href="https://order.raisingcanes.com/">
            Check local ordering prices ↗
          </a>
          <a href="#stores">Change sample store ↑</a>
        </aside>
      </div>
      <BuyingGuide
        store={store}
        load={(basket, size) => {
          setQty(basket);
          setPeople(size);
          setEdits({});
          document.getElementById("estimate")?.scrollIntoView();
        }}
      />
      {units > 0 && (
        <a href="#estimate" className="pm-float">
          My estimate ({units}) ·{" "}
          {unknown.length ? "Price needed" : money(total)} ↓
        </a>
      )}
    </>
  );
}
