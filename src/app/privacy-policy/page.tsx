import Link from "next/link";
import { LegalPage, infoMeta } from "@/components/LegalPage";
import { contactEmail } from "@/data/siteInfo";
const page = "privacy-policy";
export const metadata = infoMeta(
  page,
  "Privacy Policy | Cane’s Calc",
  "Learn how Cane’s Calc handles meal links, Google AdSense, advertising cookies and email. Find ad personalization controls and request help with your data.",
);
export default function Page() {
  return (
    <LegalPage
      page={page}
      intro="You can use Cane’s Calc without an account. Learn what meal links reveal, how advertising cookies work and how to manage your privacy choices."
    >
      <h2 id="meal-links">Meal links and browser history</h2>
      <p>
        The <Link href="/#calculator">meal calculator</Link> writes selected
        item identifiers and quantities into the page address. This lets you
        reload a meal or open it on another device. Anyone with the link can see
        those selections.
      </p>
      <div className="info-note">
        <h3>What does a shared link reveal?</h3>
        <p>
          For example, <code>?chicken-finger=3</code> represents three chicken
          fingers. The copy button builds a link from your current meal. It
          leaves out the comparison baseline and search text.
        </p>
      </div>
      <p>
        Opening a meal link can include the selections in a request to the site.
        They may also appear in browser history, synced tabs, bookmarks and
        server logs. Clearing the meal changes the current address. Copies
        already shared or saved elsewhere can remain.
      </p>
      <h2 id="browser">Search, comparisons and clipboard</h2>
      <p>
        Menu searches, allergen filters, comparison baselines, custom price
        edits and question lists run in page memory. These tools don’t create a
        server-side profile. Reloading the page resets these temporary choices.
        A meal encoded in the address can still be restored.
      </p>
      <p>
        The calculator does not use cookies or persistent browser storage to
        save a meal. Advertising services may use cookies for other purposes, as
        described below.
      </p>
      <p>
        Copy controls write the selected meal link, ordering questions or
        contact address to your clipboard when you use them. Your device may
        retain clipboard history or sync it to other devices.
      </p>
      <h2 id="advertising">Google AdSense and advertising cookies</h2>
      <p>
        We use Google AdSense and may earn revenue from ads. When your browser
        loads Google’s advertising code, Google may receive your IP address,
        browser and device details, and the page address. That address can
        include the meal selections described above.
      </p>
      <p>
        Google and other third-party advertising vendors may use cookies, web
        beacons and similar identifiers to deliver ads, measure performance,
        limit repeated ads and detect fraud. Depending on your choices and
        location, Google and its partners may personalize ads based on earlier
        visits to this site or other websites.
      </p>
      <p>
        Read{" "}
        <a href="https://policies.google.com/technologies/partner-sites">
          how Google uses data on partner sites
        </a>{" "}
        and review{" "}
        <a href="https://support.google.com/adsense/answer/94149">
          Google’s certified ad networks
        </a>
        . The networks involved can vary by ad and location.
      </p>
      <div className="info-note">
        <h3>How to change your ad choices</h3>
        <ul>
          <li>
            If a consent message appears, use its controls to choose which
            purposes and vendors you allow. Where available, reopen privacy
            settings to change or withdraw consent.
          </li>
          <li>
            Use{" "}
            <a href="https://adssettings.google.com/">Google Ads Settings</a> to
            manage personalized ads, or{" "}
            <a href="https://optout.aboutads.info/">WebChoices</a> to opt out of
            interest-based advertising from participating companies.
          </li>
          <li>
            You can block or delete cookies in your browser. Clearing cookies
            may reset saved choices. Turning off personalization can still leave
            ads based on the page you are reading.
          </li>
        </ul>
      </div>
      <p>
        For questions about this site’s use of advertising,{" "}
        <Link href="/contact-us#requests">send a privacy request</Link>.
      </p>
      <h2 id="technical">Website requests and service providers</h2>
      <p>
        When you visit, the web server and hosting infrastructure receive
        technical information such as your IP address, requested URL, request
        time and browser information. Providers may log requests to deliver
        pages, diagnose errors and protect the service from abuse.
      </p>
      <p>
        Hosting and email providers may process information in other countries.
        We may disclose information as required by law or to protect the site
        and its users. Restaurant, ordering and reference websites have their
        own privacy policies.
      </p>
      <h2 id="email">Messages and retention</h2>
      <p>
        Choosing a topic on the{" "}
        <Link href="/contact-us#email">contact page</Link> prepares an email
        draft. Opening a draft does not send us a message. If you send it, we
        receive your email address, any display name, the message and any
        attachments you include.
      </p>
      <p>
        We use correspondence to answer questions, investigate errors and handle
        requests. Messages may remain in the support mailbox for follow-up or
        recordkeeping. Retention of technical logs and backup copies depends on
        the provider’s settings. We cannot promise a single deletion date across
        these systems.
      </p>
      <p>
        Please avoid sending sensitive information. No internet transmission or
        storage system can guarantee complete security.
      </p>
      <h2 id="choices">Your choices and privacy requests</h2>
      <ul>
        <li>
          To share a blank calculator, use{" "}
          <Link href="/#calculator">the calculator homepage</Link> without item
          parameters.
        </li>
        <li>
          On a shared device, review browser history and copied links separately
          from clearing the current order.
        </li>
        <li>
          To ask about access, correction or deletion, email{" "}
          <a href={"mailto:" + contactEmail}>{contactEmail}</a>. Identify the
          relevant message by date or subject. We may need enough information to
          verify the request.
        </li>
      </ul>
      <p>
        Available rights depend on where you live. For a restaurant account,
        payment or delivery record, contact the service that handled the order.
      </p>
      <h2 id="children">Children’s privacy</h2>
      <p>
        This general-audience site is not directed to children under 13. We do
        not knowingly collect personal information from children under 13. If
        you believe a child has sent personal details,{" "}
        <Link href="/contact-us#requests">contact us</Link> so we can review the
        message and address deletion as appropriate.
      </p>
      <h2 id="updates">Policy updates</h2>
      <p>
        Changes will appear on this page with a revised date. The{" "}
        <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>{" "}
        describe how the site and its tools may be used.
      </p>
    </LegalPage>
  );
}
