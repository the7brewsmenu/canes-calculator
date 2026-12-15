import { useEffect, useRef } from "react";
import { Minus, Plus, X } from "lucide-react";
import { itemTotals, formatNumber } from "@/data/meal";
import {
  allergenLabels,
  fryerWarning,
  officialNutrition,
  type NutritionItem,
} from "@/data/menu";

const dailyValues = {
  totalFat: 78,
  saturatedFat: 20,
  cholesterol: 300,
  sodium: 2300,
  carbs: 275,
  dietaryFiber: 28,
};

function dailyPercent(value: number, dailyValue: number) {
  return `${Math.round((value / dailyValue) * 100)}%`;
}

export function NutritionFactsModal({
  item,
  quantity,
  onClose,
  onQuantityChange,
  onAdd,
}: {
  item: NutritionItem;
  quantity: number;
  onClose: () => void;
  onQuantityChange: (quantity: number) => void;
  onAdd: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  const totals = itemTotals(item, quantity);
  const facts = [
    {
      label: "Total Fat",
      value: `${formatNumber(totals.totalFat)}g`,
      percent: dailyPercent(totals.totalFat, dailyValues.totalFat),
      strong: true,
    },
    {
      label: "Sat Fat",
      value: `${formatNumber(totals.saturatedFat)}g`,
      percent: dailyPercent(totals.saturatedFat, dailyValues.saturatedFat),
      inset: true,
    },
    {
      label: "Trans Fat",
      value: `${formatNumber(totals.transFat)}g`,
      inset: true,
      italic: true,
    },
    {
      label: "Cholesterol",
      value: `${formatNumber(totals.cholesterol)}mg`,
      percent: dailyPercent(totals.cholesterol, dailyValues.cholesterol),
      strong: true,
    },
    {
      label: "Sodium",
      value: `${formatNumber(totals.sodium)}mg`,
      percent: dailyPercent(totals.sodium, dailyValues.sodium),
      strong: true,
    },
    {
      label: "Carbs",
      value: `${formatNumber(totals.carbs)}g`,
      percent: dailyPercent(totals.carbs, dailyValues.carbs),
      strong: true,
    },
    {
      label: "Fiber",
      value: `${formatNumber(totals.dietaryFiber)}g`,
      percent: dailyPercent(totals.dietaryFiber, dailyValues.dietaryFiber),
      inset: true,
    },
    { label: "Sugar", value: `${formatNumber(totals.sugar)}g`, inset: true },
    {
      label: "Protein",
      value: `${formatNumber(totals.protein)}g`,
      strong: true,
    },
  ];

  return (
    <dialog
      ref={dialog}
      className="nutrition-dialog"
      aria-label={item.name}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div className="bg-white">
        <div className="flex items-center justify-between bg-black px-3 py-1.5 text-white">
          <h2 className="pr-3 text-xs font-black uppercase sm:text-sm">
            {item.name}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center text-white/75 hover:bg-white/10 hover:text-white"
            aria-label="Close nutrition facts"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-2.5">
          <div className="border-2 border-black p-2.5 text-[#333333]">
            <h3 className="text-3xl font-black leading-none">
              Nutrition Facts
            </h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 border-b-[6px] border-[#333333] pb-1.5 text-xs">
              <span>Serving Size</span>
              <div className="flex h-10 border-2 border-[#777777]">
                <button
                  type="button"
                  onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
                  className="flex w-10 items-center justify-center bg-[#f6f1e3]"
                  aria-label="Decrease serving quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <input
                  inputMode="numeric"
                  value={quantity}
                  onChange={(event) =>
                    onQuantityChange(
                      Math.max(
                        1,
                        Math.min(
                          12,
                          Math.trunc(Number(event.target.value)) || 1,
                        ),
                      ),
                    )
                  }
                  className="w-10 border-x-2 border-[#777777] text-center outline-none"
                  aria-label="Serving quantity"
                />
                <button
                  type="button"
                  onClick={() => onQuantityChange(Math.min(12, quantity + 1))}
                  className="flex w-10 items-center justify-center bg-[#f6f1e3]"
                  aria-label="Increase serving quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <span>{item.serving}</span>
            </div>

            <div className="border-b border-[#333333] py-0.5 text-[11px] font-black">
              Amount for selected quantity
            </div>
            <div className="flex items-end justify-between gap-3 border-b-[6px] border-[#333333] py-0.5">
              <p className="text-base font-black">
                Calories{" "}
                <span className="font-normal">
                  {formatNumber(totals.calories)}
                </span>
              </p>
              <p className="text-right text-[11px]">
                From Fat {formatNumber(totals.totalFat * 9)}
              </p>
            </div>
            <div className="border-b border-[#333333] py-0.5 text-right text-xs font-black">
              % Daily Value*
            </div>

            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-baseline justify-between gap-3 border-b border-[#333333] py-0.5 text-xs"
              >
                <p
                  className={`${fact.strong ? "font-black" : ""} ${
                    fact.inset ? "pl-4" : ""
                  } ${fact.italic ? "italic" : ""}`}
                >
                  {fact.label}{" "}
                  <span className="font-normal not-italic">{fact.value}</span>
                </p>
                {fact.percent ? (
                  <p className="font-black">{fact.percent}</p>
                ) : null}
              </div>
            ))}

            <div className="mt-1.5 border-b-[8px] border-[#333333]" />
            <p className="mt-1.5 text-xs leading-5 text-[#5e5c58]">
              * Percentages use{" "}
              <a
                className="underline"
                href="https://www.fda.gov/food/nutrition-facts-label/daily-value-nutrition-and-supplement-facts-labels"
              >
                FDA Daily Values
              </a>
              . Values below 1 g or 5 mg are estimated at 0.5 g or 4 mg.
            </p>
          </div>

          <div className="my-3 text-sm">
            <h3 className="font-bold">Allergen information</h3>
            {item.allergen.includes("*") ? (
              <p>{fryerWarning}</p>
            ) : (
              <p>
                Listed allergens:{" "}
                {allergenLabels(item)
                  .map(([label]) => label)
                  .join(", ") || "None listed"}
              </p>
            )}
            {item.id.endsWith("-combo-toast") && (
              <p>
                Estimated swap using standalone sides. Allergen codes refer to
                the original combo.
              </p>
            )}
            <p>
              Cross-contact is possible. Check the{" "}
              <a className="underline" href={officialNutrition}>
                official guide
              </a>{" "}
              before ordering.
            </p>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onAdd}
              className="h-11 rounded-xl bg-[#d71920] px-3 text-[11px] font-black uppercase text-white hover:bg-[#b9151b]"
            >
              Set meal quantity
            </button>
            <button
              type="button"
              onClick={onClose}
              className="h-11 rounded-xl border-2 border-black bg-[#f8f5e9] px-3 text-[11px] font-black uppercase text-black hover:bg-[#eee7d2]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
