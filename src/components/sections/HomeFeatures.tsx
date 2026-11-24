import Link from "next/link";
import { ArrowRight, CalendarDays, ClipboardList, MessageSquareText, PhoneForwarded } from "lucide-react";
import { homeFeatures } from "@/content/home";
import { AnswerVisual, DetailsVisual, DiaryVisual, TransferVisual } from "./FeatureVisuals";
import { FeatureTabs } from "./FeatureTabs";

const config = {
  everyday: { Visual: AnswerVisual, Icon: MessageSquareText, tab: "Everyday calls" },
  appointments: { Visual: DiaryVisual, Icon: CalendarDays, tab: "Appointments" },
  details: { Visual: DetailsVisual, Icon: ClipboardList, tab: "Job details" },
  important: { Visual: TransferVisual, Icon: PhoneForwarded, tab: "Urgent calls" },
} as const;

export function HomeFeatures() {
  const tabs = homeFeatures.items.map((item) => {
    const { Visual, Icon, tab } = config[item.key];
    return {
      key: item.key,
      label: tab,
      icon: <Icon aria-hidden="true" strokeWidth={2} />,
      panel: (
        <div className="grid items-center gap-8 rounded-[var(--r-l)] border border-[var(--line)] bg-white p-4 sm:p-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12 lg:p-8">
          <div className="lg:pl-4">
            <span className="icon-tile icon-tile-brand" aria-hidden="true">
              <Icon strokeWidth={2} />
            </span>
            <h3 className="mt-5 text-[clamp(1.6rem,1.3rem+1.2vw,2.1rem)] leading-[1.12] font-[600] tracking-[-0.026em]">{item.title}</h3>
            <p className="body-muted mt-4 max-w-[44ch]">{item.body}</p>
            <Link href={item.href} className="text-link mt-6 inline-flex items-center gap-1.5">
              More on {item.title.split(",")[0].toLowerCase()}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="stage grid min-h-[300px] place-items-center p-5 sm:min-h-[360px] sm:p-10">
            <div className="w-full max-w-[440px]">
              <Visual />
            </div>
          </div>
        </div>
      ),
    };
  });

  return (
    <section className="section" aria-labelledby="features-heading">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">What it handles</p>
          <h2 id="features-heading" className="h2 max-w-[24ch]">
            {homeFeatures.heading}
          </h2>
        </div>
        <div className="mt-10">
          <FeatureTabs tabs={tabs} label="Answervio features" />
        </div>
      </div>
    </section>
  );
}
