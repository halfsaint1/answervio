import { PageHero } from "@/components/sections/PageHero";
import { TradeIndex } from "@/components/sections/TradeIndex";
import { CtaBand } from "@/components/sections/CtaBand";
import { TextLink } from "@/components/ui/ButtonLink";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/solutions",
  title: "AI receptionist for tradespeople: solutions by trade",
  description:
    "How Answervio answers calls for plumbers, electricians, heating engineers, roofers, builders and property maintenance teams, including after-hours enquiries.",
});

const shared = [
  { title: "Small firms and sole traders", body: "When you're the one doing the work and answering the phone, Answervio takes the calls you can't." },
  { title: "Growing teams", body: "An office manager can't be on every line. Answervio covers the overflow and the evenings." },
  { title: "After-hours enquiries", body: "Choose to have it answer only out of hours, so evening and weekend callers still get a reply." },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Built around the work you actually do."
        intro="Every trade gets different calls. Pick yours to see the questions Answervio asks, the rules people usually set and an example call."
        photo={photos.deckBuild}
      />

      <section className="section" aria-labelledby="trades-list-heading">
        <div className="wrap">
          <div className="section-head">
            <h2 id="trades-list-heading" className="h2 max-w-[16ch]">
              Choose your trade.
            </h2>
          </div>
          <div className="mt-10">
            <TradeIndex />
          </div>
        </div>
      </section>

      <section className="section-tight bg-mist" aria-labelledby="who-heading">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <div>
            <h2 id="who-heading" className="h3 max-w-[18ch]">
              Not on the list?
            </h2>
            <p className="body-muted mt-3 max-w-[40ch]">
              Answervio works for most service businesses that take bookings by phone.{" "}
              <TextLink href="/contact">Tell us about yours</TextLink>.
            </p>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {shared.map((s) => (
              <li key={s.title} className="card p-6">
                <h3 className="h4">{s.title}</h3>
                <p className="body-muted mt-2 text-[0.96875rem]">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
