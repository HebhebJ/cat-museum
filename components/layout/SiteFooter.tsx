import Link from "next/link";

import { footerColumns, siteTitle } from "@/lib/site-data";
import { PageShell } from "./PageShell";

export function SiteFooter() {
  return (
    <footer className="border-t border-[color:var(--line)] bg-[rgba(33,24,19,0.95)] text-[color:#f5ecdf]">
      <PageShell className="grid gap-10 py-14 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div className="space-y-5">
          <span className="eyebrow border-white/15 bg-white/5 text-[color:#dbcab8]">Museum closing note</span>
          <div className="space-y-3">
            <h2 className="section-title text-[color:#fff6ea]">{siteTitle} turns curiosity into a curated walk.</h2>
            <p className="max-w-2xl text-base leading-8 text-[color:#cfbfaf]">
              Built as a warm, editorial-first digital museum: part exhibition, part field guide, fully devoted to the strange dignity of cats.
            </p>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {footerColumns.map((column) => (
            <div key={column.heading} className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:#dbcab8]">{column.heading}</h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-base text-[color:#f6ede0] transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 text-sm text-[color:#b7a696] lg:col-span-2 lg:flex lg:items-center lg:justify-between">
          <p>Open daily online. Quiet rooms, generous spacing, no velvet rope required.</p>
          <p>Now showing a polished first edition of the museum experience.</p>
        </div>
      </PageShell>
    </footer>
  );
}
