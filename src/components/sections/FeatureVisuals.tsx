import { ArrowRight, CalendarDays, ClipboardList, MessageSquareText, PhoneForwarded } from "lucide-react";
import type { ReactNode } from "react";

/** Small, illustrative product moments. Every value is an example, not customer data. */

function CardHead({ icon, title, meta }: { icon: ReactNode; title: string; meta?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3">
      <span className="flex items-center gap-2.5 text-[0.875rem] font-[600]">
        <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-[var(--brand-tint)] text-[var(--brand-ink)]">{icon}</span>
        {title}
      </span>
      {meta}
    </div>
  );
}

export function AnswerVisual() {
  return (
    <div className="float-card overflow-hidden text-[0.9375rem]" aria-hidden="true">
      <CardHead icon={<MessageSquareText className="h-4 w-4" />} title="Call in progress" meta={<span className="chip">Example</span>} />
      <div className="grid gap-2.5 p-4">
        <p className="max-w-[85%] rounded-[14px_14px_14px_4px] bg-[var(--mist-2)] px-3.5 py-2.5">Do you cover Falmouth?</p>
        <p className="ml-auto max-w-[85%] rounded-[14px_14px_4px_14px] bg-[var(--brand)] px-3.5 py-2.5 text-white">
          Yes, we cover Falmouth and Truro. Would you like to book a visit?
        </p>
        <p className="max-w-[85%] rounded-[14px_14px_14px_4px] bg-[var(--mist-2)] px-3.5 py-2.5">Is there a call-out charge?</p>
      </div>
    </div>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu"];
const slots = ["9 am", "11 am", "1 pm", "3 pm"];
const busy = new Set(["Mon-9 am", "Mon-11 am", "Tue-9 am", "Tue-1 pm", "Wed-11 am", "Wed-1 pm", "Wed-3 pm", "Thu-9 am"]);

export function DiaryVisual() {
  return (
    <div aria-hidden="true" className="float-card tabular overflow-hidden text-[0.8125rem]">
      <CardHead icon={<CalendarDays className="h-4 w-4" />} title="Your calendar" meta={<span className="mono text-[var(--ink-3)]">This week</span>} />
      <div className="p-4">
        <div className="grid grid-cols-[2.75rem_repeat(4,minmax(0,1fr))] gap-1.5">
          <span />
          {days.map((d) => (
            <span key={d} className="pb-1 text-center font-[600] text-[var(--ink-2)]">
              {d}
            </span>
          ))}
          {slots.map((s) => (
            <div key={s} className="contents">
              <span className="self-center text-[var(--ink-3)]">{s}</span>
              {days.map((d) => {
                const key = `${d}-${s}`;
                const booked = key === "Tue-3 pm";
                return (
                  <span
                    key={key}
                    className={`h-8 rounded-[8px] ${
                      booked
                        ? "flex items-center justify-center bg-[var(--brand)] font-[600] text-white shadow-[0_6px_14px_-6px_rgb(11_122_92/0.6)]"
                        : busy.has(key)
                          ? "bg-[var(--mist-2)]"
                          : "border border-dashed border-[var(--line-strong)]"
                    }`}
                  >
                    {booked ? "Booked" : null}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[var(--ink-2)]">
          <span className="flex items-center gap-2">
            <span className="h-3 w-4 rounded-[3px] bg-[var(--mist-2)]" /> Already busy
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-4 rounded-[3px] border border-dashed border-[var(--line-strong)]" /> Free
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-4 rounded-[3px] bg-[var(--brand)]" /> Booked by Answervio
          </span>
        </div>
      </div>
    </div>
  );
}

export function DetailsVisual() {
  const rows = [
    ["Name", "Sarah Williams"],
    ["Postcode", "TR1 2AB"],
    ["Job", "Boiler not working"],
    ["Best time", "Weekday afternoons"],
  ];
  return (
    <div aria-hidden="true" className="float-card overflow-hidden">
      <CardHead icon={<ClipboardList className="h-4 w-4" />} title="Caller details" meta={<span className="chip chip-booked">Captured</span>} />
      <dl className="m-0">
        {rows.map(([k, v]) => (
          <div key={k} className="sheet-row">
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function TransferVisual() {
  return (
    <div aria-hidden="true" className="float-card overflow-hidden text-[0.9375rem]">
      <CardHead icon={<PhoneForwarded className="h-4 w-4" />} title="Transfer rule" meta={<span className="chip chip-urgent">Urgent</span>} />
      <div className="p-4">
        <p className="text-[0.8125rem] font-[500] text-[var(--ink-3)]">Your rule</p>
        <p className="mt-1 font-[600]">&ldquo;If water is pouring through a ceiling, put the call through to me.&rdquo;</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[12px] bg-[var(--ink)] px-3.5 py-3 text-white">
          <PhoneForwarded className="h-5 w-5 flex-none text-[var(--signal)]" strokeWidth={2} />
          <span className="font-[600]">Putting caller through</span>
          <ArrowRight className="ml-auto h-4 w-4 flex-none" />
          <span className="text-[var(--on-night-2)]">Your mobile</span>
        </div>
      </div>
    </div>
  );
}
