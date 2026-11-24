import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { CONTACT_EMAIL, footerNav, site } from "@/content/site";

const isExternal = (href: string) => /^https?:\/\//.test(href);

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-night">
      <div className="wrap grid gap-12 pt-16 pb-10 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div className="max-w-sm">
          <Link href="/" aria-label="Answervio home" className="inline-block no-underline">
            <Logo tone="light" />
          </Link>
          <p className="mt-5 text-[0.9688rem] text-[var(--on-night-2)]">{site.description}</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-6 inline-flex min-h-11 items-center gap-2.5 rounded-full border border-[var(--line-night)] px-4 font-[500] no-underline hover:border-[var(--on-night-2)]"
          >
            <Mail aria-hidden="true" className="h-4 w-4 text-[var(--signal)]" />
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {footerNav.map((group) => (
            <nav key={group.heading} aria-label={group.heading}>
              <h2 className="eyebrow">{group.heading}</h2>
              <ul className="mt-3 space-y-0.5">
                {group.items.map((item) => (
                  <li key={item.href + item.label}>
                    {isExternal(item.href) ? (
                      <a href={item.href} className="inline-flex min-h-10 items-center text-[0.9688rem] text-[var(--on-night)] no-underline hover:underline">
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href} className="inline-flex min-h-10 items-center text-[0.9688rem] text-[var(--on-night)] no-underline hover:underline">
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="wrap">
        <div className="flex flex-col gap-2 border-t border-[var(--line-night)] py-6 text-[0.875rem] text-[var(--on-night-2)] sm:flex-row sm:justify-between">
          <p>© {year} Answervio. All rights reserved.</p>
          <p>Answervio is not an emergency service. In an emergency, call 999.</p>
        </div>
      </div>
    </footer>
  );
}
