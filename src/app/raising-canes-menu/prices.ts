// US cents, DinePrice's Nov 6, 2026 Uber Eats snapshot. Missing observations stay null.
import { menuItem } from "@/data/menu";
export const stores = [
  ["Houston", "1902 Westheimer Rd, Houston, TX"],
  ["Chicago", "564 W Taylor St, Chicago, IL"],
  ["Dallas", "5201 Ross Ave, Dallas, TX"],
] as const;
type Price = number | null;
export type Entry = {
  id: string;
  name: string;
  prices: [Price, Price, Price];
  detail: string;
  range?: string;
  count?: number;
};
function entry(
  id: string,
  name: string,
  texas: Price,
  chicago: Price,
  detail: string,
  range?: string,
): Entry {
  return { id, name, prices: [texas, chicago, texas], detail, range };
}
export const combos = [
  entry(
    "box-combo",
    "Box Combo",
    1189,
    1269,
    "4 fingers, fries, toast, coleslaw, one sauce and a 22 oz fountain drink or tea.",
    "1,290–1,720",
  ),
  entry(
    "3-finger-combo",
    "3 Finger Combo",
    989,
    1079,
    "3 fingers, fries, toast, one sauce and a 22 oz fountain drink or tea.",
    "1,050–1,480",
  ),
  entry(
    "caniac-combo",
    "Caniac Combo",
    1689,
    1799,
    "6 fingers, fries, toast, coleslaw, two sauces and a 32 oz fountain drink or tea.",
    "1,840–2,470",
  ),
  entry(
    "sandwich-combo",
    "Sandwich Combo",
    1049,
    1099,
    "3 fingers, lettuce and sauce on a toasted bun, fries and a 22 oz fountain drink or tea.",
    "1,140–1,570",
  ),
  entry(
    "kids-combo",
    "Kids Combo",
    679,
    749,
    "2 fingers, fries, one sauce and a 12 oz kids’ drink. Regional versions vary.",
    "650–880",
  ),
];
function single(id: string, tx: Price, il: Price, menuCalories?: number) {
  const food = menuItem(id);
  return entry(
    id,
    food.name,
    tx,
    il,
    menuCalories === undefined
      ? food.serving + " · " + food.calories.toLocaleString("en-US") + " kcal"
      : "US menu: " +
          menuCalories.toLocaleString("en-US") +
          " kcal · Guide: " +
          food.calories.toLocaleString("en-US") +
          " kcal (" +
          food.serving +
          ")",
  );
}
export const extras = [
  single("chicken-finger", 199, 199),
  single("crinkle-cut-fries", 249, 269, 400),
  single("texas-toast", 138, 135),
  single("coleslaw", null, null, 100),
  single("canes-sauce", 45, 45),
  single("chicken-sandwich", 779, 879, 780),
];
export const drinks = [
  entry("sweet-tea", "Sweet tea", 249, 269, "22 fl oz · 230 kcal"),
  entry("unsweet-tea", "Unsweet tea", 249, 269, "22 fl oz · 0 kcal"),
  entry(
    "lemonade",
    "Lemonade",
    269,
    289,
    "22 fl oz · 290 kcal · Combo upgrade costs extra",
  ),
  entry(
    "half-lemonade",
    "Half tea & half lemonade",
    269,
    null,
    "22 fl oz · 260 kcal with sweet tea or 150 kcal with unsweet tea · Combo upgrade costs extra",
  ),
  entry(
    "half-tea",
    "Half sweet & half unsweet tea",
    249,
    null,
    "22 fl oz · 120 kcal",
  ),
  entry(
    "fountain",
    "Fountain drink",
    249,
    269,
    "22 fl oz · 0–430 kcal depending on flavor",
  ),
  entry(
    "water",
    "Bottled water",
    249,
    269,
    "16.9 or 20 fl oz · 0 kcal for plain water",
  ),
  entry(
    "kids-drink",
    "Kids’ drink",
    119,
    119,
    "12 fl oz · 0–230 kcal across listed fountain drinks and teas",
  ),
  single("sweet-tea-jug", 599, 699, 1380),
  single("unsweet-tea-jug", 599, 699),
  single("lemonade-jug", 1089, 1089, 1750),
];
function pack(count: number, sauces: number, people: string, price: Price) {
  return {
    ...entry(
      "pack-" + count,
      count + "-Finger Tailgate",
      price,
      null,
      sauces +
        " sauces" +
        (people ? " · serves " + people : "") +
        " · " +
        (
          count * menuItem("chicken-finger").calories +
          sauces * menuItem("canes-sauce").calories
        ).toLocaleString("en-US") +
        " kcal estimated with all sauce",
    ),
    count,
  };
}
export const packs = [
  pack(25, 8, "6–8", 4199),
  pack(50, 16, "13–15", 7999),
  pack(75, 25, "20–22", 11899),
  pack(100, 33, "27–29", null),
];
// Separate ordering-menu observations. Never substitute these for an unknown local unit price.
export const otherOrders = [
  pack(200, 66, "", null),
  pack(300, 99, "", null),
  single("ketchup", null, null),
];
export const references: Record<string, string> = {
  coleslaw: "$1.35–$1.38",
  "pack-25": "$41.99–$43.99",
  "pack-50": "$79.99–$81.99",
  "pack-75": "$118.99–$120.99",
  "pack-100": "$142.99–$150.99",
  "pack-200": "$281.98–$289.98",
  "pack-300": "$420.97–$428.97",
  ketchup: "$0.00 in the ordering sample",
};
export const catalog = [
  ...combos,
  ...extras,
  ...drinks,
  ...packs,
  ...otherOrders,
];
