import { CalendarDays, ClipboardList, MessageSquareText, PhoneForwarded } from "lucide-react";
import { homeFeatures } from "@/content/home";

const icons = {
  everyday: MessageSquareText,
  appointments: CalendarDays,
  details: ClipboardList,
  important: PhoneForwarded,
} as const;

/** Lean three-to-four column feature strip (Cyberstaff / GoTo simplicity). */
export function HomeFeatureGrid() {
  return (
    <section className="section" aria-labelledby="features-heading">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">On a call</p>
          <h2 id="features-heading" className="h2 max-w-[22ch]">
            Hours, the diary, and the calls that still need you.
          </h2>
          <p className="lead">Prices, a booked slot, the job written down, and urgent calls on your mobile.</p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {homeFeatures.items.map((item) => {
            const Icon = icons[item.key];
            return (
              <li key={item.key} className="border-t border-[var(--line)] pt-6">
                <span className="icon-tile icon-tile-brand" aria-hidden="true">
                  <Icon strokeWidth={2} />
                </span>
                <h3 className="h4 mt-5">{item.title}</h3>
                <p className="body-muted mt-2 text-[0.96875rem]">{item.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
