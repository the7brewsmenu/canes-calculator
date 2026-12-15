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
function single(id: string, tx: Price, il: Price) {
  const food = menuItem(id);
  return entry(
    id,
    food.name,
    tx,
    il,
    food.serving + " · " + food.calories.toLocaleString("en-US") + " kcal",
  );
}
export const extras = [
  single("chicken-finger", 199, 199),
  single("crinkle-cut-fries", 249, 269),
  single("texas-toast", 138, 135),
  single("coleslaw", null, null),
  single("canes-sauce", 45, 45),
  single("chicken-sandwich", 779, 879),
];
export const drinks = [
  entry("sweet-tea", "Sweet tea", 249, 269, "Starting price"),
  entry("unsweet-tea", "Unsweet tea", 249, 269, "Starting price"),
  entry("lemonade", "Lemonade", 269, 289, "Starting price"),
  entry(
    "half-lemonade",
    "Half tea & half lemonade",
    269,
    null,
    "Sweet or unsweet tea",
  ),
  entry(
    "half-tea",
    "Half sweet & half unsweet tea",
    249,
    null,
    "Starting price",
  ),
  entry("fountain", "Fountain drink", 249, 269, "Starting price"),
  entry("water", "Bottled water", 249, 269, "16.9 or 20 oz listing"),
  entry("kids-drink", "Kids’ drink", 119, 119, "Choice varies"),
  single("sweet-tea-jug", 599, 699),
  single("unsweet-tea-jug", 599, 699),
  single("lemonade-jug", 1089, 1089),
];
function pack(count: number, sauces: number, people: string, price: Price) {
  return {
    ...entry(
      "pack-" + count,
      count + "-Finger Tailgate",
      price,
      null,
      sauces + " sauces · serves " + people,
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
export const catalog = [...combos, ...extras, ...drinks, ...packs];
