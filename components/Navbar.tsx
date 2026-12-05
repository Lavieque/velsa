"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { profile, type Content, type Locale } from "@/lib/content";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { RotatingTagline } from "./RotatingTagline";

/**
 * Where each name in the menu goes.
 *
 * Services and products have no index page of their own any more: both
 * bands live on the home page, so the menu scrolls the reader to the band
 * rather than loading a page that would show the same ring again. The
 * detail pages are untouched — the cards in the band still link to them.
 */
const hrefByKey = {
  services: { pathname: "/", hash: "services" },
  projects: "/projects",
  products: { pathname: "/", hash: "products" },
  about: "/about",
  contact: "/contact",
} as const satisfies Record<
  Content["nav"][number]["key"],
  string | { pathname: "/"; hash: string }
>;

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/**
 * A floating bar rather than a full-width band.
 *
 * The header sits over the terrain in the hero, and a band edge to edge cuts
 * the first screen in two before the reader has read a word of it. A pill
 * leaves the artwork whole and reads as an instrument on top of the page.
 *
 * It tightens on scroll instead of appearing: the surface goes opaque and
 * the padding closes, so the bar is the same object throughout and never
 * drops in from nowhere over content the reader is already reading.
 */
export function Navbar({
  locale,
  nav,
  ctaLabel,
  taglines,
  ui,
}: {
  locale: Locale;
  nav: Content["nav"];
  ctaLabel: string;
  /** Phrases for the typed line beside the wordmark. */
  taglines: string[];
  ui: { openMenu: string; closeMenu: string; switchLanguage: string };
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Reads the live scroll position without a mount effect, so the header is
  // already solid when the page is loaded part-way down.
  const solid = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 24,
    () => false,
  );

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Escape closes the menu, as expected of a modal overlay.
  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Reports how far down the page the reader is. Driven by the scroll
          position in CSS, so it costs nothing and cannot drift out of sync.
          It stays on the viewport edge rather than on the pill: a progress
          line reports the page, not the bar. */}
      <span aria-hidden className="scroll-progress !top-0 !bottom-auto" />

      <div
        className={`shell transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          solid ? "pt-3" : "pt-6"
        }`}
      >
        <nav
          className={`flex items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-colors duration-500 sm:px-5 ${
            solid || menuOpen
              ? "border-line bg-ink/85 backdrop-blur-md"
              : "border-line/60 bg-ink/40 backdrop-blur-sm"
          }`}
        >
          <Link
            href="/"
            className="shrink-0 font-display text-lg tracking-tight text-parchment"
          >
            {profile.brandShort}
            <span className="text-amber">.</span>
          </Link>

          {/* The typed line sits in the middle of the bar, not beside the
              wordmark. Against the wordmark it read as a strapline on the
              name; in the middle it reads as what it is — the bar saying
              what the studio is doing. */}
          <RotatingTagline
            phrases={taglines}
            className="label hidden min-w-0 flex-1 justify-center text-center text-parchment-dim lg:flex"
          />

          <div className="flex shrink-0 items-center gap-3">
            <LocaleSwitcher locale={locale} label={ui.switchLanguage} />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? ui.closeMenu : ui.openMenu}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-parchment transition-colors hover:border-amber hover:text-amber"
            >
              {menuOpen ? (
                <X aria-hidden className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu aria-hidden className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="menu-sheet mt-3 rounded-3xl border border-line bg-ink/95 backdrop-blur-md">
            <div className="px-6 pb-7 pt-3">
              <ul className="flex flex-col divide-y divide-line sm:grid sm:grid-cols-2 sm:gap-x-10 sm:divide-y-0">
                {nav.map((link) => (
                  <li key={link.key}>
                    <Link
                      href={hrefByKey[link.key]}
                      onClick={() => setMenuOpen(false)}
                      aria-current={
                        typeof hrefByKey[link.key] === "string" &&
                        pathname === hrefByKey[link.key]
                          ? "page"
                          : undefined
                      }
                      className="group flex items-baseline gap-3 py-3 font-display text-2xl leading-tight tracking-[-0.03em] text-parchment transition-colors hover:text-amber-soft aria-[current=page]:text-amber-soft sm:border-b sm:border-line sm:py-4 sm:text-3xl"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="btn-glow mt-6 inline-flex rounded-full bg-amber px-6 py-3 text-sm font-medium text-ink"
              >
                {ctaLabel}
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
