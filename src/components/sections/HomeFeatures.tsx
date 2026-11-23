import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeFeatures } from "@/content/home";
import { AnswerVisual, DetailsVisual, DiaryVisual, TransferVisual } from "./FeatureVisuals";

const visuals = {
  everyday: AnswerVisual,
  appointments: DiaryVisual,
  details: DetailsVisual,
  important: TransferVisual,
} as const;

export function HomeFeatures() {
  return (
    <section className="section" aria-labelledby="features-heading">
      <div className="wrap">
        <h2 id="features-heading" className="h2 max-w-[22ch]">
          {homeFeatures.heading}
        </h2>

        <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:mt-20 lg:gap-x-16 lg:gap-y-20">
          {homeFeatures.items.map((item, i) => {
            const Visual = visuals[item.key];
            return (
              <article key={item.key} className={`grid content-start gap-6 ${i % 2 === 1 ? "md:mt-16" : ""}`}>
                <div className="rounded-[var(--radius-l)] bg-[var(--paper-2)] p-5 sm:p-7">
                  <Visual />
                </div>
                <div>
                  <h3 className="h3">{item.title}</h3>
                  <p className="mt-3 max-w-[46ch] text-[var(--ink-2)]">{item.body}</p>
                  <Link href={item.href} className="text-link mt-4 inline-flex items-center gap-1.5">
                    More on {item.title.split(",")[0].toLowerCase()}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
