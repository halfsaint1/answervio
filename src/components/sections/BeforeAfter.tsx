import { Check, Minus } from "lucide-react";
import { beforeAfter } from "@/content/home";

export function BeforeAfter() {
  return (
    <section className="section bg-[var(--paper-2)]" aria-labelledby="before-after-heading">
      <div className="wrap">
        <h2 id="before-after-heading" className="h2 max-w-[18ch]">
          {beforeAfter.heading}
        </h2>
        <p className="lead mt-5 max-w-[52ch] text-[var(--ink-2)]">
          A customer rings while you&rsquo;re on a job. Here&rsquo;s what happens next, with and without Answervio.
        </p>

        <table className="mt-12 w-full border-collapse text-left max-md:block">
          <caption className="sr-only">A missed call compared with a call answered by Answervio</caption>
          <thead className="max-md:sr-only">
            <tr>
              <th scope="col" className="w-[18%] pb-4 text-[0.875rem] font-[650] text-[var(--ink-3)]">
                <span className="sr-only">Stage</span>
              </th>
              <th scope="col" className="pb-4 text-[0.875rem] font-[650] text-[var(--ink-3)]">
                Without Answervio
              </th>
              <th scope="col" className="pb-4 text-[0.875rem] font-[650] text-[var(--ink)]">
                With Answervio
              </th>
            </tr>
          </thead>
          <tbody className="max-md:block">
            {beforeAfter.rows.map((row) => (
              <tr key={row.stage} className="border-t border-[var(--rule-strong)] max-md:grid max-md:gap-3 max-md:py-5">
                <th scope="row" className="py-5 pr-6 align-top font-[700] [font-variation-settings:'wdth'_80] max-md:py-0 md:text-[1.125rem]">
                  {row.stage}
                </th>
                <td className="py-5 pr-8 align-top text-[var(--ink-2)] max-md:py-0">
                  <span className="flex gap-3">
                    <Minus aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-[var(--ink-3)]" strokeWidth={2.5} />
                    <span>
                      <span className="sr-only md:hidden">Without Answervio: </span>
                      {row.before}
                    </span>
                  </span>
                </td>
                <td className="py-5 align-top font-[600] max-md:py-0">
                  <span className="flex gap-3">
                    <Check aria-hidden="true" className="mt-1 h-4 w-4 flex-none text-[var(--success)]" strokeWidth={3} />
                    <span>
                      <span className="sr-only md:hidden">With Answervio: </span>
                      {row.after}
                    </span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
