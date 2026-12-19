import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/cookies",
  title: "Cookie notice",
  description: "How Answervio uses cookies on answervio.com and app.answervio.com.",
});

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie notice" updated="December 2026">
      <h2>The short version</h2>
      <p>
        This marketing website, answervio.com, does not set advertising or third-party tracking cookies. That&rsquo;s why you
        won&rsquo;t see an intrusive cookie pop-up when browsing our pages.
      </p>

      <h2>What the website stores</h2>
      <p>
        Pages on answervio.com are served without marketing cookies, and the contact form sends your enquiry without setting
        tracking cookies. Our hosting infrastructure may set strictly necessary security cookies where required to protect the
        site from automated abuse.
      </p>

      <h2>The Answervio app</h2>
      <p>
        When you sign up or log in to your Answervio dashboard at{" "}
        <a href="https://app.answervio.com">app.answervio.com</a>, the app uses strictly necessary session cookies to keep you
        signed in and protect your account.
      </p>

      <h2>If this changes</h2>
      <p>
        If we introduce optional analytics or any other non-essential cookies in the future, we&rsquo;ll ask for your consent
        before setting them and update this notice.
      </p>

      <p>
        For full details on how we handle personal information, read our <Link href="/privacy">privacy notice</Link>.
      </p>
    </LegalPage>
  );
}
