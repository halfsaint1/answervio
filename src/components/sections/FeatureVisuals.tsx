import { Check, PhoneCall } from "lucide-react";

/** Calm studio-paper product moments matching the homepage aesthetic. */

function CardHead({ title, meta }: { title: string; meta?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#edf2ee] px-4 py-3">
      <span className="text-[0.875rem] font-[630] text-[var(--ink)]">{title}</span>
      {meta ? <span className="text-[0.75rem] text-[var(--ink-3)]">{meta}</span> : null}
    </div>
  );
}

export function AnswerVisual() {
  return (
    <div className="float-card overflow-hidden text-[0.9375rem]" aria-hidden="true">
      <CardHead title="Live call" meta="Your greeting" />
      <div className="grid gap-2.5 p-4">
        <p className="max-w-[85%] rounded-[14px_14px_14px_4px] bg-[#f4f6f3] px-3.5 py-2.5 text-[var(--ink)]">
          Do you cover Falmouth?
        </p>
        <p className="ml-auto max-w-[85%] rounded-[14px_14px_4px_14px] bg-[var(--ink)] px-3.5 py-2.5 text-[#f8f8f0]">
          Yes, we cover Falmouth and Truro. Would you like to book a visit?
        </p>
        <p className="max-w-[85%] rounded-[14px_14px_14px_4px] bg-[#f4f6f3] px-3.5 py-2.5 text-[var(--ink)]">
          Is there a call-out charge?
        </p>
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
      <CardHead title="Book a visit" meta="This week" />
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
                    className={`h-8 rounded-[6px] ${
                      booked
                        ? "flex items-center justify-center gap-1 bg-[var(--ink)] font-[600] text-[var(--signal)]"
                        : busy.has(key)
                          ? "bg-[#e3e8e4]"
                          : "bg-[#f4f6f3]"
                    }`}
                  >
                    {booked ? <Check size={13} strokeWidth={2.8} /> : null}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[var(--ink-2)]">
          <span className="flex items-center gap-2">
            <span className="h-3 w-4 rounded-[3px] bg-[#e3e8e4]" /> Busy
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-4 rounded-[3px] bg-[#f4f6f3]" /> Free
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-4 rounded-[3px] bg-[var(--ink)]" /> Booked (Tue 3:00 pm)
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
      <CardHead title="Caller details" meta="Saved after call" />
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
      <CardHead title="Urgent transfer rule" meta="Your mobile" />
      <div className="p-4">
        <div className="rounded-[0.75rem] bg-[#fbf5e8] p-3.5 text-[var(--ink)]">
          <p className="text-[0.8125rem] text-[var(--ink-3)]">Rule you set</p>
          <p className="mt-1 font-[600]">&ldquo;If water is leaking through a ceiling, put the call straight through to me.&rdquo;</p>
        </div>
        <div className="mt-3.5 flex items-center justify-between gap-3 rounded-[0.75rem] bg-[var(--ink)] px-4 py-3 text-white">
          <span className="text-[0.875rem] font-[600]">Put through to your mobile</span>
          <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[#164b40] text-[var(--signal)]">
            <PhoneCall size={14} strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </div>
  );
}
