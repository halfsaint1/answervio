import { ArrowRight, PhoneForwarded } from "lucide-react";

/** Small, illustrative product moments. Every value is an example, not customer data. */

export function AnswerVisual() {
  return (
    <div className="grid gap-2.5 text-[0.9375rem]" aria-hidden="true">
      <p className="max-w-[85%] rounded-[var(--radius-m)] bg-[var(--paper-2)] px-3.5 py-2.5">Do you cover Falmouth?</p>
      <p className="ml-auto max-w-[85%] rounded-[var(--radius-m)] bg-[var(--petrol)] px-3.5 py-2.5 text-[var(--on-petrol)]">
        Yes, we cover Falmouth and Truro. Would you like to book a visit?
      </p>
      <p className="max-w-[85%] rounded-[var(--radius-m)] bg-[var(--paper-2)] px-3.5 py-2.5">Is there a call-out charge?</p>
    </div>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu"];
const slots = ["9 am", "11 am", "1 pm", "3 pm"];
const busy = new Set(["Mon-9 am", "Mon-11 am", "Tue-9 am", "Tue-1 pm", "Wed-11 am", "Wed-1 pm", "Wed-3 pm", "Thu-9 am"]);

export function DiaryVisual() {
  return (
    <div aria-hidden="true" className="tabular text-[0.8125rem]">
      <div className="grid grid-cols-[2.75rem_repeat(4,minmax(0,1fr))] gap-1">
        <span />
        {days.map((d) => (
          <span key={d} className="pb-1 text-center font-[650] text-[var(--ink-2)]">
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
                  className={`h-8 rounded-[var(--radius-s)] ${
                    booked
                      ? "flex items-center justify-center bg-[var(--signal)] font-[700] text-[var(--ink)]"
                      : busy.has(key)
                        ? "bg-[var(--rule)]"
                        : "border border-dashed border-[var(--rule-strong)]"
                  }`}
                >
                  {booked ? "Booked" : null}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[var(--ink-2)]">
        <span className="flex items-center gap-2">
          <span className="h-3 w-4 rounded-[2px] bg-[var(--rule)]" /> Already busy
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-4 rounded-[2px] border border-dashed border-[var(--rule-strong)]" /> Free
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-4 rounded-[2px] bg-[var(--signal)]" /> Booked by Answervio
        </span>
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
    <dl aria-hidden="true" className="m-0 overflow-hidden rounded-[var(--radius-m)] border border-[var(--rule)] bg-[var(--sheet)]">
      {rows.map(([k, v]) => (
        <div key={k} className="docket-row">
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function TransferVisual() {
  return (
    <div aria-hidden="true" className="rounded-[var(--radius-m)] border border-[var(--rule)] bg-[var(--sheet)] p-4 text-[0.9375rem]">
      <p className="text-[0.8125rem] font-[650] text-[var(--ink-3)]">Your rule</p>
      <p className="mt-1 font-[620]">“If water is pouring through a ceiling, put the call through to me.”</p>
      <div className="mt-4 flex items-center gap-3 rounded-[var(--radius-s)] bg-[var(--petrol)] px-3.5 py-3 text-[var(--on-petrol)]">
        <PhoneForwarded className="h-5 w-5 flex-none text-[var(--signal)]" strokeWidth={2} />
        <span className="font-[620]">Putting caller through</span>
        <ArrowRight className="ml-auto h-4 w-4 flex-none" />
        <span className="text-[var(--on-petrol-2)]">Your mobile</span>
      </div>
    </div>
  );
}
