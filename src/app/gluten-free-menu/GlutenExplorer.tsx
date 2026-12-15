"use client";
import { useState } from "react";
import Image from "next/image";
import { Copy, Plus, Check, Utensils } from "lucide-react";
import { artwork } from "@/data/meal";
import {
  nutritionItems,
  allergenLabels,
  type NutritionItem,
} from "@/data/menu";

const labels = [
  "Named gluten-free",
  "Shared oil",
  "Wheat listed",
  "Unconfirmed",
];
function status(item: NutritionItem) {
  if (item.allergen.includes("*")) return 1;
  if (item.allergen.includes("W")) return 2;
  if (
    item.category === "Drinks" ||
    ["canes-sauce", "coleslaw"].includes(item.id)
  )
    return 0;
  return 3;
}
const quick = [
  "canes-sauce",
  "coleslaw",
  "lemonade-regular",
  "crinkle-cut-fries",
  "chicken-finger",
  "texas-toast",
  "box-combo",
  "honey-mustard",
];
const categories = [...new Set(nutritionItems.map((i) => i.category))];
const notes = [
  "Covered by the restaurant’s gluten-free statement. Ask how this serving is handled around foods containing gluten.",
  "The guide flags possible wheat, egg and milk exposure through shared frying oil.",
  "The published entry carries a wheat code. A change to one component does not establish a gluten-free meal.",
  "The guide makes no gluten-free claim for this item. Check the current packaging and preparation.",
];
export function GlutenExplorer() {
  const [filter, setFilter] = useState(-1);
  const [id, setId] = useState("canes-sauce");
  const [list, setList] = useState<NutritionItem[]>([]);
  const [message, setMessage] = useState("");
  const available = nutritionItems.filter(
    (i) => filter === -1 || status(i) === filter,
  );
  const item = available.find((i) => i.id === id) ?? available[0];
  const group = status(item);
  const selected = list.includes(item);
  const flags = allergenLabels(item)
    .map(([name]) => name)
    .join(", ");
  const script = [
    "I need to avoid gluten, including cross-contact.",
    list.length
      ? "Could you check the ingredients for " +
        list.map((i) => i.name).join(", ") +
        "?"
      : "Could you check the current ingredient labels for my order?",
    list.some((i) => status(i) === 2)
      ? "The chart lists wheat. Which parts contain it?"
      : "",
    list.some(
      (i) =>
        status(i) === 1 ||
        i.category === "Combination Meals" ||
        i.id === "chicken-finger",
    )
      ? "Does the fryer share oil with breaded foods?"
      : "",
    list.some((i) => i.category === "Drinks")
      ? "How are the drink dispensers and ice scoops handled?"
      : "",
    "Can you use clean utensils and a separate preparation surface?",
  ]
    .filter(Boolean)
    .join(" ");
  function toggle(food: NutritionItem) {
    setMessage("");
    setList(
      list.includes(food) ? list.filter((i) => i !== food) : [...list, food],
    );
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(script);
      setMessage("Questions copied");
    } catch {
      setMessage("Select the question text above to copy it manually.");
    }
  }
  return (
    <section id="check">
      <p className="eyebrow">
        <span className="checks" />
        Menu explorer
      </p>
      <h2>Check a menu item</h2>
      <p className="gf-intro">
        Choose a quick pick or use the full menu. Add foods to your question
        list to get a prompt for the counter.
      </p>
      <div className="gf-picks">
        {quick.map((key) => {
          const food = nutritionItems.find((i) => i.id === key)!;
          return (
            <button
              key={key}
              aria-pressed={food === item}
              onClick={() => {
                setFilter(-1);
                setId(key);
              }}
            >
              {key === "honey-mustard" ? (
                <Utensils size={29} />
              ) : (
                <Image
                  unoptimized
                  alt=""
                  src={artwork(food)}
                  width={90}
                  height={65}
                />
              )}
              <span>
                {food.name}
                <small data-g={status(food)}>{labels[status(food)]}</small>
              </span>
            </button>
          );
        })}
      </div>
      <div className="gf-grid">
        <div className="surface gf-tool">
          <div className="gf-fields">
            <label>
              Guide status
              <select
                value={filter}
                onChange={(e) => {
                  setFilter(Number(e.target.value));
                  setId("");
                }}
              >
                <option value={-1}>
                  All entries ({nutritionItems.length})
                </option>
                {labels.map((l, i) => (
                  <option key={l} value={i}>
                    {l} ({nutritionItems.filter((f) => status(f) === i).length})
                  </option>
                ))}
              </select>
            </label>
            <label>
              Menu item
              <select value={item.id} onChange={(e) => setId(e.target.value)}>
                {categories.map((c) => {
                  const rows = available.filter((i) => i.category === c);
                  return rows.length ? (
                    <optgroup key={c} label={c}>
                      {rows.map((i) => (
                        <option key={i.id} value={i.id}>
                          {i.name}
                        </option>
                      ))}
                    </optgroup>
                  ) : null;
                })}
              </select>
            </label>
          </div>
          <div aria-live="polite" className="gf-result" key={item.id}>
            <small data-g={group}>{labels[group]}</small>
            <h3>{item.name}</h3>
            <p>{notes[group]}</p>
            <dl>
              <div>
                <dt>Serving</dt>
                <dd>{item.serving}</dd>
              </div>
              <div>
                <dt>{group === 1 ? "Shared oil flags" : "Listed allergens"}</dt>
                <dd>{flags || "None listed"}</dd>
              </div>
            </dl>
          </div>
          <button
            className="gf-add"
            aria-pressed={selected}
            onClick={() => toggle(item)}
          >
            {selected ? <Check size={18} /> : <Plus size={18} />}
            {selected ? "Remove from questions" : "Add to questions"}
          </button>
        </div>
        <aside className="gf-note" id="questions">
          <p className="eyebrow">
            <span className="checks" />
            At the counter
          </p>
          <h3>What to ask staff</h3>
          {list.length > 0 && (
            <ul>
              {list.map((food) => (
                <li key={food.id}>
                  <button
                    onClick={() => toggle(food)}
                    aria-label={"Delete " + food.name}
                  >
                    {food.name} ×
                  </button>
                  <span>{labels[status(food)]}</span>
                </li>
              ))}
            </ul>
          )}
          <blockquote aria-live="polite">{script}</blockquote>
          <button className="gf-copy" onClick={copy}>
            <Copy size={16} />
            Copy questions
          </button>
          <div role="status">{message}</div>
          <p>
            Adding a food here creates questions only. The list cannot confirm
            that an order is safe.
          </p>
        </aside>
      </div>
    </section>
  );
}
