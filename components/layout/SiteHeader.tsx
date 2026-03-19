import Link from "next/link";

import { navigationLinks, siteTitle } from "@/lib/site-data";
import { MobileNav } from "@/components/navigation/MobileNav";
import { NavLinkList } from "@/components/navigation/NavLinkList";
import { PageShell } from "./PageShell";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[color:var(--line)] bg-[rgba(245,241,232,0.9)] pt-[env(safe-area-inset-top)] backdrop-blur-xl">
      <PageShell className="relative flex items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-3 rounded-full pr-4 transition hover:opacity-90">
          <span className="flex size-11 items-center justify-center rounded-full bg-[color:var(--surface-ink)] text-sm font-semibold tracking-[0.2em] text-[color:var(--surface-strong)]">
            CM
          </span>
          <span>
            <span className="block text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--muted)]">
              Digital museum
            </span>
            <span className="block text-lg font-semibold text-[color:var(--foreground)]">{siteTitle}</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-3">
          <NavLinkList links={navigationLinks} />
          <Link href="/about" className="cta-secondary hidden lg:inline-flex">
            About the museum
          </Link>
          <MobileNav links={[...navigationLinks, { href: '/about', label: 'About', description: 'Meet the museum and its curatorial voice' }]} />
        </nav>
      </PageShell>
    </header>
  );
}
