import type { ReactNode } from "react";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <section
        className="border-b border-[var(--line)] bg-[var(--bg)]"
        aria-labelledby="page-heading"
      >
        <div className="wrap pt-10 pb-12 md:pt-16 md:pb-14">
          <h1 id="page-heading" className="page-title">
            {title}
          </h1>
          <p className="mt-3 text-[var(--ink-3)]">Last updated {updated}</p>
        </div>
      </section>
      <div className="wrap section-tight">
        <div className="mx-auto max-w-[72ch]">
          <div className="prose-legal">{children}</div>
        </div>
      </div>
    </>
  );
}
