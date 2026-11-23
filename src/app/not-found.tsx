import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { primaryNav } from "@/content/site";

export default function NotFound() {
  return (
    <section className="on-petrol" aria-labelledby="nf-heading">
      <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <p className="tabular text-[var(--on-petrol-2)]">Error 404</p>
          <h1
            id="nf-heading"
            className="mt-3 max-w-[14ch] text-[clamp(2.4rem,1.5rem+3.8vw,4.5rem)] leading-[0.98] font-[760] [font-variation-settings:'wdth'_74]"
          >
            This page didn&rsquo;t pick up.
          </h1>
          <p className="lead mt-6 max-w-[40ch] text-[var(--on-petrol-2)]">
            The address may be mistyped, or the page has moved. Try one of these instead.
          </p>
          <div className="mt-8">
            <ButtonLink href="/" arrow>
              Go to the homepage
            </ButtonLink>
          </div>
        </div>
        <nav aria-label="Popular pages" className="lg:pt-10">
          <ul>
            {[...primaryNav, { label: "Contact", href: "/contact" }].map((item) => (
              <li key={item.href} className="border-b border-[var(--rule-on-petrol)]">
                <Link href={item.href} className="flex min-h-14 items-center text-[1.25rem] font-[650] no-underline hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
