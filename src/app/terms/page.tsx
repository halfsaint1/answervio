import Link from "next/link";
import { LegalPage, Placeholder } from "@/components/sections/LegalPage";
import { CONTACT_EMAIL } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/terms",
  title: "Website terms of use",
  description: "Terms for using the answervio.com website. Draft for legal review.",
});

export default function TermsPage() {
  return (
    <LegalPage title="Website terms of use" updated="23 November 2026">
      <p>
        These terms cover your use of this website, answervio.com. Using the Answervio service through app.answervio.com is covered
        by separate terms: <Placeholder>link to the service terms</Placeholder>.
      </p>

      <h2>Who we are</h2>
      <p>
        This website is run by <Placeholder>registered company name</Placeholder>, company number <Placeholder>number</Placeholder>,
        registered office <Placeholder>address</Placeholder>. Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>Using the site</h2>
      <ul>
        <li>You may use the site to learn about Answervio and get in touch with us.</li>
        <li>
          Please don&rsquo;t misuse it, for example by trying to gain unauthorised access, sending spam through the contact form or
          introducing anything harmful.
        </li>
      </ul>

      <h2>Information on the site</h2>
      <p>
        We work to keep the information here accurate, but features can change. The example calls, job sheets and call summaries are
        illustrations written for this website. They are not recordings, real customers or guaranteed results. Check the details that
        matter to you with us before you rely on them.
      </p>

      <h2>Our content</h2>
      <p>
        The text, design and logo on this site belong to Answervio or its licensors. Photographs are used under the Unsplash licence.
        Please don&rsquo;t copy our content for commercial use without permission.
      </p>

      <h2>Links to other sites</h2>
      <p>We link to other websites, including the Answervio app. We&rsquo;re not responsible for the content of sites we don&rsquo;t run.</p>

      <h2>Our liability</h2>
      <p>
        <Placeholder>Liability wording to be drafted by legal adviser. Nothing in these terms limits liability that cannot be limited
        under the law of England and Wales.</Placeholder>
      </p>

      <h2>Privacy</h2>
      <p>
        How we use personal information is explained in our <Link href="/privacy">privacy notice</Link>.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the law of <Placeholder>England and Wales</Placeholder>, and the courts of{" "}
        <Placeholder>England and Wales</Placeholder> have jurisdiction.
      </p>
    </LegalPage>
  );
}
