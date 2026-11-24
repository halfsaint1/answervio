import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { primaryNav } from "@/content/site";

export default function NotFound() {
  return (
    <section className="bg-[linear-gradient(to_bottom,#fff_0%,var(--mist)_100%)]" aria-labelledby="nf-heading">
      <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">Error 404</p>
          <h1 id="nf-heading" className="page-title mt-4 max-w-[14ch]">
            This page didn&rsquo;t pick up.
          </h1>
          <p className="lead mt-6 max-w-[40ch]">The address may be mistyped, or the page has moved. Try one of these instead.</p>
          <div className="mt-8">
            <ButtonLink href="/" arrow>
              Go to the homepage
            </ButtonLink>
          </div>
        </div>
        <nav aria-label="Popular pages" className="card p-2 shadow-[var(--shadow-card)]">
          <ul>
            {[...primaryNav, { label: "Contact", href: "/contact" }].map((item) => (
              <li key={item.href} className="border-b border-[var(--line)] last:border-b-0">
                <Link
                  href={item.href}
                  className="flex min-h-14 items-center justify-between rounded-[var(--r-s)] px-4 text-[1.125rem] font-[600] no-underline transition-colors hover:bg-[var(--mist)]"
                >
                  {item.label}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 text-[var(--ink-3)]" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
