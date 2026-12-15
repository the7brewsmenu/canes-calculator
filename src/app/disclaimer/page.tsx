import Link from "next/link";
import { LegalPage, infoMeta } from "@/components/LegalPage";

const page = "disclaimer";
export const metadata = infoMeta(
  page,
  "Disclaimer | Cane’s Calc Nutrition, Allergens & Prices",
  "Understand the limits of Cane’s Calc nutrition estimates, substitutions, allergy information, delivery price samples and restaurant hours.",
);
export default function Page() {
  return (
    <LegalPage
      page={page}
      intro="Cane’s Calc provides independent estimates for the US menu. Use this page to understand what the numbers represent and what to verify directly with a restaurant."
    >
      <h2 id="independence">Independent information</h2>
      <p>
        Raising Cane’s does not operate, sponsor or endorse this website. Brand
        names and menu references identify the foods we discuss. We have no
        access to restaurant accounts or transactions.
      </p>
      <p>
        Our guides offer general information. They do not provide individualized
        medical advice, treatment or dietary counseling. For decisions about a
        health condition or a prescribed diet, consult a qualified healthcare
        professional.
      </p>
      <h2 id="allergies">Food allergies and cross-contact</h2>
      <div className="info-note">
        <h3>Check preparation before ordering</h3>
        <p>
          A missing allergen code cannot establish that an item is safe for you.
          Ask the location about current ingredient labels, shared oil, utensils
          and work surfaces. If staff cannot confirm a detail you need, don’t
          rely on the calculator to resolve it.
        </p>
      </div>
      <p>
        The <Link href="/allergen-menu">allergen checker</Link> distinguishes
        listed allergens from the shared frying oil warning on fries. It cannot
        detect recipe changes or cross-contact in a particular kitchen. Custom
        swaps keep the original combo’s flags.
      </p>
      <p>
        The <Link href="/gluten-free-menu">gluten-free guide</Link> follows the
        restaurant’s published statement. That statement cannot verify how your
        serving was handled. See the{" "}
        <a href="https://www.raisingcanes.com/allergens/">
          current restaurant guidance
        </a>
        .
      </p>
      <h2 id="nutrition">Nutrition totals and substitutions</h2>
      <p>
        The calculator uses listed serving sizes. The weight of a chicken
        finger, the amount of ice in a drink and the sauce left in a cup can all
        change what you consume. A numerical total describes the selected
        servings.
      </p>
      <p>
        Our <Link href="/combo-comparison#toast">extra-toast calculation</Link>{" "}
        uses individual portions to model a change. The restaurant does not
        publish a separate nutrition figure for that modeled order in the guide
        we use. Read the{" "}
        <Link href="/about-us#estimates">rounding and estimation method</Link>{" "}
        for details.
      </p>
      <h2 id="menu-ranges">
        Why a menu calorie range can differ from a calculator total
      </h2>
      <p>
        The <Link href="/raising-canes-menu#combos">menu price cards</Link> show
        advertised ranges. A calculator link opens a specific set of nutrition
        entries. For example, the Box Combo card starts at 1,290 calories, while
        the nutrition guide lists 1,270 for the base combo. The two publications
        give different starting figures.
      </p>
      <p>
        For a meal with regular sweet tea, the calculator adds the drink’s 230
        calories to the guide’s 1,270, giving{" "}
        <Link href="/about-us#calculation">1,500 calories</Link>. Adding the
        drink to the upper end of the advertised range could count it twice. Use
        the same source and drink size when comparing two orders.
      </p>
      <h2 id="prices">Prices, hours and availability</h2>
      <p>
        The <Link href="/raising-canes-menu#sources">price calculator</Link>{" "}
        uses dated examples from specific delivery listings. Subtotals exclude
        taxes, service fees, tips and upgrades. Editing a price changes only
        your estimate. It does not create an order or reserve a price.
      </p>
      <p>
        Hours, menu options and payment methods can vary by restaurant and
        service. Confirm details through the{" "}
        <a href="https://locations.raisingcanes.com/">restaurant locator</a> or
        the checkout you plan to use.
      </p>
      <h2 id="limits">Accuracy and responsibility</h2>
      <p>
        We cannot guarantee uninterrupted access or that every entry is current
        and error-free. The{" "}
        <Link href="/terms-and-conditions#liability">
          warranty and liability terms
        </Link>{" "}
        describe the limits that apply to use of this site.
      </p>
      <p>
        If you spot an error,{" "}
        <Link href="/contact-us#correction">
          report the entry and its source
        </Link>
        . For an existing restaurant order, contact the restaurant or delivery
        service directly.
      </p>
    </LegalPage>
  );
}
