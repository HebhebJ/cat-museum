"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { NavLink } from "@/lib/site-data";

type NavLinkListProps = {
  links: NavLink[];
  onNavigate?: () => void;
  variant?: "desktop" | "mobile";
};

export function NavLinkList({ links, onNavigate, variant = "desktop" }: NavLinkListProps) {
  const pathname = usePathname();

  return (
    <ul className={variant === "desktop" ? "hidden items-center gap-2 lg:flex" : "flex flex-col gap-2"}>
      {links.map((link) => {
        const isActive = pathname === link.href;

        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              onClick={onNavigate}
              className={
                variant === "desktop"
                  ? [
                      "inline-flex rounded-full px-4 py-2 text-sm font-medium transition",
                      isActive
                        ? "bg-[color:var(--surface-ink)] text-[color:var(--surface-strong)] shadow-sm"
                        : "text-[color:var(--muted-strong)] hover:bg-white/70 hover:text-[color:var(--foreground)]",
                    ].join(" ")
                  : [
                      "flex flex-col rounded-3xl border px-4 py-3 transition",
                      isActive
                        ? "border-[color:var(--accent-strong)] bg-[color:var(--accent-soft)] shadow-sm"
                        : "border-[color:var(--line)] bg-white/70 hover:border-[color:var(--line-strong)] hover:bg-white",
                    ].join(" ")
              }
            >
              <span
                className={
                  [
                    "text-base lg:text-sm",
                    variant === "mobile" ? "font-semibold" : "font-medium",
                    isActive ? "text-[color:var(--foreground)]" : "text-[color:var(--foreground)]",
                  ].join(" ")
                }
              >
                {link.label}
              </span>
              {variant === "mobile" && link.description ? (
                <span className={isActive ? "mt-1 text-sm text-[color:var(--muted-strong)]" : "mt-1 text-sm text-[color:var(--muted)]"}>{link.description}</span>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
