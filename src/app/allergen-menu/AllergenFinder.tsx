"use client";
import { AllergenGuide } from "./AllergenGuide";
import { useState } from "react";
import {
  Search,
  Plus,
  Check,
  X,
  ClipboardList,
  ChevronDown,
} from "lucide-react";
import {
  nutritionItems,
  allergenLabels,
  allergens,
  fryerWarning,
  type NutritionItem,
} from "@/data/menu";

const groups = [...new Set(nutritionItems.map((item) => item.category))];
const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const entries = nutritionItems.map((item) => {
  const labels = allergenLabels(item);
  const shared = item.allergen.includes("*");
  const text = normalize(
    [
      item.name,
      item.serving,
      ...labels.flatMap(([name, , alias]) => [name, alias]),
      shared ? "shared fryer oil fries" : "",
      item.id === "canes-sauce" ? "canes dipping sauce" : "",
    ].join(" "),
  );
  return { item, labels, shared, text };
});
export function AllergenFinder() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const [code, setCode] = useState("");
  const [chosen, setChosen] = useState<NutritionItem[]>([]);
  const active = !!(query || group || code);
  function reset() {
    setQuery("");
    setGroup("");
    setCode("");
  }
  function toggle(item: NutritionItem) {
    setChosen((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
  }
  const words = normalize(query).split(" ");
  const results = entries.filter(
    ({ item, text, labels }) =>
      (!group || item.category === group) &&
      (!code || labels.some(([, c]) => c === code)) &&
      words.every((word) => text.includes(word)),
  );
  const sources = allergens
    .map(([name, c]) => ({
      name,
      items: chosen.filter(
        (item) =>
          !item.allergen.includes("*") &&
          allergenLabels(item).some(([, key]) => key === c),
      ),
    }))
    .filter((row) => row.items.length);
  const unlisted = chosen.filter((item) => !allergenLabels(item).length);
  return (
    <>
      <section id="finder" tabIndex={-1}>
        <div className="al-title">
          <div>
            <p className="eyebrow">
              <span className="checks" />
              Menu lookup
            </p>
            <h2>Allergens by menu item</h2>
          </div>
          <a href="#review">
            <ClipboardList size={18} /> My list ({chosen.length})
          </a>
        </div>
        <div className="al-layout">
          <div className="surface al-panel">
            <div className="al-controls">
              <div className="al-fields">
                <label>
                  <Search size={19} />
                  <input
                    type="search"
                    aria-label="Search food or allergen"
                    placeholder="Try sauce, dairy or sesame"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </label>
                <select
                  aria-label="Menu category"
                  value={group}
                  onChange={(e) => setGroup(e.target.value)}
                >
                  <option value="">All categories</option>
                  {groups.map((g) => (
                    <option key={g}>{g}</option>
                  ))}
                </select>
              </div>
              <p>
                Show items flagged for the selected allergen, including shared
                oil warnings.
              </p>
              <div
                className="al-chips"
                role="group"
                aria-label="Filter by allergen"
              >
                {[["All", ""], ...allergens].map(([name, c]) => (
                  <button
                    key={name}
                    aria-pressed={code === c}
                    onClick={() => setCode(c === code ? "" : c)}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <div className="al-count">
                <span role="status">
                  {results.length} of {entries.length} entries
                </span>
                {active && <button onClick={reset}>Clear filters</button>}
              </div>
              <p className="al-limit">
                <b>“None listed”</b> means the guide has no code for that item.
                Cross-contact is still possible. Confirm ingredients and
                preparation with staff.
              </p>
            </div>
            {!results.length && (
              <div className="al-empty">
                <strong>No matching entries</strong>
                <p>
                  {code === "N"
                    ? "The guide uses one nuts code. It does not establish whether a food is peanut-free or tree-nut-free."
                    : "Try a broader search or clear the filters. A missing result cannot establish allergy safety."}
                </p>
                <button onClick={reset}>Show all entries</button>
              </div>
            )}
            {groups.map((g) => {
              const rows = results.filter(({ item }) => item.category === g);
              if (!rows.length) return null;
              return (
                <details
                  className="al-group"
                  id={g.toLowerCase().replaceAll(" ", "-")}
                  key={g + String(active)}
                  open={active || g !== "Drinks"}
                >
                  <summary>
                    <ChevronDown size={18} />
                    {g}
                    <small>{rows.length}</small>
                  </summary>
                  <table>
                    <caption className="sr-only">
                      {g} allergen information
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Menu item</th>
                        <th scope="col">Guide flags</th>
                        <th scope="col">List</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map(({ item, labels, shared }) => {
                        const picked = chosen.includes(item);
                        return (
                          <tr key={item.id}>
                            <th scope="row">
                              {item.name}
                              <small>{item.serving}</small>
                            </th>
                            <td>
                              {shared && (
                                <strong className="al-oil">
                                  Shared oil risk
                                </strong>
                              )}
                              <div className="al-tags">
                                {labels.length
                                  ? labels.map(([name, c]) => (
                                      <span key={c} data-match={c === code}>
                                        {name}
                                      </span>
                                    ))
                                  : "None listed"}
                              </div>
                            </td>
                            <td>
                              <button
                                aria-label={
                                  (picked ? "Remove " : "Add ") + item.name
                                }
                                aria-pressed={picked}
                                onClick={() => toggle(item)}
                              >
                                {picked ? (
                                  <Check size={17} />
                                ) : (
                                  <Plus size={17} />
                                )}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </details>
              );
            })}
          </div>
          <aside id="review">
            <div className="al-review">
              <p className="eyebrow">
                <span className="checks" />
                My list
              </p>
              <h3>Review your order</h3>
              {!chosen.length ? (
                <p>
                  Use + beside a food to see which items share an allergen.
                  Include any sauces, sides and drinks you plan to order.
                </p>
              ) : (
                <>
                  <div className="al-picked">
                    {chosen.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => toggle(item)}
                        aria-label={"Delete " + item.name}
                      >
                        {item.name}
                        <X size={15} />
                      </button>
                    ))}
                  </div>
                  <h4>Listed allergens by source</h4>
                  {sources.length ? (
                    <dl>
                      {sources.map(({ name, items }) => (
                        <div key={name}>
                          <dt>{name}</dt>
                          <dd>{items.map((i) => i.name).join(", ")}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p>No direct codes in this selection.</p>
                  )}
                  {chosen.some((i) => i.allergen.includes("*")) && (
                    <p className="al-risk">{fryerWarning}</p>
                  )}
                  {!!unlisted.length && (
                    <p>
                      None listed for {unlisted.map((i) => i.name).join(", ")}.
                      Verify the current ingredients.
                    </p>
                  )}
                  <button className="al-clear" onClick={() => setChosen([])}>
                    Clear my list
                  </button>
                </>
              )}
              <p className="al-caution">
                This list cannot confirm safety. Combo codes describe the
                published meal and may change with substitutions.
              </p>
              <a href="#finder">Back to menu ↑</a>
            </div>
            <div className="al-ask">
              <h3>Ask before ordering</h3>
              <p>
                “I have an allergy to ____. Can you check the ingredient labels
                for my order, including sauces? Which items share oil, utensils
                or prep surfaces?”
              </p>
              <a href="#sources">Check the source ↓</a>
            </div>
          </aside>
        </div>
      </section>
      <AllergenGuide
        show={(value) => {
          setQuery("");
          setGroup("");
          setCode(value);
          document.getElementById("finder")?.focus({ preventScroll: true });
          document.getElementById("finder")?.scrollIntoView();
        }}
      />
    </>
  );
}
