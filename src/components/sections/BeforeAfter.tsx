import { Check, Minus } from "lucide-react";
import { beforeAfter } from "@/content/home";

export function BeforeAfter() {
  return (
    <section className="section bg-mist" aria-labelledby="before-after-heading">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Before and after</p>
          <h2 id="before-after-heading" className="h2 max-w-[20ch]">
            {beforeAfter.heading}
          </h2>
          <p className="lead">A customer rings while you&rsquo;re on a job. Here&rsquo;s what happens next, with and without Answervio.</p>
        </div>

        <div className="mx-auto mt-12 max-w-[64rem] overflow-hidden rounded-[var(--r-l)] border border-[var(--line)] bg-white">
          <table className="w-full border-collapse text-left max-md:block">
            <caption className="sr-only">A missed call compared with a call answered by Answervio</caption>
            <thead className="max-md:sr-only">
              <tr>
                <th scope="col" className="text-left w-[20%] px-6 py-4">
                  <span className="sr-only">Stage</span>
                </th>
                <th scope="col" className="text-left px-6 py-4 text-[0.875rem] font-[500] text-[var(--ink-3)]">
                  Without Answervio
                </th>
                <th scope="col" className="text-left bg-[var(--brand-tint)] px-6 py-4 text-[0.875rem] font-[600] text-[var(--brand-ink)]">
                  With Answervio
                </th>
              </tr>
            </thead>
            <tbody className="max-md:block">
              {beforeAfter.rows.map((row) => (
                <tr key={row.stage} className="border-t border-[var(--line)] max-md:grid max-md:gap-3 max-md:p-5 max-md:first:border-t-0">
                  <th scope="row" className="text-left px-6 py-5 align-top font-[600] max-md:p-0 md:text-[1.0625rem]">
                    {row.stage}
                  </th>
                  <td className="px-6 py-5 align-top text-[var(--ink-2)] max-md:p-0">
                    <span className="flex gap-3">
                      <span aria-hidden="true" className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[var(--mist-2)]">
                        <Minus className="h-3 w-3 text-[var(--ink-3)]" strokeWidth={3} />
                      </span>
                      <span>
                        <span className="sr-only md:hidden">Without Answervio: </span>
                        {row.before}
                      </span>
                    </span>
                  </td>
                  <td className="bg-[rgb(229_244_238/0.45)] px-6 py-5 align-top font-[500] max-md:rounded-[var(--r-s)] max-md:p-3">
                    <span className="flex gap-3">
                      <span aria-hidden="true" className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-[var(--brand)]">
                        <Check className="h-3 w-3 text-white" strokeWidth={3.5} />
                      </span>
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
      </div>
    </section>
  );
}
