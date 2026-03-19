"use client";

import { useEffect, useRef, useState } from "react";

import type { NavLink } from "@/lib/site-data";
import { NavLinkList } from "./NavLinkList";

type MobileNavProps = {
  links: NavLink[];
};

export function MobileNav({ links }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const shouldRestoreFocusRef = useRef(false);

  useEffect(() => {
    if (!open) {
      if (shouldRestoreFocusRef.current) {
        triggerRef.current?.focus();
        shouldRestoreFocusRef.current = false;
      }
      return;
    }

    const focusTarget = panelRef.current?.querySelector<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    focusTarget?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        shouldRestoreFocusRef.current = true;
        setOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;

      if (
        panelRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      ) {
        return;
      }

      shouldRestoreFocusRef.current = true;
      setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [open]);

  const toggleMenu = () => {
    if (open) {
      shouldRestoreFocusRef.current = true;
    }

    setOpen((value) => !value);
  };

  const handleNavigate = () => {
    shouldRestoreFocusRef.current = true;
    setOpen(false);
  };

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={toggleMenu}
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--line-strong)] bg-white/80 px-4 text-sm font-semibold text-[color:var(--foreground)] shadow-sm"
      >
        {open ? "Close" : "Menu"}
      </button>

      {open ? (
        <div
          ref={panelRef}
          id="mobile-navigation"
          className="absolute inset-x-0 top-[calc(100%+0.85rem)] z-20 mx-auto w-[min(calc(100vw-1rem),var(--container))] rounded-[2rem] border border-[color:var(--line)] bg-[color:var(--surface-strong)] p-4 shadow-[var(--shadow)]"
        >
          <NavLinkList links={links} variant="mobile" onNavigate={handleNavigate} />
        </div>
      ) : null}
    </div>
  );
}
