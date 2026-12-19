import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { CONTACT_EMAIL } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/terms",
  title: "Website terms of use",
  description: "Terms for using the answervio.com website and learning about Answervio's AI receptionist service.",
});

export default function TermsPage() {
  return (
    <LegalPage title="Website terms of use" updated="December 2026">
      <p>
        These terms cover your use of this website, answervio.com. When you create an account and use the Answervio AI
        receptionist at <a href="https://app.answervio.com">app.answervio.com</a>, your subscription and call answering service
        are governed by the terms presented during signup.
      </p>

      <h2>Who we are</h2>
      <p>
        This website is operated by Answervio, an AI receptionist and call answering service built for UK tradespeople and local
        service businesses. You can reach us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>Using the site</h2>
      <ul>
        <li>You may browse this website to learn about Answervio, review pricing and contact our team.</li>
        <li>
          Please don&rsquo;t misuse the site — including attempting unauthorised access, sending automated spam through the
          contact form, or interfering with how the site runs.
        </li>
      </ul>

      <h2>Information on the site</h2>
      <p>
        We keep the details on answervio.com accurate and up to date, including our free trial terms and monthly plans, though
        features and pricing may evolve over time. Illustrative call flows, job sheets and calendar previews on this site are
        examples showing how Answervio works rather than live customer recordings.
      </p>

      <h2>Our content</h2>
      <p>
        The copy, design, software and Answervio branding on this website belong to Answervio or our licensors. Please
        don&rsquo;t copy or republish our content for commercial use without our permission.
      </p>

      <h2>Links to other sites</h2>
      <p>
        We link to the Answervio app and selected third-party sites. We aren&rsquo;t responsible for the content or availability
        of websites we don&rsquo;t operate.
      </p>

      <h2>Our liability</h2>
      <p>
        This website is provided for general information about Answervio. To the fullest extent permitted by law, we are not
        liable for indirect or consequential loss arising from your use of this website. Nothing in these terms limits or
        excludes liability that cannot legally be limited under the laws of England and Wales, including liability for fraud or
        death or personal injury caused by negligence.
      </p>

      <h2>Privacy</h2>
      <p>
        How we handle personal information is explained in our <Link href="/privacy">privacy notice</Link>.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of England and Wales, and any disputes are subject to the jurisdiction of the courts
        of England and Wales.
      </p>
    </LegalPage>
  );
}
