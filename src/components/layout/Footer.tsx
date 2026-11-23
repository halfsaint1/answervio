import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { CONTACT_EMAIL, footerNav, site } from "@/content/site";

const isExternal = (href: string) => /^https?:\/\//.test(href);

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-petrol">
      <div className="wrap grid gap-12 pt-16 pb-10 md:pt-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)] lg:gap-16">
        <div className="max-w-sm">
          <Link href="/" aria-label="Answervio home" className="inline-block no-underline">
            <Logo />
          </Link>
          <p className="mt-5 text-[var(--on-petrol-2)]">{site.description}</p>
          <p className="mt-6">
            <span className="block text-[0.875rem] text-[var(--on-petrol-2)]">Email</span>
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-[620] underline decoration-[var(--signal)] decoration-2 underline-offset-4">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {footerNav.map((group) => (
            <nav key={group.heading} aria-label={group.heading}>
              <h2 className="text-[0.875rem] font-[650] text-[var(--on-petrol-2)]">{group.heading}</h2>
              <ul className="mt-3 space-y-0.5">
                {group.items.map((item) => (
                  <li key={item.href + item.label}>
                    {isExternal(item.href) ? (
                      <a href={item.href} className="inline-flex min-h-10 items-center no-underline hover:underline">
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href} className="inline-flex min-h-10 items-center no-underline hover:underline">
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
        <div className="flex flex-col gap-2 border-t border-[var(--rule-on-petrol)] py-6 text-[0.875rem] text-[var(--on-petrol-2)] sm:flex-row sm:justify-between">
          <p>© {year} Answervio. All rights reserved.</p>
          <p>Answervio is not an emergency service. In an emergency, call 999.</p>
        </div>
      </div>
    </footer>
  );
}
