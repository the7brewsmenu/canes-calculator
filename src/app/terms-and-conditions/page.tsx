import Link from "next/link";
import { LegalPage, infoMeta } from "@/components/LegalPage";
import { contactEmail } from "@/data/siteInfo";
const page = "terms-and-conditions";
export const metadata = infoMeta(
  page,
  "Terms & Conditions | Cane’s Calc",
  "Read the terms for using Cane’s Calc, sharing meal links, referencing original guides and using third-party restaurant services.",
);
export default function Page() {
  return (
    <LegalPage
      page={page}
      intro="These terms apply to the Cane’s Calc website, meal calculator, price estimates and guides. They explain what you can share, how to use the tools and where our responsibility ends."
    >
      <h2 id="scope">Using Cane’s Calc</h2>
      <p>
        By using this site, you agree to these terms. If you disagree, please
        stop using the site. You may use the calculator and guides for personal,
        noncommercial information.
      </p>
      <p>
        Cane’s Calc is independent of Raising Cane’s. We don’t sell food, take
        payment, handle restaurant accounts or arrange delivery. Our{" "}
        <Link href="/about-us">About page</Link> describes the service and its
        sources.
      </p>
      <h2 id="results">Using and sharing results</h2>
      <p>
        You can compare meals, bookmark pages and share links to your
        selections. A meal link records the items and quantities in its address.
        Anyone with the link can view them. The same link may produce different
        totals after a data correction.
      </p>
      <p>
        Confirm ingredients, preparation and prices directly with the restaurant
        before making decisions that depend on them. The{" "}
        <Link href="/disclaimer">Disclaimer</Link> explains the limits of
        nutrition estimates and allergen codes. The tools do not provide medical
        advice.
      </p>
      <h2 id="conduct">Acceptable use</h2>
      <ul>
        <li>Use the website lawfully and respect the rights of others.</li>
        <li>
          Do not attempt unauthorized access, bypass service restrictions,
          scrape the site or interfere with availability.
        </li>
        <li>
          Do not send spam, abusive messages, harmful files or intentionally
          misleading correction requests.
        </li>
        <li>
          Do not present our estimates as official restaurant statements or
          claim to represent us without permission.
        </li>
      </ul>
      <p>
        We may restrict access to protect the service or respond to misuse,
        suspected violations or unlawful activity.
      </p>
      <h2 id="content">Content and attribution</h2>
      <p>
        Original writing, illustrations, code and design belong to their
        respective owners. Restaurant names, trademarks and third-party
        materials remain the property of their owners. Linking to a source does
        not transfer rights in that material.
      </p>
      <p>
        When sharing a calculation, include the portion size, date and link so
        others can check the assumptions. For permission to republish original
        material beyond uses permitted by law,{" "}
        <Link href="/contact-us#requests">send a content request</Link>{" "}
        identifying the material and intended use.
      </p>
      <h2 id="external">External services and privacy</h2>
      <p>
        Restaurant, ordering and delivery sites set their own terms and privacy
        practices. Check the final order, store, charges and pickup time with
        the provider before paying. We cannot change purchases made elsewhere.
      </p>
      <p>
        Our <Link href="/privacy-policy">Privacy Policy</Link> describes meal
        URLs, page memory, technical requests and email correspondence.
      </p>
      <h2 id="advertising">Advertising and third-party offers</h2>
      <p>
        Cane’s Calc may earn revenue through Google AdSense. An ad does not
        imply that we or Raising Cane’s endorse the advertiser. Advertisers set
        their own prices and offer terms. Check these on the advertiser’s
        website before making a purchase.
      </p>
      <p>
        You can use the calculator without clicking an ad. Do not generate
        artificial clicks or impressions. See our{" "}
        <Link href="/privacy-policy#advertising">
          advertising and cookie policy
        </Link>{" "}
        for details on data use and personalization controls.
      </p>
      <h2 id="liability">Warranties and liability</h2>
      <p>
        We provide the site as is and as available. To the extent permitted by
        applicable law, we disclaim express and implied warranties, including
        accuracy, completeness, availability, fitness for a particular purpose
        and non-infringement.
      </p>
      <p>
        To the extent permitted by law, Cane’s Calc and its operators are not
        liable for direct, indirect, incidental, special, punitive or
        consequential losses resulting from use of the site, reliance on its
        content or inability to access it. These terms do not exclude rights or
        liabilities that applicable law does not allow us to exclude.
      </p>
      <h2 id="changes">Changes and applicable law</h2>
      <p>
        We may update, restrict or discontinue features and publish revised
        terms on this page. The date above identifies the latest revision. These
        terms are interpreted under the applicable laws of the operator’s
        jurisdiction, subject to any mandatory protections that apply where you
        live.
      </p>
      <p>
        For questions about these terms, email{" "}
        <a href={"mailto:" + contactEmail}>{contactEmail}</a> or use the{" "}
        <Link href="/contact-us#email">contact page</Link>.
      </p>
    </LegalPage>
  );
}
