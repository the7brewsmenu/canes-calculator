"use client";

import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import {
  nutritionItems,
  formatValue,
  categoryOrder,
  allergenLabels,
} from "@/data/menu";
import Link from "next/link";

export function NutritionTable() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const shown = nutritionItems.filter(
    (i) =>
      (category === "All" || category === i.category) &&
      (i.name + " " + i.serving)
        .toLowerCase()
        .replaceAll("'", "")
        .includes(q.trim().toLowerCase().replace(/['’]/g, "")),
  );
  return (
    <>
      <div className="tools">
        <label>
          <Search size={18} />
          <input
            aria-label="Search nutrition table"
            placeholder="Find a food or drink"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <select
          aria-label="Table category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categoryOrder.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div
        className="reference"
        tabIndex={0}
        role="region"
        aria-label="Scrollable nutrition table"
      >
        <table>
          <caption className="sr-only">
            Nutrition per listed serving. Select an item to start a new meal.
          </caption>
          <thead>
            <tr>
              {[
                "Item",
                "Serving",
                "kcal",
                "Protein (g)",
                "Carbs (g)",
                "Fat (g)",
                "Sodium (mg)",
                "Sugar (g)",
                "Fiber (g)",
                "Sat. fat (g)",
                "Trans fat (g)",
                "Cholesterol (mg)",
                "Allergens",
              ].map((label) => (
                <th scope="col" key={label}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((i) => (
              <tr key={i.id}>
                <th scope="row">
                  <Link prefetch={false} href={"/?" + i.id + "=1#calculator"}>
                    {i.name} <ArrowUpRight size={13} />
                  </Link>
                </th>
                <td>{i.serving}</td>
                <td>{i.calories}</td>
                {[
                  i.protein,
                  i.carbs,
                  i.totalFat,
                  i.sodium,
                  i.sugar,
                  i.dietaryFiber,
                  i.saturatedFat,
                  i.transFat,
                  i.cholesterol,
                ].map((v, index) => (
                  <td key={index}>{formatValue(v)}</td>
                ))}
                <td>
                  {i.allergen.includes("*") ? "Shared oil · " : ""}
                  {allergenLabels(i)
                    .map(([label]) => label)
                    .join(", ") || "None listed"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="fine" role="status">
        {shown.length} results. Select an item to start a new meal with one
        serving. Scroll across for all nutrients and allergens.
      </p>
    </>
  );
}
