import Link from "next/link";
import { LegalPage, Placeholder } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/cookies",
  title: "Cookie notice",
  description: "This website doesn't use analytics, advertising or tracking cookies. Draft for legal review.",
});

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie notice" updated="23 November 2026">
      <h2>The short version</h2>
      <p>
        This website, answervio.com, doesn&rsquo;t set analytics, advertising or tracking cookies, and doesn&rsquo;t load third-party
        trackers. That&rsquo;s why you won&rsquo;t see a cookie banner.
      </p>

      <h2>What the site does store</h2>
      <p>
        Nothing in your browser, as built. Pages are served without cookies, and the contact form sends your message without setting a
        cookie. <Placeholder>Re-check before launch if hosting adds security cookies, such as a bot-protection service.</Placeholder>
      </p>

      <h2>The Answervio app</h2>
      <p>
        When you log in or sign up at app.answervio.com, that service may use cookies that are strictly necessary to keep you signed
        in. <Placeholder>Link to the app&rsquo;s cookie information</Placeholder>
      </p>

      <h2>If this changes</h2>
      <p>
        If we add analytics or any other non-essential cookies, we&rsquo;ll ask for your consent first, before any are set, and update
        this notice.
      </p>

      <p>
        More about how we use personal information is in our <Link href="/privacy">privacy notice</Link>.
      </p>
    </LegalPage>
  );
}
