"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { APP_LINKS, primaryNav } from "@/content/site";

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  }, []);

  const open = () => {
    dialogRef.current?.showModal();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      document.documentElement.style.removeProperty("overflow");
      openButtonRef.current?.focus();
    };
    const onToggle = () => {
      if (dialog.open) document.documentElement.style.overflow = "hidden";
    };
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("toggle", onToggle);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("toggle", onToggle);
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && close();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [close]);

  return (
    <header className="on-petrol sticky top-0 z-40 border-b border-[var(--rule-on-petrol)]">
      <div className="wrap flex h-[68px] items-center justify-between gap-6">
        <Link href="/" aria-label="Answervio home" className="-m-1 rounded-[var(--radius-s)] p-1 no-underline">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => {
              const current = isCurrent(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`relative inline-flex min-h-11 items-center px-3.5 text-[0.9688rem] font-[560] no-underline transition-colors hover:text-[var(--on-petrol)] ${
                      current
                        ? "text-[var(--on-petrol)] after:absolute after:inset-x-3.5 after:bottom-1.5 after:h-0.5 after:bg-[var(--signal)]"
                        : "text-[var(--on-petrol-2)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={APP_LINKS.logIn}
            className="inline-flex min-h-11 items-center px-3.5 text-[0.9688rem] font-[560] text-[var(--on-petrol)] no-underline hover:underline"
          >
            Log in
          </a>
          <a href={APP_LINKS.getStarted} className="btn btn-primary btn-sm">
            Get started
          </a>
        </div>

        <button
          ref={openButtonRef}
          type="button"
          onClick={open}
          aria-haspopup="dialog"
          aria-controls="mobile-menu"
          className="-mr-2 inline-flex h-11 items-center gap-2 rounded-[var(--radius-m)] px-2.5 font-[620] lg:hidden"
        >
          <Menu aria-hidden="true" className="h-6 w-6" strokeWidth={2} />
          <span>Menu</span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Menu"
        className="mobile-menu on-petrol"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key !== "Tab") return;
          const focusable = e.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
          if (focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }}
      >
        <div className="flex min-h-full flex-col">
          <div className="wrap flex h-[68px] items-center justify-between border-b border-[var(--rule-on-petrol)]">
            <Link href="/" onClick={close} aria-label="Answervio home" className="no-underline">
              <Logo />
            </Link>
            <button
              type="button"
              onClick={close}
              className="-mr-2 inline-flex h-11 items-center gap-2 rounded-[var(--radius-m)] px-2.5 font-[620]"
            >
              <X aria-hidden="true" className="h-6 w-6" strokeWidth={2} />
              <span>Close</span>
            </button>
          </div>

          <nav aria-label="Main" className="wrap flex-1 py-6">
            <ul>
              {[{ label: "Home", href: "/" }, ...primaryNav].map((item) => {
                const current = item.href === "/" ? pathname === "/" : isCurrent(pathname, item.href);
                return (
                  <li key={item.href} className="border-b border-[var(--rule-on-petrol)]">
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={current ? "page" : undefined}
                      className="flex min-h-14 items-center justify-between text-[1.6rem] font-[700] no-underline [font-variation-settings:'wdth'_80]"
                    >
                      {item.label}
                      {current ? <span className="h-2 w-2 rounded-full bg-[var(--signal)]" aria-hidden="true" /> : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="wrap grid gap-3 pb-8">
            <a href={APP_LINKS.getStarted} className="btn btn-primary w-full">
              Get started
            </a>
            <a href={APP_LINKS.logIn} className="btn btn-outline w-full">
              Log in
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
