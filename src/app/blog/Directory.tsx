"use client";
import { useState, type ReactNode } from "react";
import { Search } from "lucide-react";
const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
export function Directory({
  items,
}: {
  items: { slug: string; text: string; category: string; card: ReactNode }[];
}) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const words = normalize(query)
    .split(" ")
    .filter((word) => !["canes", "raising", "and"].includes(word));
  const results = items.filter(
    (item) =>
      (topic === "All" || item.category === topic) &&
      words.every((w) => normalize(item.text).includes(w)),
  );
  return (
    <section id="directory">
      <div className="guide-filters">
        <label>
          <Search size={18} />
          <input
            type="search"
            aria-label="Search guides"
            placeholder="Try protein, tea or Sunday hours"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div role="group" aria-label="Guide topic">
          {["All", "Nutrition", "Ordering"].map((t) => (
            <button
              key={t}
              aria-pressed={t === topic}
              onClick={() => setTopic(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="guide-count">
        <h2 aria-live="polite">
          {results.length} {results.length === 1 ? "guide" : "guides"}
        </h2>
        {(topic !== "All" || query) && (
          <button
            onClick={() => {
              setQuery("");
              setTopic("All");
            }}
          >
            Reset filters
          </button>
        )}
      </div>
      {results.length === 0 && (
        <p>
          No matching guides. Try a shorter search or reset the filters to
          browse every topic.
        </p>
      )}
      <div className="guide-grid">
        {results.map((item) => (
          <div key={item.slug}>{item.card}</div>
        ))}
      </div>
    </section>
  );
}
