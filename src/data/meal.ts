import { menuItem, nutritionItems, toNumber, type NutritionItem } from "./menu";

export type Cart = Record<string, number>;

type Totals = {
  calories: number;
  protein: number;
  carbs: number;
  totalFat: number;
  saturatedFat: number;
  transFat: number;
  cholesterol: number;
  sodium: number;
  dietaryFiber: number;
  sugar: number;
};

const emptyTotals: Totals = {
  calories: 0,
  protein: 0,
  carbs: 0,
  totalFat: 0,
  saturatedFat: 0,
  transFat: 0,
  cholesterol: 0,
  sodium: 0,
  dietaryFiber: 0,
  sugar: 0,
};

export const featured = ["box-combo", "3-finger-combo", "caniac-combo"].map(
  menuItem,
);

export function artwork(item: NutritionItem) {
  const images: Record<string, string> = {
    "chicken-finger": "finger",
    "crinkle-cut-fries": "fries",
    "texas-toast": "toast",
    "chicken-sandwich": "sandwich",
    "sandwich-combo": "sandwich",
    coleslaw: "slaw",
    "caniac-combo": "caniac",
    "3-finger-combo": "three",
  };
  const fallback =
    item.category === "Combination Meals"
      ? "box"
      : item.category === "Drinks"
        ? "drink"
        : "sauce";
  return "/food/" + (images[item.id] ?? fallback) + ".webp";
}

export const swappable = ["box-combo", "caniac-combo"];
export function swappedItem(id: string): NutritionItem {
  const base = menuItem(id);
  const toast = menuItem("texas-toast");
  const slaw = menuItem("coleslaw");
  const item = {
    ...base,
    id: id + "-toast",
    name: base.name + " · extra toast",
    serving: "Estimated · no slaw",
  };
  const fields = [
    "calories",
    "totalFat",
    "saturatedFat",
    "transFat",
    "cholesterol",
    "sodium",
    "carbs",
    "dietaryFiber",
    "sugar",
    "protein",
  ] as const;
  for (const key of fields) {
    item[key] =
      toNumber(base[key]) + toNumber(toast[key]) - toNumber(slaw[key]);
  }
  return item;
}
export const mealItems = [...nutritionItems, ...swappable.map(swappedItem)];
export function selected(cart: Cart) {
  return mealItems.filter((item) => cart[item.id]);
}

function addNutrition(totals: Totals, item: NutritionItem, quantity: number) {
  return {
    calories: totals.calories + item.calories * quantity,
    protein: totals.protein + toNumber(item.protein) * quantity,
    carbs: totals.carbs + toNumber(item.carbs) * quantity,
    totalFat: totals.totalFat + toNumber(item.totalFat) * quantity,
    saturatedFat: totals.saturatedFat + toNumber(item.saturatedFat) * quantity,
    transFat: totals.transFat + toNumber(item.transFat) * quantity,
    cholesterol: totals.cholesterol + toNumber(item.cholesterol) * quantity,
    sodium: totals.sodium + toNumber(item.sodium) * quantity,
    dietaryFiber: totals.dietaryFiber + toNumber(item.dietaryFiber) * quantity,
    sugar: totals.sugar + toNumber(item.sugar) * quantity,
  };
}

export function calculateTotals(cart: Cart) {
  return mealItems.reduce((totals, item) => {
    return addNutrition(totals, item, cart[item.id] ?? 0);
  }, emptyTotals);
}

export function itemTotals(item: NutritionItem, quantity: number) {
  return addNutrition(emptyTotals, item, quantity);
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 1,
  }).format(value);
}

export function readCart(params: Pick<URLSearchParams, "getAll">): Cart {
  const cart: Cart = {};
  for (const { id } of mealItems) {
    const values = params.getAll(id);
    if (values.length === 1 && /^(?:[1-9]|1[0-2])$/.test(values[0])) {
      cart[id] = Number(values[0]);
    }
  }
  return cart;
}

export function setCart(updater: Cart | ((prev: Cart) => Cart)) {
  // Read the latest URL even if another click is still rendering.
  const url = new URL(window.location.href);
  const next =
    typeof updater === "function"
      ? updater(readCart(url.searchParams))
      : updater;
  for (const { id } of mealItems) {
    url.searchParams.delete(id);
    if (next[id]) url.searchParams.set(id, String(next[id]));
  }
  window.history.replaceState(null, "", url.href);
}
