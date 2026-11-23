import Link from "next/link";
import { LegalPage, Placeholder } from "@/components/sections/LegalPage";
import { CONTACT_EMAIL } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy notice",
  description: "How Answervio handles personal information collected through this website. Draft for legal review.",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy notice" updated="23 November 2026">
      <p>
        This notice explains how Answervio uses personal information collected through this website, answervio.com. It
        doesn&rsquo;t cover the Answervio app at app.answervio.com or the calls Answervio answers for its customers, which are
        covered by <Placeholder>link to the service privacy policy and data processing terms</Placeholder>.
      </p>

      <h2>Who we are</h2>
      <p>
        Answervio is operated by <Placeholder>registered company name</Placeholder>, a company registered in{" "}
        <Placeholder>England and Wales</Placeholder> under company number <Placeholder>number</Placeholder>, with its registered
        office at <Placeholder>address</Placeholder>. For this website we are the controller of your personal information.
      </p>
      <p>
        Contact us about privacy at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.{" "}
        <Placeholder>ICO registration number, if applicable</Placeholder>
      </p>

      <h2>What we collect</h2>
      <h3>When you contact us</h3>
      <p>
        If you use the contact or pricing form, we collect your name and email address, and anything else you choose to give: phone
        number, business name, trade and your message.
      </p>
      <h3>When you visit the site</h3>
      <p>
        Our hosting provider records standard server logs, such as IP address, browser type, the page requested and the time, to
        keep the site running and secure. This website doesn&rsquo;t use analytics, advertising or tracking cookies. See the{" "}
        <Link href="/cookies">cookie notice</Link>.
      </p>

      <h2>How we use it, and our lawful basis</h2>
      <ul>
        <li>
          To reply to your message and answer your questions. Our lawful basis is our legitimate interest in responding to
          enquiries, or taking steps at your request before entering into a contract.
        </li>
        <li>To protect the site and the contact form from abuse, which is also a legitimate interest.</li>
      </ul>
      <p>We don&rsquo;t sell your information or use it for automated decisions that affect you.</p>

      <h2>Who we share it with</h2>
      <p>We use service providers that process information on our behalf:</p>
      <ul>
        <li>
          Email delivery for contact form messages: <Placeholder>Resend, Inc., or the provider chosen</Placeholder>
        </li>
        <li>
          Website hosting: <Placeholder>hosting provider</Placeholder>
        </li>
        <li>
          Email inbox: <Placeholder>email provider</Placeholder>
        </li>
      </ul>
      <p>
        Some providers may process data outside the UK. Where they do, we rely on <Placeholder>UK adequacy regulations or the
        International Data Transfer Agreement / Addendum</Placeholder>.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep contact form messages for <Placeholder>retention period, e.g. 24 months</Placeholder> after our last
        correspondence, unless you become a customer. Server logs are kept for <Placeholder>period</Placeholder>.
      </p>

      <h2>Your rights</h2>
      <p>
        Under UK data protection law you can ask to access, correct or delete your information, object to or restrict how we use
        it, and ask for a copy in a portable format. Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We&rsquo;ll
        reply within one month.
      </p>
      <p>
        If you&rsquo;re unhappy with how we&rsquo;ve handled your information, you can complain to the Information
        Commissioner&rsquo;s Office at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk</a>. We&rsquo;d appreciate the
        chance to put things right first.
      </p>

      <h2>A note on calls answered by Answervio</h2>
      <p>
        Businesses that use Answervio decide how their calls are handled, including recordings and transcripts. They&rsquo;re
        responsible for telling callers that calls may be answered by an AI assistant and recorded.{" "}
        <Placeholder>Confirm wording with legal adviser, and link to the customer-facing guidance</Placeholder>
      </p>

      <h2>Changes</h2>
      <p>We&rsquo;ll update this notice if how we use information changes, and change the date at the top.</p>
    </LegalPage>
  );
}
