import { problem } from "@/content/home";

export function HomeProblem() {
  return (
    <section className="section border-t border-[var(--line)] bg-[var(--mist)]" aria-labelledby="problem-heading">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">The everyday problem</p>
          <h2 id="problem-heading" className="h2 max-w-[22ch]">
            {problem.heading}
          </h2>
        </div>

        <ul className="mx-auto mt-12 grid max-w-[64rem] gap-4 sm:grid-cols-2">
          {problem.moments.map((moment) => (
            <li key={moment.when} className="rounded-[var(--r-m)] border border-[var(--line)] bg-white p-6">
              <p className="mono text-[var(--brand-ink)]">{moment.when}</p>
              <p className="mt-3 text-[1.0625rem] leading-[1.65] text-pretty text-[var(--ink-2)]">{moment.text}</p>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-12 max-w-[40rem] text-center">
          <h3 className="h3 text-balance">{problem.turn}</h3>
          <p className="body-muted mt-4 text-pretty">{problem.turnBody}</p>
        </div>
      </div>
    </section>
  );
}