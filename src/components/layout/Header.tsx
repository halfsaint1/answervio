import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { APP_LINKS } from "@/content/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)] text-[var(--ink)]">
      <div className="wrap flex h-16 items-center justify-between gap-2 sm:h-19">
        <Link href="/" aria-label="Answervio home" className="min-w-0 shrink no-underline">
          <Logo className="max-[480px]:gap-1.5 max-[480px]:[&>span]:text-[1.25rem] max-[480px]:[&>svg]:w-[1.45rem]" />
        </Link>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2.5">
          <a
            href={APP_LINKS.logIn}
            className="inline-flex min-h-11 items-center rounded-full px-2 text-[0.875rem] font-[600] text-[var(--ink)] no-underline hover:underline sm:px-4 sm:text-[0.9375rem]"
          >
            Log in
          </a>
          <a href={APP_LINKS.getStarted} className="btn btn-primary btn-sm px-2.5 text-[0.84375rem] sm:px-5 sm:text-[0.9375rem]">
            Start free trial
          </a>
        </div>
      </div>
    </header>
  );
}
