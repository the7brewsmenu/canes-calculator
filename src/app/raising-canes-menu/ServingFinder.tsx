import { useState } from "react";
import Link from "next/link";
import { nutritionItems, type NutritionItem } from "@/data/menu";

function category(item: NutritionItem) {
  if (item.category !== "Drinks") return item.category;
  if (item.id.endsWith("-kids")) return "Drinks · 12 fl oz";
  if (item.id.endsWith("-regular")) return "Drinks · 22 fl oz";
  if (item.id.endsWith("-large")) return "Drinks · 32 fl oz";
  return "Jugs, juice and milk";
}
const groups = Array.from(new Set(nutritionItems.map(category)));
const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
export function ServingFinder() {
  const [query, setQuery] = useState("");
  const terms = normalize(query).split(" ");
  const hits = nutritionItems.filter((item) =>
    terms.every((word) =>
      normalize(item.name + " " + item.serving + " " + category(item)).includes(
        word,
      ),
    ),
  );
  return (
    <section id="servings">
      <p className="eyebrow">
        <span className="checks" />
        Nutrition guide · August 2026
      </p>
      <h2>Calories by drink size, flavor and serving</h2>
      <p>
        Search all {nutritionItems.length} nutrition entries, including
        condiments and regional meals. Select a serving to open the calculator.
        Some entries are regional or limited releases. Check availability and
        size-specific prices with your{" "}
        <a href="https://order.raisingcanes.com/">local restaurant</a>.
      </p>
      <div className="pm-finder surface">
        <label>
          Find a serving
          <input
            type="search"
            placeholder="Try Sprite 22, honey mustard or Posty"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <p role="status">
          {hits.length} {hits.length === 1 ? "match" : "matches"}
          {!hits.length && " · Try a shorter name or a different size."}
        </p>
        {groups.map((group) => {
          const options = hits.filter((item) => category(item) === group);
          if (!options.length) return null;
          return (
            <details key={group + Boolean(query)} open={!!query}>
              <summary>
                {group} ({options.length})
              </summary>
              {options.map((item) => (
                <Link
                  prefetch={false}
                  key={item.id}
                  href={"/?" + item.id + "=1#calculator"}
                >
                  <span>
                    {item.name}
                    <small>{item.serving}</small>
                  </span>
                  <b>{item.calories.toLocaleString("en-US")} kcal ↗</b>
                </Link>
              ))}
            </details>
          );
        })}
      </div>
    </section>
  );
}
