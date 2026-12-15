import Link from "next/link";
import { Article, articleMetadata } from "@/components/Guide";
import { NutritionSource } from "@/components/NutritionSource";
import { menuItem } from "@/data/menu";
import { formatNumber as n } from "@/data/meal";

const slug = "raising-canes-drink-calories";
export const metadata = articleMetadata(
  slug,
  "Raising Cane’s Drink Calories and Sugar | Tea & Lemonade",
);
const drinks = [
  ["unsweet-tea", "Unsweet tea"],
  ["sweet-tea", "Sweet tea"],
  ["lemonade", "Lemonade"],
  ["half-sweet-half-lemonade", "Sweet tea + lemonade"],
  ["half-unsweet-half-lemonade", "Unsweet tea + lemonade"],
  ["half-sweet-half-unsweet", "Sweet + unsweet tea"],
];
const box = menuItem("box-combo");
const sweet = menuItem("sweet-tea-regular");

export default function Drinks() {
  return (
    <Article
      slug={slug}
      intro={
        <>
          A regular sweet tea adds {sweet.calories} calories and {sweet.sugar} g
          sugar. A regular lemonade adds {menuItem("lemonade-regular").calories}{" "}
          calories. Regular unsweet tea adds zero calories.
        </>
      }
    >
      <h2>Calories and sugar by drink size</h2>
      <p>
        Each cell shows calories, then grams of sugar. Volumes exclude ice.
        Select a value to open that drink in the calculator.
      </p>
      <table>
        <thead>
          <tr>
            <th>Drink</th>
            <th>12 oz</th>
            <th>22 oz</th>
            <th>32 oz</th>
          </tr>
        </thead>
        <tbody>
          {drinks.map(([id, label]) => (
            <tr key={id}>
              <th>{label}</th>
              {["kids", "regular", "large"].map((size) => {
                const drink = menuItem(id + "-" + size);
                return (
                  <td key={size}>
                    <Link href={"/?" + drink.id + "=1#calculator"}>
                      {drink.calories}
                    </Link>
                    <small>{drink.sugar} g</small>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <NutritionSource />
      <h2>Half tea, half lemonade</h2>
      <p>
        Specify which tea you want. The regular sweet-tea blend has{" "}
        {menuItem("half-sweet-half-lemonade-regular").calories} kcal. The
        unsweet-tea blend has{" "}
        {menuItem("half-unsweet-half-lemonade-regular").calories} kcal. Both
        contain sugar from lemonade.
      </p>
      <h2>How much does a drink change the Box Combo?</h2>
      <p>
        Start with {n(box.calories)} kcal. With a{" "}
        <Link href="/?box-combo=1&sweet-tea-regular=1#calculator">
          regular sweet tea
        </Link>{" "}
        the total reaches {n(box.calories + sweet.calories)} kcal. With a{" "}
        <Link href="/?box-combo=1&lemonade-regular=1#calculator">
          regular lemonade
        </Link>{" "}
        it reaches {n(box.calories + menuItem("lemonade-regular").calories)}{" "}
        kcal.
      </p>
      <p>
        For fountain drinks, look up the brand and size in the{" "}
        <Link href="/#table">nutrition table</Link>. Drinks available at a
        particular location may differ.
      </p>
      <h2>What does a refill add?</h2>
      <p>
        Two full regular sweet teas total {2 * sweet.calories} kcal and{" "}
        {2 * Number(sweet.sugar)} g sugar. A single 32 oz sweet tea has{" "}
        {menuItem("sweet-tea-large").calories} kcal. A second regular cup adds a
        full 22 oz only if you finish both servings with no ice.
      </p>
      <p>
        <Link href="/?sweet-tea-regular=2#calculator">
          Count two full regular servings
        </Link>{" "}
        or compare{" "}
        <Link href="/raising-canes-menu#drinks">
          standalone drink and jug prices
        </Link>
        . For a shared gallon, use the jug entry divided by the number of equal
        portions. Eight equal servings are 16 fl oz each.
      </p>
      <h2 id="fountain">How do fountain drinks compare with lemonade?</h2>
      <p>
        The 22 fl oz servings below make it easier to compare the same cup size.
        Select a drink to see its full nutrition entry. The sugar column shows
        total sugar as listed in the guide. The restaurant may carry a different
        selection of brands at your location.
      </p>
      <table>
        <caption className="sr-only">
          Regular fountain drinks and lemonade per 22 fl oz
        </caption>
        <thead>
          <tr>
            <th scope="col">Regular drink</th>
            <th scope="col">Calories</th>
            <th scope="col">Sugar</th>
            <th scope="col">Sodium</th>
          </tr>
        </thead>
        <tbody>
          {[
            "coca-cola",
            "coca-cola-zero",
            "diet-coke",
            "dr-pepper",
            "fanta-orange",
            "lemonade",
          ].map((key) => {
            const item = menuItem(key + "-regular");
            return (
              <tr key={key}>
                <th scope="row">
                  <Link href={"/?" + item.id + "=1#calculator"}>
                    {item.name.replace(" - Regular", "")}
                  </Link>
                </th>
                <td>{item.calories}</td>
                <td>{item.sugar} g</td>
                <td>{item.sodium} mg</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p>
        Regular Coca-Cola and lemonade are close in calories. The lemonade has
        10 more calories but 4 g less sugar. If you’re tracking sugar, check
        that column directly. Drinks with the same listed calories can also
        differ in sodium.
      </p>
      <h2 id="tea-sizes">Smaller cup or less sweet tea?</h2>
      <p>
        Suppose you usually order a regular sweet tea and want to cut the sugar
        roughly in half. A 12 oz sweet tea has 33 g. A 22 oz half-sweet,
        half-unsweet tea has 30 g. The blend keeps the regular cup size while
        the smaller serving keeps the original sweetness.
      </p>
      <p>
        Adding lemonade changes the comparison again. A regular sweet tea and
        lemonade blend has 67 g of sugar, compared with 60 g in regular sweet
        tea alone. Ask for the tea base by name when ordering a half-and-half
        drink.
      </p>
      <h3>How much sugar is in a shared jug?</h3>
      <p>
        For eight equal pours, divide the published gallon total by eight. That
        gives about 44 g of sugar per 16 oz serving of sweet tea and 53 g per 16
        oz serving of lemonade. If ten people divide the same gallon evenly,
        each gets 12.8 oz and about 35 g or 43 g of sugar, respectively.
      </p>
      <p>
        For a <Link href="/raising-canes-menu#party-budget">group meal</Link>,
        count how many pours you expect, including refills. For a single order,{" "}
        <Link href="/combo-comparison#with-drinks">
          compare combos with their standard drink sizes
        </Link>
        .
      </p>
      <h2 id="kids-drinks">How do kids’ drinks change the Kids Combo total?</h2>
      <p>
        Start with the standard 640-calorie Kids Combo entry. The juice pouch,
        milk box and fountain cup are different sizes. Match the container you
        received before selecting a drink. Availability varies by restaurant.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Drink</th>
            <th scope="col">Drink sugar</th>
            <th scope="col">Meal kcal</th>
          </tr>
        </thead>
        <tbody>
          {[
            "apple-juice-drink-pouch",
            "milk-1-box",
            "sweet-tea-kids",
            "lemonade-kids",
          ]
            .map(menuItem)
            .map((drink) => (
              <tr key={drink.id}>
                <th scope="row">
                  <Link
                    prefetch={false}
                    href={"/?kids-combo=1&" + drink.id + "=1#calculator"}
                  >
                    {drink.name}
                  </Link>
                  <small>{drink.serving}</small>
                </th>
                <td>{drink.sugar} g</td>
                <td>{menuItem("kids-combo").calories + drink.calories}</td>
              </tr>
            ))}
        </tbody>
      </table>
      <p>
        The 6 fl oz juice pouch is half the volume of the 12 fl oz lemonade. Two
        pouches would supply 70 calories and 16 g of sugar at the same volume as
        one lemonade, which has 160 calories and 40 g. The sugar column shows
        total sugar in the drink only.
      </p>
      <p>
        If your order matches the Louisville or Maryland entry in the{" "}
        <Link href="/#calculator">calculator</Link>, check that bundle’s
        contents before adding a separate beverage. The table uses only the
        standard combo.
      </p>
    </Article>
  );
}
