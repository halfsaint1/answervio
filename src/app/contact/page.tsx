import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { TextLink } from "@/components/ui/ButtonLink";
import { APP_LINKS, CONTACT_EMAIL } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact Answervio",
  description: "Questions about Answervio, pricing or getting set up? Send us a message or email admin@answervio.com.",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Ask us anything."
        intro="Pricing, setup, whether it suits your trade: send a message and we'll reply by email."
      />

      <section className="section-tight" aria-label="Contact form and details">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h2 className="h3">Send a message</h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside className="grid content-start gap-0" aria-label="Other ways to reach us">
            <div className="border-t border-[var(--rule-strong)] py-6">
              <h2 className="h4">Email</h2>
              <p className="mt-2">
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-link">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
            <div className="border-t border-[var(--rule-strong)] py-6">
              <h2 className="h4">Already a customer?</h2>
              <p className="mt-2 text-[var(--ink-2)]">
                <TextLink href={APP_LINKS.logIn}>Log in to your dashboard</TextLink> to change your settings, read call summaries or update
                your business information.
              </p>
            </div>
            <div className="border-t border-[var(--rule-strong)] py-6">
              <h2 className="h4">Before you write</h2>
              <p className="mt-2 text-[var(--ink-2)]">
                The <TextLink href="/faq">FAQ</TextLink> covers forwarding, bookings and what callers hear.
              </p>
            </div>
            <div className="border-t border-b border-[var(--rule-strong)] py-6">
              <h2 className="h4">Not for emergencies</h2>
              <p className="mt-2 text-[var(--ink-2)]">
                This form isn&rsquo;t monitored around the clock. If someone is in danger, call 999.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
