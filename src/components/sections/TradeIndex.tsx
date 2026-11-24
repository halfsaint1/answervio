import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trades } from "@/content/trades";

export function TradeIndex({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {trades.map((trade) => (
        <li key={trade.slug} className="flex">
          <Link
            href={`/solutions/${trade.slug}`}
            className="card card-lift group flex w-full flex-col overflow-hidden p-2 no-underline"
          >
            <span className="photo block aspect-[16/10] rounded-[calc(var(--r-m)-4px)]">
              <Image
                src={trade.hero.photo.src}
                alt=""
                fill
                sizes="(min-width: 1200px) 380px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </span>
            <span className="flex flex-1 flex-col px-3 pt-4 pb-3">
              <Heading className="h3 flex items-center justify-between gap-2">
                {trade.name}
                <span aria-hidden="true" className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[var(--mist-2)] transition-colors group-hover:bg-[var(--ink)] group-hover:text-white">
                  <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
                </span>
              </Heading>
              <span className="body-muted mt-2 text-[0.96875rem]">{trade.indexLine}</span>
              <span className="mt-4 rounded-[var(--r-s)] bg-[var(--sand)] px-3 py-2.5 text-[0.875rem] text-[var(--ink-2)] max-sm:hidden">
                {trade.indexExample}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
