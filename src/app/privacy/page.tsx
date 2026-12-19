import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { CONTACT_EMAIL } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy notice",
  description: "How Answervio handles personal information collected through answervio.com and our AI receptionist service.",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy notice" updated="December 2026">
      <p>
        This notice explains how Answervio handles personal information collected through this website, answervio.com, and when
        you contact us about our AI receptionist service. Account and call data processed inside your customer workspace at{" "}
        <a href="https://app.answervio.com">app.answervio.com</a> is also governed by your Answervio account settings and service
        agreement.
      </p>

      <h2>Who we are</h2>
      <p>
        Answervio provides AI call answering and appointment booking for UK tradespeople and local service businesses. For
        personal information collected through this website, Answervio is the data controller.
      </p>
      <p>
        If you have any questions about privacy or how we handle your data, email us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>What we collect</h2>
      <h3>When you contact us</h3>
      <p>
        If you use the contact or pricing form, we collect your name and email address, along with any extra details you choose
        to share — such as your phone number, business name, trade and message.
      </p>
      <h3>When you visit the site</h3>
      <p>
        Our hosting infrastructure records standard server logs — including IP address, browser type, requested page and time of
        access — to keep the site fast and secure. This website does not use advertising or third-party tracking cookies. See our{" "}
        <Link href="/cookies">cookie notice</Link> for details.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>
          To reply to your enquiry, answer questions about Answervio, and help you get set up. Our lawful basis under UK GDPR is
          our legitimate interest in responding to business enquiries, or taking steps at your request before entering into a
          contract.
        </li>
        <li>To keep our website and contact form secure and prevent spam or abuse, which is also a legitimate interest.</li>
      </ul>
      <p>We never sell your personal information and we do not use website enquiries for automated profiling.</p>

      <h2>Service providers we work with</h2>
      <p>We rely on trusted infrastructure providers to run this website and deliver messages on our behalf:</p>
      <ul>
        <li>Transactional email delivery for contact form enquiries.</li>
        <li>Cloud website hosting and security infrastructure.</li>
        <li>Business email hosting for handling customer support messages.</li>
      </ul>
      <p>
        Where any service provider processes data outside the UK, we ensure appropriate safeguards are in place under UK data
        protection law, such as UK adequacy regulations or the UK International Data Transfer Addendum.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep contact form messages for up to 24 months after our last reply, unless you become an Answervio customer or ask us
        to delete them sooner. Routine server logs are kept only as long as needed for security and troubleshooting.
      </p>

      <h2>Your rights</h2>
      <p>
        Under UK data protection law, you can ask to access, correct or delete your personal information, object to or restrict
        how we use it, or request a portable copy. Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we&rsquo;ll
        reply within one month.
      </p>
      <p>
        If you&rsquo;re unhappy with how we&rsquo;ve handled your information, you have the right to complain to the Information
        Commissioner&rsquo;s Office at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk</a>. Please contact us first so
        we can put things right.
      </p>

      <h2>Calls answered by Answervio</h2>
      <p>
        Tradespeople and businesses using Answervio decide how their calls are answered, including greetings, bookings, transfers,
        call recordings and transcripts. Each business acts as the controller for its own callers&rsquo; data and is responsible
        for letting callers know when calls are answered by an AI receptionist or recorded.
      </p>

      <h2>Changes to this notice</h2>
      <p>We&rsquo;ll update this notice whenever our practices change and update the date at the top of the page.</p>
    </LegalPage>
  );
}
