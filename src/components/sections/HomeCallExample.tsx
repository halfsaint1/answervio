import { CallDemo } from "@/components/product/CallDemo";
import { demoCall, demoRevealMap } from "@/content/home";

/** Illustrative call walk-through — full transcript is in the HTML for crawlers and no-JS users. */
export function HomeCallExample() {
  return (
    <section className="on-night border-t border-[var(--line)] bg-[var(--night)] py-16 md:py-24" aria-labelledby="demo-heading">
      <div className="wrap">
        <div className="section-head text-center">
          <p className="eyebrow">Illustrative example</p>
          <h2 id="demo-heading" className="h2 mx-auto max-w-[20ch] text-[var(--on-night)]">
            One call, start to finish.
          </h2>
          <p className="lead mx-auto max-w-[46ch] text-[var(--on-night-2)]">
            Play the call or step through it line by line. The job sheet fills in as the details are given. This is an example
            script, not a recording.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-[64rem]">
          <CallDemo call={demoCall} revealMap={demoRevealMap} title="Example call: boiler repair" />
        </div>
      </div>
    </section>
  );
}