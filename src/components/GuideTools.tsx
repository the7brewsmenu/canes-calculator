"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ArticleKey } from "./Guide";
import { calculateTotals, formatNumber as n, type Cart } from "@/data/meal";

type Choice = [string, Cart];
const portions = (id: string, amounts: number[], unit: string): Choice[] =>
  amounts.map((q) => [q + " " + unit + (q > 1 ? "s" : ""), { [id]: q }]);
const menus: Partial<Record<ArticleKey, [string, Choice[], string, Choice[]]>> =
  {
    "combo-comparison": [
      "Base meal",
      [
        ["3 Finger", { "3-finger-combo": 1 }],
        ["Box", { "box-combo": 1 }],
        ["Caniac", { "caniac-combo": 1 }],
      ],
      "Drink",
      [
        ["No drink", {}],
        ["Sweet tea", { "sweet-tea-regular": 1 }],
        ["Lemonade", { "lemonade-regular": 1 }],
      ],
    ],
    "calories-in-raising-canes-chicken-fingers": [
      "Chicken",
      portions("chicken-finger", [1, 2, 3, 4, 5, 6], "finger"),
      "Dipping sauce",
      [["None", {}], ...portions("canes-sauce", [1, 2, 3], "cup")],
    ],
    "raising-canes-drink-calories": [
      "Drink",
      [
        "sweet-tea",
        "unsweet-tea",
        "lemonade",
        "half-sweet-half-lemonade",
        "half-unsweet-half-lemonade",
        "half-sweet-half-unsweet",
      ].map((id, i) => [
        [
          "Sweet tea",
          "Unsweet tea",
          "Lemonade",
          "Sweet tea + lemonade",
          "Unsweet tea + lemonade",
          "Sweet + unsweet tea",
        ][i],
        { [id]: 1 },
      ]),
      "Cup size",
      [
        ["12 fl oz", {}],
        ["22 fl oz", {}],
        ["32 fl oz", {}],
      ],
    ],
    "raising-canes-sauce-nutrition": [
      "Extra dipping cups",
      portions("canes-sauce", [1, 2, 3, 4], "cup"),
      "Add to",
      [
        ["Sauce only", {}],
        ["3 fingers", { "chicken-finger": 3 }],
        ["Box Combo", { "box-combo": 1 }],
        ["Caniac Combo", { "caniac-combo": 1 }],
      ],
    ],
    "high-protein-orders": [
      "Chicken",
      portions("chicken-finger", [2, 3, 4, 5, 6], "finger"),
      "Extra",
      [
        ["None", {}],
        ["Coleslaw", { coleslaw: 1 }],
        ["Toast", { "texas-toast": 1 }],
        ["Fries", { "crinkle-cut-fries": 1 }],
        ["Sauce", { "canes-sauce": 1 }],
      ],
    ],
    "does-raising-canes-have-macaroni-and-cheese": [
      "Side",
      [
        ["Fries", { "crinkle-cut-fries": 1 }],
        ["Toast", { "texas-toast": 1 }],
        ["Slaw", { coleslaw: 1 }],
      ],
      "Servings",
      [
        ["One", {}],
        ["Two", {}],
        ["Three", {}],
      ],
    ],
  };
const visit = {
  "does-canes-take-apple-pay": [
    [
      "Counter",
      "Ask whether the reader takes contactless payments before placing your order.",
    ],
    [
      "Drive-thru",
      "Ask at the speaker whether the window reader accepts a phone or watch.",
    ],
    [
      "App or web",
      "Check the final payment options for the selected location. Look for an Apple Pay button.",
    ],
  ],
  "is-raising-canes-open-on-sundays": [
    [
      "Sunday noon",
      "Both example locations list dining room and drive-thru service.",
    ],
    [
      "Sunday 10 pm",
      "Plank Road lists drive-thru service only. Lee Drive lists both services.",
    ],
    [
      "Monday 1:30 am",
      "Only Lee Drive’s Sunday schedule extends past 1 am. Check holiday exceptions before leaving.",
    ],
  ],
};
export function GuideTools({ slug }: { slug: ArticleKey }) {
  const [first, setFirst] = useState(0);
  const [second, setSecond] = useState(
    slug === "raising-canes-drink-calories" ? 1 : 0,
  );
  const menu = menus[slug];
  if (!menu) {
    const hours = slug === "is-raising-canes-open-on-sundays";
    const choices = hours ? visit[slug] : visit["does-canes-take-apple-pay"];
    return (
      <section className="reader-tool">
        <h2>{hours ? "Baton Rouge examples" : "Where will you pay?"}</h2>
        <label>
          {hours ? "Local visit time" : "Checkout"}
          <select
            value={first}
            onChange={(e) => setFirst(Number(e.target.value))}
          >
            {choices.map(([label], i) => (
              <option key={label} value={i}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <p aria-live="polite">{choices[first][1]}</p>
        <a href="https://locations.raisingcanes.com/">Find a restaurant ↗</a>
      </section>
    );
  }
  const [label, a, label2, b] = menu;
  let cart: Cart = { ...a[first][1], ...b[second][1] };
  if (slug === "raising-canes-drink-calories")
    cart = {
      [Object.keys(cart)[0] + "-" + ["kids", "regular", "large"][second]]: 1,
    };
  if (slug === "does-raising-canes-have-macaroni-and-cheese")
    cart = { [Object.keys(cart)[0]]: second + 1 };
  const combo = slug === "combo-comparison";
  if (combo && first === 2 && second)
    cart = {
      "caniac-combo": 1,
      [second === 1 ? "sweet-tea-large" : "lemonade-large"]: 1,
    };
  const t = calculateTotals(cart);
  const params = new URLSearchParams(
    Object.entries(cart).map(([id, q]) => [id, String(q)]),
  );
  return (
    <section className="reader-tool">
      <h2>Try a serving</h2>
      <label>
        {label}
        <select
          value={first}
          onChange={(e) => setFirst(Number(e.target.value))}
        >
          {a.map(([name], i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label>
        {label2}
        {combo ? " · " + (first === 2 ? "32" : "22") + " fl oz" : ""}
        <select
          value={second}
          onChange={(e) => setSecond(Number(e.target.value))}
        >
          {b.map(([name], i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <div aria-live="polite">
        <strong>{n(t.calories)} kcal</strong>
        <p>
          {slug === "raising-canes-drink-calories"
            ? n(t.sugar) + " g sugar"
            : n(t.protein) + " g protein"}{" "}
          · {n(t.sodium)} mg sodium
        </p>
        {slug === "high-protein-orders" && (
          <p>{n((100 * t.protein) / t.calories)} g protein per 100 kcal</p>
        )}
      </div>
      <Link prefetch={false} href={"/?" + params + "#calculator"}>
        Load in calculator <ArrowRight size={16} />
      </Link>
    </section>
  );
}
