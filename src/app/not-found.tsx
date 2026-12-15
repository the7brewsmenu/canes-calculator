import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
export const metadata = {
  title: "Page not found | Cane’s Calc",
  robots: { index: false, follow: true },
};
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap guide-page">
        <header className="page-head">
          <div>
            <p className="eyebrow">
              <span className="checks" />
              404
            </p>
            <h1>Page not found</h1>
            <p>
              This address may be outdated. Start a meal, browse the menu or
              find a guide below.
            </p>
          </div>
        </header>
        <nav className="jump-links" aria-label="Find a page">
          <Link href="/#calculator">Meal calculator</Link>
          <Link href="/raising-canes-menu">Menu and prices</Link>
          <Link href="/allergen-menu">Allergens</Link>
          <Link href="/blog">All guides</Link>
          <Link href="/contact-us">Report a broken link</Link>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
