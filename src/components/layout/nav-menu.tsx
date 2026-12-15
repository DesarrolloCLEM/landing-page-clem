"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { ExternalLink } from "@/components/ui";
import type { NavGroup, NavItem, NavLink } from "@/config/navigation";
import { cn } from "@/lib/cn";
import { isActivePath } from "@/lib/is-active-path";

// Client island: submenus need aria-expanded, Escape and click-outside handling,
// which hover/focus-within CSS alone cannot provide accessibly.

// Above this many children the submenu panel switches to columns with its own scroll.
const MANY_CHILDREN = 10;

const topLinkClassName =
  "inline-flex min-h-11 items-center gap-1 rounded-full px-3 font-heading text-[0.95rem] font-bold text-navy transition-colors hover:bg-brand-50 hover:text-primary";

function SubmenuLink({
  link,
  isCurrent,
  onNavigate,
  compact = false,
}: {
  link: NavLink;
  isCurrent: boolean;
  onNavigate: () => void;
  compact?: boolean;
}) {
  const className = cn(
    "block rounded-lg px-3 text-sm font-semibold text-ink transition-colors hover:bg-brand-50 hover:text-primary",
    compact ? "py-1.5" : "py-2.5",
  );

  if (link.external) {
    return (
      <ExternalLink href={link.href} className={className} onClick={onNavigate}>
        {link.label}
      </ExternalLink>
    );
  }

  return (
    <Link
      href={link.href}
      aria-current={isCurrent ? "page" : undefined}
      className={cn(className, isCurrent && "bg-brand-50 text-primary")}
      onClick={onNavigate}
    >
      {link.label}
    </Link>
  );
}

/**
 * Several services can share one destination, so only the first link that matches the
 * page is marked as current (a single `aria-current="page"` per panel).
 */
function findCurrentLink(item: NavItem, pathname: string): NavLink | undefined {
  const links = [...(item.groups?.flatMap((group) => group.links) ?? []), ...(item.children ?? [])];
  return links.find((link) => !link.external && link.href.split("#")[0] === pathname);
}

function GroupsPanel({
  groups,
  footer,
  current,
  onNavigate,
}: {
  groups: NavGroup[];
  footer: NavLink[];
  current: NavLink | undefined;
  onNavigate: () => void;
}) {
  return (
    <div className="flex max-h-[calc(100svh-9rem)] flex-col rounded-card border border-border bg-white shadow-card-hover">
      <ul className="min-h-0 flex-1 columns-3 gap-x-4 overflow-y-auto overscroll-contain p-3 2xl:columns-4">
        {groups.map((group) => (
          <li key={group.id} className="mb-4 break-inside-avoid">
            <p
              id={`${group.id}-title`}
              className="px-3 py-1 font-heading text-sm font-bold text-navy"
            >
              {group.label}
            </p>
            <ul aria-labelledby={`${group.id}-title`} className="flex flex-col">
              {group.links.map((link) => (
                <li key={link.label}>
                  <SubmenuLink
                    link={link}
                    isCurrent={link === current}
                    onNavigate={onNavigate}
                    compact
                  />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <ul className="flex shrink-0 flex-wrap gap-x-2 border-t border-border p-2">
        {footer.map((link) => (
          <li key={link.href}>
            <SubmenuLink link={link} isCurrent={link === current} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NavMenu({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (openIndex === null) return;

    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpenIndex(null);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      buttonRefs.current[openIndex ?? -1]?.focus();
      setOpenIndex(null);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openIndex]);

  const close = () => setOpenIndex(null);

  return (
    <nav ref={navRef} aria-label="Menú principal" className="hidden xl:block">
      <ul className="flex items-center gap-0.5">
        {items.map((item, index) => {
          const isActive = isActivePath(pathname, item.href);

          if (!item.children) {
            const isCurrent = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(topLinkClassName, isActive && "text-primary")}
                >
                  {item.label}
                </Link>
              </li>
            );
          }

          const isOpen = openIndex === index;
          const panelId = `submenu-${index}`;
          const hasManyChildren = item.children.length > MANY_CHILDREN;
          const hasGroups = Boolean(item.groups?.length);
          const current = findCurrentLink(item, pathname);
          return (
            <li
              key={item.href}
              // With groups the panel anchors to the (sticky) header to be centered under it,
              // so the item grows its hover area down to the panel instead of being `relative`.
              className={hasGroups ? "-my-6 py-6" : "relative"}
              onMouseEnter={() => setOpenIndex(index)}
              onMouseLeave={close}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) close();
              }}
            >
              <button
                ref={(node) => {
                  buttonRefs.current[index] = node;
                }}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className={cn(topLinkClassName, isActive && "text-primary")}
              >
                {item.label}
                <ChevronDown
                  aria-hidden="true"
                  className={cn("size-4 transition-transform", isOpen && "rotate-180")}
                />
              </button>
              <div
                id={panelId}
                hidden={!isOpen}
                className={cn(
                  "absolute top-full z-50 pt-2",
                  hasGroups
                    ? "left-1/2 w-[min(72rem,calc(100vw-3rem))] -translate-x-1/2"
                    : cn("left-0", hasManyChildren ? "w-[32rem] 2xl:w-[46rem]" : "w-72"),
                )}
              >
                {item.groups && hasGroups ? (
                  <GroupsPanel
                    groups={item.groups}
                    footer={item.children}
                    current={current}
                    onNavigate={close}
                  />
                ) : (
                  <ul
                    className={cn(
                      "rounded-card border border-border bg-white p-2 shadow-card-hover",
                      hasManyChildren
                        ? "grid max-h-[calc(100svh-9rem)] grid-cols-2 content-start gap-0.5 overflow-y-auto overscroll-contain 2xl:grid-cols-3"
                        : "flex flex-col gap-0.5",
                    )}
                  >
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <SubmenuLink
                          link={child}
                          isCurrent={child === current}
                          onNavigate={close}
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
