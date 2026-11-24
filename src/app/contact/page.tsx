import { CircleHelp, LayoutDashboard, Mail, TriangleAlert } from "lucide-react";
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
        eyebrow="Contact"
        title="Ask us anything."
        intro="Pricing, setup, whether it suits your trade: send a message and we'll reply by email."
      />

      <section className="section-tight bg-mist" aria-label="Contact form and details">
        <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-10">
          <div className="card p-5 shadow-[var(--shadow-card)] sm:p-8">
            <h2 className="h3">Send a message</h2>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>

          <aside className="grid content-start gap-4" aria-label="Other ways to reach us">
            <div className="card p-6">
              <span className="icon-tile icon-tile-brand" aria-hidden="true">
                <Mail strokeWidth={2} />
              </span>
              <h2 className="h4 mt-4">Email</h2>
              <p className="mt-2">
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-link">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
            <div className="card p-6">
              <span className="icon-tile" aria-hidden="true">
                <LayoutDashboard strokeWidth={2} />
              </span>
              <h2 className="h4 mt-4">Already a customer?</h2>
              <p className="body-muted mt-2">
                <TextLink href={APP_LINKS.logIn}>Log in to your dashboard</TextLink> to change your settings, read call summaries or update
                your business information.
              </p>
            </div>
            <div className="card p-6">
              <span className="icon-tile" aria-hidden="true">
                <CircleHelp strokeWidth={2} />
              </span>
              <h2 className="h4 mt-4">Before you write</h2>
              <p className="body-muted mt-2">
                The <TextLink href="/faq">FAQ</TextLink> covers forwarding, bookings and what callers hear.
              </p>
            </div>
            <div className="rounded-[var(--r-m)] border border-[rgb(180_35_24/0.2)] bg-[var(--danger-tint)] p-6">
              <h2 className="h4 flex items-center gap-2">
                <TriangleAlert aria-hidden="true" className="h-4.5 w-4.5 text-[var(--danger)]" />
                Not for emergencies
              </h2>
              <p className="mt-2 text-[var(--ink-2)]">This form isn&rsquo;t monitored around the clock. If someone is in danger, call 999.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
