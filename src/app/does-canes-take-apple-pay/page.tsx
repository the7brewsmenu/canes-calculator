import Link from "next/link";
import { Article, articleMetadata } from "@/components/Guide";

const slug = "does-canes-take-apple-pay";
export const metadata = articleMetadata(
  slug,
  "Does Cane’s Take Apple Pay? Counter, Drive-Thru and App",
);

export default function Payment() {
  return (
    <Article
      slug={slug}
      intro="You can use Apple Pay where the restaurant accepts contactless payments with your card or the online checkout offers Apple Pay. Availability can vary by location and ordering method."
    >
      <h2>What determines whether Apple Pay works?</h2>
      <p>
        A card that works at a restaurant may still require a physical swipe,
        insert or tap. To use Apple Pay in person, check for contactless
        acceptance at the terminal you’ll use. For an online order,{" "}
        <a href="https://www.raisingcanes.com/terms-of-sale/">
          Cane’s digital ordering terms
        </a>{" "}
        tie payment to the options offered at checkout.
      </p>
      <h2>How to check before you order</h2>
      <ul>
        <li>
          <strong>At the counter.</strong> Look for a contactless or Apple Pay
          symbol and ask whether tap payments are available.
        </li>
        <li>
          <strong>In the drive-thru.</strong> Ask at the speaker whether the
          window has a contactless reader you can reach.
        </li>
        <li>
          <strong>In the app.</strong> Select your restaurant and check the
          payment methods on the final checkout screen. A saved card and an
          Apple Pay button are separate options.
        </li>
      </ul>
      <h2>What if the option is missing?</h2>
      <p>
        Use a payment method shown at checkout or ask the restaurant which cards
        it accepts. If you plan to bring only a phone, call the{" "}
        <a href="https://locations.raisingcanes.com/">specific location</a>{" "}
        first.
      </p>
      <p>
        See{" "}
        <a href="https://support.apple.com/en-us/102626">
          Apple’s payment instructions
        </a>{" "}
        for supported readers and app checkout. Check{" "}
        <Link href="/raising-canes-menu">example menu prices</Link> and{" "}
        <Link href="/is-raising-canes-open-on-sundays">Sunday hours</Link>{" "}
        before you visit.
      </p>
      <h2>Can I use a phone for pickup or delivery?</h2>
      <p>
        For a prepaid pickup, the relevant screen is the checkout where you
        placed the order. A delivery marketplace may offer a different set of
        payment options from Cane’s own app. Check which merchant is taking
        payment before assuming the same method will work next time.
      </p>
      <h2>How to check whether a tap went through</h2>
      <p>
        Apple describes a checkmark and a Done message after a successful
        payment. If the register still shows a balance, ask the cashier to check
        the transaction before tapping again. For an app order, look for an
        order confirmation and the correct pickup address.
      </p>
      <h2 id="pay-in-person">How to pay with an iPhone or Apple Watch</h2>
      <p>
        Once the cashier confirms contactless payment, check the amount on the
        reader and choose the card you want to use. The steps depend on your
        device.
      </p>
      <ol>
        <li>
          <strong>iPhone with Face ID.</strong> Double-click the side button.
          Authenticate with Face ID or your passcode. To switch cards, tap the
          current card and choose another one before you pay.
        </li>
        <li>
          <strong>iPhone with Touch ID.</strong> Double-click the Home button.
          Follow the authentication prompt, then hold the top of the phone near
          the reader.
        </li>
        <li>
          <strong>Apple Watch.</strong> Double-click the side button, scroll to
          the card you want and bring the watch display close to the reader.
          Apple describes a tap and a beep when the payment completes.
        </li>
      </ol>
      <p>
        At a drive-thru, ask whether the reader can be brought within reach so
        you can keep your device in hand. If the reader is fixed inside, ask
        about another checkout option before handing over a device.
      </p>
      <h2 id="payment-help">Missing button, unread tap or declined card?</h2>
      <p>
        These issues happen at different stages. The last thing you saw on the
        screen helps narrow down who can answer your question.
      </p>
      <dl className="guide-answers">
        <dt>Apple Pay never appeared at online checkout</dt>
        <dd>
          Check the payment choices for that exact cart and pickup location. A
          card saved in your Cane’s account can appear even if the checkout has
          no Apple Pay button.
        </dd>
        <dt>The terminal did not react to the phone</dt>
        <dd>
          Ask whether the cashier has started the card transaction and where the
          contactless sensor is. If the reader is unavailable, use another
          accepted method.
        </dd>
        <dt>The terminal displayed a decline</dt>
        <dd>
          Confirm that you selected the intended card. For an explanation,{" "}
          <a href="https://support.apple.com/en-us/120002">
            Apple directs cardholders to their bank or card issuer
          </a>
          . The cashier can check the order’s payment status.
        </dd>
      </dl>
      <h3>Paying for several people</h3>
      <p>
        The <Link href="/raising-canes-menu#estimate">bill splitter</Link>{" "}
        estimates each person’s share. If everyone wants to pay separately, ask
        the cashier before placing a single large order. An equal share in the
        calculator doesn’t guarantee the register can split a transaction across
        several phones.
      </p>
    </Article>
  );
}
