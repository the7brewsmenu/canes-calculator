import Link from "next/link";
import { Article, articleMetadata } from "@/components/Guide";
import { menuItem } from "@/data/menu";
import { NutritionSource } from "@/components/NutritionSource";

const slug = "does-raising-canes-have-macaroni-and-cheese";
export const metadata = articleMetadata(
  slug,
  "Does Raising Cane’s Have Mac and Cheese? US Sides Compared",
);

export default function Sides() {
  return (
    <Article
      slug={slug}
      intro="Macaroni and cheese does not appear on the standard US menu reviewed in December 2026. The listed sides include crinkle-cut fries, Texas toast and coleslaw."
    >
      <p>
        The <a href="https://www.raisingcanes.com/menu/">official US menu</a> is
        the starting point for side choices. Check the location’s ordering
        screen for local availability and limited-time items.
      </p>
      <h2 id="side-portions">Compare side portions</h2>
      <table>
        <thead>
          <tr>
            <th>Side</th>
            <th>kcal</th>
            <th>Carbs</th>
            <th>Sodium</th>
          </tr>
        </thead>
        <tbody>
          {["crinkle-cut-fries", "texas-toast", "coleslaw"]
            .map(menuItem)
            .map((i) => (
              <tr key={i.id}>
                <th>
                  <Link href={"/?" + i.id + "=1#calculator"}>{i.name}</Link>
                  <small>{i.serving}</small>
                </th>
                <td>{i.calories}</td>
                <td>{i.carbs} g</td>
                <td>{i.sodium} mg</td>
              </tr>
            ))}
        </tbody>
      </table>
      <NutritionSource />
      <h2>What changes with extra toast?</h2>
      <p>
        Replacing a standalone coleslaw with one toast adds an estimated 60
        calories. Portions in a combo can differ. Compare the{" "}
        <Link href="/combo-comparison#toast">
          Box Combo with and without slaw
        </Link>
        .
      </p>

      <h2>Which combos include coleslaw?</h2>
      <p>
        The standard Box and Caniac include slaw, fries and Texas Toast. The 3
        Finger Combo keeps the fries and toast but leaves out slaw. The standard
        Kids Combo and Sandwich Combo come with fries. See the{" "}
        <Link href="/raising-canes-menu#combos">full combo descriptions</Link>{" "}
        for drinks and portions.
      </p>
      <h2>Ordering a side for a group</h2>
      <p>
        A Tailgate lists chicken and sauce. If six people want a side each,
        budget for six additional servings or agree on shared portions. Ask the
        restaurant about availability and charges before treating a swap as
        free. The{" "}
        <Link href="/raising-canes-menu#party-budget">group cost example</Link>{" "}
        separates the price of fries from the chicken.
      </p>
      <h2 id="side-choice">
        Which side should you choose instead of mac and cheese?
      </h2>
      <p>
        Start with what you wanted from the side. If it was a warm, filling
        accompaniment, a full serving of fries weighs 144 g. A slice of toast
        weighs 47 g. If you wanted something creamy to go alongside the chicken,
        coleslaw offers that texture in a cold side with cabbage. None of the
        three is a pasta dish.
      </p>
      <h3>Fries versus Texas Toast</h3>
      <p>
        One order of fries has 270 more calories and 30 g more carbohydrates
        than one slice of toast. Their sodium figures are much closer, with just
        20 mg between them. If two people split the fries evenly, each share
        comes to about 210 calories and 160 mg sodium.
      </p>
      <h3>Two slices of toast versus one serving of fries</h3>
      <p>
        Two slices total 300 calories, 46 g carbohydrates and 600 mg sodium.
        Compared with a full order of fries, that’s 120 fewer calories but 280
        mg more sodium.{" "}
        <Link href="/?texas-toast=2#calculator">Load two slices</Link> to see
        how they fit with a separate order of chicken.
      </p>
      <h2 id="side-orders">
        How to order a different side with chicken fingers
      </h2>
      <p>
        If you’re buying individual fingers, choose the side separately. Three
        fingers and coleslaw come to 480 calories, compared with 540 for three
        fingers and toast or 810 for three fingers and fries. Those examples
        exclude dips and drinks. The{" "}
        <Link href="/calories-in-raising-canes-chicken-fingers#finger-sides">
          chicken portion guide
        </Link>{" "}
        also compares their protein.
      </p>
      <div className="guide-example">
        <h3>Before you confirm a substitution</h3>
        <p>
          Ask which side is being removed, how many portions of the replacement
          you’ll receive and whether there’s a charge. Check the receipt for an
          extra item if you intended a swap. If you’re ordering through an app,
          review the selected options under the combo before adding a separate
          side.
        </p>
      </div>
      <p>
        Skipping cheese does not rule out milk elsewhere in the order. The
        chicken fingers and toast both carry milk flags. See the{" "}
        <Link href="/allergen-menu#allergen-key">allergen breakdown</Link> for
        other sources and the{" "}
        <Link href="/gluten-free-menu#gluten-swaps">substitution guide</Link> if
        you’re checking wheat or shared frying oil.
      </p>
      <h2 id="shared-sides">How much is a shared side of fries and toast?</h2>
      <p>
        If two people want both hot sides, one order of fries and one slice of
        Texas Toast add up to 570 calories and 620 mg sodium. Split both evenly
        and each plate gets about 285 calories and 310 mg sodium from sides
        alone.
      </p>
      <div className="guide-example">
        <h3>One slice each, fries in the middle</h3>
        <p>
          With two slices instead of one, each person gets a full toast and half
          the fries. That’s 360 calories per person. The{" "}
          <Link href="/?crinkle-cut-fries=1&texas-toast=2#calculator">
            shared sides total
          </Link>{" "}
          shows 720 calories for the table. Divide only the shared items before
          adding your own chicken and dip.
        </p>
      </div>
      <p>
        At the Houston sample prices, one order of fries and two slices cost
        $5.25 before tax. Check{" "}
        <Link href="/raising-canes-menu#extras">individual side prices</Link>{" "}
        before buying extra toast if your combo already has a slice.
      </p>
    </Article>
  );
}
