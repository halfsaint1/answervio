import { steps } from "@/content/home";

export function Steps({ tone = "paper" }: { tone?: "paper" | "petrol" }) {
  const rule = tone === "petrol" ? "border-[var(--rule-on-petrol)]" : "border-[var(--rule-strong)]";
  const muted = tone === "petrol" ? "text-[var(--on-petrol-2)]" : "text-[var(--ink-2)]";
  return (
    <ol className="grid list-none gap-0 p-0 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title} className={`relative border-t-2 ${rule} pt-6 pb-10 md:pr-8`}>
          <span
            aria-hidden="true"
            className={`absolute -top-[9px] left-0 h-4 w-4 rounded-full border-2 ${
              i === steps.length - 1
                ? "border-[var(--signal)] bg-[var(--signal)]"
                : tone === "petrol"
                  ? "border-[var(--on-petrol)] bg-[var(--petrol)]"
                  : "border-[var(--ink)] bg-[var(--paper)]"
            }`}
          />
          <p className={`tabular text-[0.875rem] font-[650] ${muted}`}>Step {i + 1}</p>
          <h3 className="h3 mt-2">{step.title}</h3>
          <p className={`mt-3 ${muted}`}>{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
