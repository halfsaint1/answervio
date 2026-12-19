import Link from "next/link";
import { TradeIndex } from "@/components/sections/TradeIndex";

export function HomeTrades() {
  return (
    <section className="section border-t border-[var(--line)] bg-white" aria-labelledby="trades-heading">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Trades</p>
          <h2 id="trades-heading" className="h2 max-w-[22ch]">
            Built for the way your trade works.
          </h2>
          <p className="lead">Each trade has its own page, with a realistic call example and FAQs.</p>
        </div>
        <div className="mt-12">
          <TradeIndex headingLevel="h3" />
        </div>
        <p className="mt-10 text-center">
          <Link href="/solutions" className="text-link">
            All solutions
          </Link>
        </p>
      </div>
    </section>
  );
}
