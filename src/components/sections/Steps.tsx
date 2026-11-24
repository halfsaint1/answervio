import { steps } from "@/content/home";

export function Steps() {
  return (
    <ol className="grid-bordered m-0 list-none p-0 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title} className="p-6 lg:p-7">
          <p className="mono flex items-center gap-2 text-[var(--brand-ink)]">
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${i === steps.length - 1 ? "bg-[var(--brand)]" : "border-[1.5px] border-[var(--brand)]"}`}
            />
            Step {i + 1}
          </p>
          <h3 className="h3 mt-5">{step.title}</h3>
          <p className="body-muted mt-3">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
