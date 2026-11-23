import type { ReactNode } from "react";
import { TriangleAlert } from "lucide-react";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <section className="on-petrol" aria-labelledby="page-heading">
        <div className="wrap pt-10 pb-12 md:pt-14 md:pb-16">
          <h1
            id="page-heading"
            className="text-[clamp(2.2rem,1.5rem+3vw,3.75rem)] leading-[1] font-[760] tracking-[-0.02em] [font-variation-settings:'wdth'_74]"
          >
            {title}
          </h1>
          <p className="mt-4 text-[var(--on-petrol-2)]">Draft last updated {updated}</p>
        </div>
      </section>
      <div className="wrap section-tight">
        <div className="mx-auto max-w-[72ch]">
          <div role="note" className="flex gap-3 rounded-[var(--radius-m)] border-2 border-[var(--signal)] bg-[var(--signal-tint)] p-5">
            <TriangleAlert aria-hidden="true" className="mt-0.5 h-5 w-5 flex-none" />
            <div>
              <p className="font-[680]">Draft for legal review</p>
              <p className="mt-1 text-[0.9688rem] text-[var(--ink-2)]">
                This page is a working draft and hasn&rsquo;t been reviewed by a lawyer. Highlighted items in square brackets need
                Answervio&rsquo;s company details before it is relied on.
              </p>
            </div>
          </div>
          <div className="prose-legal mt-10">{children}</div>
        </div>
      </div>
    </>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return <mark className="rounded-[3px] bg-[var(--signal-tint)] px-1 text-[var(--ink)]">[{children}]</mark>;
}
