import Link from "next/link";
import { LegalPage, infoMeta } from "@/components/LegalPage";
import { contactEmail } from "@/data/siteInfo";
import { EmailDraft } from "./EmailDraft";
const page = "contact-us";
export const metadata = infoMeta(
  page,
  "Contact Cane’s Calc | Corrections, Feedback & Privacy",
  "Report a nutrition error, get help with the calculator or send a privacy request. Find the right contact for restaurant and order questions.",
);
export default function Page() {
  return (
    <LegalPage
      page={page}
      intro="Contact the people behind Cane’s Calc about our calculator, guides or privacy practices. For a restaurant order, use the restaurant contacts below."
    >
      <h2 id="email">Email Cane’s Calc</h2>
      <p>
        Write to <a href={"mailto:" + contactEmail}>{contactEmail}</a> or choose
        a topic for a draft with suggested details. Review and send it from your
        own email app. If no app opens, copy the address and use your usual
        email service.
      </p>
      <EmailDraft />
      <p>
        Leave out medical histories, payment details, passwords and
        identification documents. A calculator link can reveal your meal
        selections. You can send the page title instead. See{" "}
        <Link href="/privacy-policy#meal-links">what a meal link contains</Link>
        .
      </p>
      <h2 id="correction">Reporting a nutrition or price error</h2>
      <p>
        For nutrition, include the unit and serving size. For example, a regular
        drink and a large drink have different entries. Check the date on the{" "}
        <Link href="/about-us#sources">source guide</Link> so we can compare the
        same edition.
      </p>
      <p>
        For a price, identify the store, date and whether you saw a counter,
        pickup or delivery price. The{" "}
        <Link href="/raising-canes-menu#city-prices">comparison table</Link>{" "}
        uses dated examples. Please omit personal details and order numbers.
      </p>
      <h2 id="restaurant">Orders, refunds and ingredients</h2>
      <p>
        We can’t see restaurant transactions, modify pickup orders or issue
        refunds. For a delivery placed through another service, use the help
        option on your order receipt.
      </p>
      <ul>
        <li>
          <a href="https://locations.raisingcanes.com/">Find a restaurant</a> to
          check hours, current ingredients and food preparation before ordering.
        </li>
        <li>
          <a href="https://www.raisingcanes.com/contact-us/">
            Contact Raising Cane’s
          </a>{" "}
          for restaurant feedback or help with an order placed directly with the
          company.
        </li>
      </ul>
      <h2 id="requests">Privacy and content requests</h2>
      <p>
        Choose the privacy or content topic above. If your request concerns an
        earlier email, include its approximate date and subject. For more
        context, read our{" "}
        <Link href="/privacy-policy#choices">privacy choices</Link> and{" "}
        <Link href="/terms-and-conditions#content">content use terms</Link>.
      </p>
    </LegalPage>
  );
}
