"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";

import type { PortfolioNavLink, PortfolioServiceArea } from "../types";

// Client island: the mega menu needs aria-expanded, Escape and click-outside handling,
// which hover/focus-within CSS alone cannot provide accessibly.

const topLinkClassName =
  "inline-flex min-h-11 items-center gap-1 rounded-full px-3 font-heading text-[0.95rem] font-bold text-navy transition-colors hover:bg-brand-50 hover:text-primary";

const itemClassName =
  "block rounded-md px-2 py-1.5 text-sm text-ink transition-colors hover:bg-brand-50 hover:text-primary";

const PANEL_ID = "portfolio-services-panel";

// The menu lists "Nuestros servicios" after the first two entries.
const ITEMS_BEFORE_SERVICES = 2;

type PortfolioNavMenuProps = {
  items: PortfolioNavLink[];
  areas: PortfolioServiceArea[];
  footerLinks: PortfolioNavLink[];
};

export function PortfolioNavMenu({ items, areas, footerLinks }: PortfolioNavMenuProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      buttonRef.current?.focus();
      setIsOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  // Several services share one destination: only the first match is marked as current.
  const current = [...areas.flatMap((area) => area.links), ...footerLinks].find(
    (link) => link.href.split("#")[0] === pathname,
  );

  const renderLink = (link: PortfolioNavLink) => (
    <Link
      href={link.href}
      aria-current={link === current ? "page" : undefined}
      className={cn(itemClassName, link === current && "bg-brand-50 text-primary")}
      onClick={close}
    >
      {link.label}
    </Link>
  );

  return (
    <nav ref={navRef} aria-label="Menú del portafolio" className="hidden xl:block">
      <ul className="flex items-center gap-0.5">
        {items.slice(0, ITEMS_BEFORE_SERVICES).map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={topLinkClassName}
            >
              {item.label}
            </Link>
          </li>
        ))}

        {/* The panel anchors to the sticky header to stay centered in the window, so the item
            grows its hover area down to the panel instead of being `relative`. */}
        <li
          className="-my-6 py-6"
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={close}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) close();
          }}
        >
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls={PANEL_ID}
            onClick={() => setIsOpen(!isOpen)}
            className={topLinkClassName}
          >
            Nuestros servicios
            <ChevronDown
              aria-hidden="true"
              className={cn("size-4 transition-transform", isOpen && "rotate-180")}
            />
          </button>
          <div
            id={PANEL_ID}
            hidden={!isOpen}
            className="absolute top-full left-1/2 z-50 -translate-x-1/2 pt-2"
          >
            <div className="flex max-h-[calc(100svh-9rem)] w-[min(64rem,calc(100vw-3rem))] flex-col rounded-card border border-border bg-white shadow-card-hover">
              <ul className="min-h-0 flex-1 columns-2 gap-x-8 overflow-y-auto overscroll-contain p-6 lg:columns-3">
                {areas.map((area) => (
                  <li key={area.id} className="mb-5 break-inside-avoid">
                    <p
                      id={`${area.id}-title`}
                      className="px-2 py-1 font-heading text-sm font-bold text-navy"
                    >
                      {area.label}
                    </p>
                    <ul aria-labelledby={`${area.id}-title`} className="mt-1 flex flex-col">
                      {area.links.map((link) => (
                        <li key={link.label}>{renderLink(link)}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>

              <ul className="flex shrink-0 flex-wrap gap-x-4 border-t border-border px-4 py-2">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={link === current ? "page" : undefined}
                      className="block rounded-md px-2 py-2.5 font-heading text-sm font-bold text-navy transition-colors hover:text-primary"
                      onClick={close}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </li>

        {items.slice(ITEMS_BEFORE_SERVICES).map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={topLinkClassName}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
