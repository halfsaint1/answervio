import type { ReactNode } from "react";
import { TriangleAlert } from "lucide-react";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <section
        className="border-b border-[var(--line)] bg-[linear-gradient(to_bottom,#fff_0%,#fff_45%,var(--mist)_100%)]"
        aria-labelledby="page-heading"
      >
        <div className="wrap pt-10 pb-12 md:pt-16 md:pb-16">
          <p className="eyebrow mb-4">Legal</p>
          <h1 id="page-heading" className="page-title">
            {title}
          </h1>
          <p className="mt-4 text-[var(--ink-3)]">Draft last updated {updated}</p>
        </div>
      </section>
      <div className="wrap section-tight">
        <div className="mx-auto max-w-[72ch]">
          <div role="note" className="flex gap-3 rounded-[var(--r-m)] border border-[#f0d9a8] bg-[#fdf6e7] p-5">
            <TriangleAlert aria-hidden="true" className="mt-0.5 h-5 w-5 flex-none text-[#8a5a00]" />
            <div>
              <p className="font-[600]">Draft for legal review</p>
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
  return <mark className="rounded-[4px] bg-[#fbe8bf] px-1 text-[var(--ink)]">[{children}]</mark>;
}
