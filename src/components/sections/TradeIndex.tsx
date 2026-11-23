import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trades } from "@/content/trades";

export function TradeIndex({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
      {trades.map((trade) => (
        <li key={trade.slug}>
          <Link
            href={`/solutions/${trade.slug}`}
            className="group grid grid-cols-[96px_1fr] gap-5 border-t border-[var(--rule-strong)] py-6 no-underline sm:grid-cols-[148px_1fr] sm:gap-6"
          >
            <span className="photo aspect-[4/5] rounded-[var(--radius-m)]">
              <Image
                src={trade.hero.photo.src}
                alt=""
                fill
                sizes="(min-width: 640px) 148px, 96px"
                className="transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </span>
            <span className="flex flex-col">
              <Heading className="h3 flex items-center gap-2">
                {trade.name}
                <ArrowRight
                  aria-hidden="true"
                  className="h-5 w-5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1 motion-reduce:transition-none"
                  strokeWidth={2.25}
                />
              </Heading>
              <span className="mt-2 text-[var(--ink-2)]">{trade.indexLine}</span>
              <span className="mt-3 text-[0.9375rem] text-[var(--ink-3)] italic max-sm:hidden">{trade.indexExample}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
