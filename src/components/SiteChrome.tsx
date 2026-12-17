import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navigation } from "./Navigation";

function Brand() {
  return (
    <Link prefetch={false} href="/" className="wordmark">
      <Image unoptimized src="/brand.svg" alt="" width={40} height={40} />
      <span>
        Cane’s<span>Calc</span>
      </span>
    </Link>
  );
}
export function SiteHeader() {
  return (
    <header className="mast">
      <a className="skip-main" href="#main">
        Skip to content
      </a>
      <div className="wrap">
        <Brand />
        <Navigation />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-end">
      <div className="wrap">
        <div>
          <Brand />
          <p>
            An independent calculator for Raising Cane’s orders. We have no
            affiliation with Raising Cane’s.
          </p>
          <a href="https://www.raisingcanes.com/allergens/">
            Official nutrition guide <ArrowUpRight size={15} />
          </a>
        </div>
        <nav aria-label="Calculator links">
          <strong>Plan an order</strong>
          <Link prefetch={false} href="/#calculator">
            Meal builder
          </Link>
          <Link prefetch={false} href="/#table">
            Nutrition table
          </Link>
          <Link prefetch={false} href="/raising-canes-menu">
            Menu &amp; prices
          </Link>
          <Link prefetch={false} href="/allergen-menu">
            Allergen menu
          </Link>
          <Link prefetch={false} href="/gluten-free-menu">
            Gluten-free guide
          </Link>
        </nav>
        <nav aria-label="Guides and help">
          <strong>Learn more</strong>
          <Link prefetch={false} href="/blog">
            All guides
          </Link>
          <Link prefetch={false} href="/combo-comparison">
            Compare combos
          </Link>
          <Link prefetch={false} href="/about-us">
            Our methodology
          </Link>
          <Link prefetch={false} href="/contact-us">
            Report a correction
          </Link>
        </nav>
        <nav aria-label="Legal">
          <strong>Site information</strong>
          <Link prefetch={false} href="/privacy-policy">
            Privacy Policy
          </Link>
          <Link prefetch={false} href="/privacy-policy#advertising">
            Ads &amp; cookies
          </Link>
          <Link prefetch={false} href="/terms-and-conditions">
            Terms
          </Link>
          <Link prefetch={false} href="/disclaimer">
            Disclaimer
          </Link>
        </nav>
      </div>
    </footer>
  );
}
