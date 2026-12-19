import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { APP_LINKS, CONTACT_EMAIL, SOCIAL_LINKS, primaryNav, site } from "@/content/site";
import styles from "./Footer.module.css";

function SocialIcon({ id }: { id: (typeof SOCIAL_LINKS)[number]["id"] }) {
  switch (id) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-8.2h2.75l.42-3.2H13.5V7.55c0-.93.26-1.56 1.6-1.56h1.7V3.12c-.3-.04-1.32-.12-2.5-.12-2.48 0-4.18 1.51-4.18 4.29V9.6H7.3v3.2h2.82V21h3.38Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.14-1.68-4.6-3.92-4.6-1.8 0-2.61 1-3.06 1.7V8.5h-3.38c.04.99 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1 1.85 2.48V19.5h3.38l-.24-6.48Z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
          <path d="M18.244 3h2.984l-6.52 7.452L22.38 21h-6.008l-4.706-6.153L6.28 21H3.294l6.973-7.97L2.9 3h6.16l4.254 5.623L18.244 3Zm-1.047 16.21h1.654L8.148 4.7H6.373l10.824 14.51Z" />
        </svg>
      );
  }
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.main}>
          <div className={styles.identity}>
            <Link href="/" aria-label="Answervio home" className={styles.brand}>
              <Logo tone="light" className={styles.lockup} />
            </Link>
            <p>A friendly voice for your customers while you get on with the job.</p>
            <ul className={styles.socials} aria-label="Social media">
              {SOCIAL_LINKS.map(({ id, label, href }) => (
                <li key={id}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    <SocialIcon id={id} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav className={styles.group} aria-label="Footer">
            <h2>Explore</h2>
            <ul>
              {primaryNav.map(({ href, label }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav className={styles.group} aria-label="Help and account">
            <h2>Here to help</h2>
            <ul>
              <li><Link href="/faq">FAQs</Link></li>
              <li><Link href="/contact">Contact us</Link></li>
              <li><a href={APP_LINKS.logIn}>Log in</a></li>
            </ul>
          </nav>
        </div>
        <div className={styles.meta}>
          <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>
            <Mail size={18} aria-hidden="true" />{CONTACT_EMAIL}
          </a>
          <nav aria-label="Legal" className={styles.legal}>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/cookies">Cookies</Link>
          </nav>
          <div className={styles.credit}>
            <p>© {year} {site.name}.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
