"use client";
import Link from "next/link";
import { Menu, X, ArrowLeftRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const links = [
  ["/", "Calculator"],
  ["/raising-canes-menu", "Menu & prices"],
  ["/#table", "Nutrition facts"],
  ["/allergen-menu", "Allergens"],
  ["/blog", "Guides"],
];
export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <div
      className="top-actions"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        className="menu-toggle"
        ref={trigger}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="navigation"
      >
        {open ? <X /> : <Menu />} Menu
      </button>
      <nav id="navigation" aria-label="Main" data-open={open}>
        {links.map(([href, label]) =>
          pathname === "/" && (href === "/" || href === "/#table") ? (
            <a
              key={href}
              href={href === "/" ? "#calculator" : "#table"}
              aria-current={href === "/" ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ) : (
            <Link
              prefetch={false}
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ),
        )}
        <Link
          prefetch={false}
          className="nav-compare hidden"
          href="/combo-comparison"
          onClick={() => setOpen(false)}
        >
          Compare combos
        </Link>
      </nav>
      <Link
        prefetch={false}
        href="/combo-comparison"
        className="compare-link"
        onClick={() => setOpen(false)}
      >
        <ArrowLeftRight size={17} /> Compare combos
      </Link>
    </div>
  );
}
