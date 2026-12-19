"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Search } from "lucide-react";
import type { Faq, FaqCategory } from "@/content/faq";

type FaqBrowserProps = { faqs: Faq[]; categories: FaqCategory[] };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function FaqBrowser({ faqs, categories }: FaqBrowserProps) {
  const [query, setQuery] = useState("");
  const inputId = useId();
  const q = query.trim().toLowerCase();
  const matches = (f: Faq) => !q || f.q.toLowerCase().includes(q) || f.a.some((p) => p.toLowerCase().includes(q));
  const visible = faqs.filter(matches);

  return (
    <div className="grid gap-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <label htmlFor={inputId} className="text-[0.9375rem] font-[500]">
          Search the questions
        </label>
        <div className="relative mt-2">
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-[var(--ink-3)]" />
          <input
            id={inputId}
            type="search"
            className="input pl-11"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="For example, forwarding"
            autoComplete="off"
          />
        </div>
        <p className="mt-2 text-[0.875rem] text-[var(--ink-3)]" aria-live="polite">
          {q ? `${visible.length} ${visible.length === 1 ? "question" : "questions"} found` : `${faqs.length} questions`}
        </p>
        <nav aria-label="FAQ topics" className="mt-8 -ml-3 max-lg:hidden">
          <p className="mb-2 pl-3 text-[0.875rem] font-[600] text-[var(--ink-3)]">Topics</p>
          <ul className="grid gap-0.5">
            {categories.map((c) => (
              <li key={c}>
                <a
                  href={`#${slug(c)}`}
                  className="flex min-h-10 items-center rounded-[var(--r-s)] px-3 text-[var(--ink-2)] no-underline transition-colors hover:bg-[var(--mist)] hover:text-[var(--ink)]"
                >
                  {c}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div>
        {categories.map((c) => {
          const items = visible.filter((f) => f.category === c);
          if (items.length === 0) return null;
          return (
            <section key={c} id={slug(c)} aria-labelledby={`${slug(c)}-h`} className="scroll-mt-24 pb-12 last:pb-0">
              <h2 id={`${slug(c)}-h`} className="h3 mb-4">
                {c}
              </h2>
              <div className="faq-list">
                {items.map((item) => (
                  <details key={item.id} id={item.id} className="faq-item" open={q ? true : undefined}>
                    <summary>
                      <span className="faq-q">{item.q}</span>
                      <span className="faq-icon" aria-hidden="true" />
                    </summary>
                    <div className="faq-answer">
                      {item.a.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          );
        })}
        {visible.length === 0 ? (
          <div className="rounded-[var(--r-m)] bg-[var(--mist)] p-6">
            <p className="h4">No questions match &ldquo;{query}&rdquo;.</p>
            <p className="mt-2 text-[var(--ink-2)]">
              Try a different word, or{" "}
              <Link href="/contact" className="text-link">
                ask us directly
              </Link>
              .
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
