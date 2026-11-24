"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, PhoneIncoming, Play, RotateCcw, StepForward } from "lucide-react";
import type { CallExample } from "@/content/types";
import { JobSheet } from "./JobSheet";
import { Transcript } from "./Transcript";

type CallDemoProps = {
  call: CallExample;
  /** For each transcript line, the sheet rows it fills in (-1 = the status stamp). */
  revealMap: number[][];
  title?: string;
};

const STEP_MS = 1900;

export function CallDemo({ call, revealMap, title = "Example call" }: CallDemoProps) {
  const total = call.lines.length;
  // `step` = number of lines heard. Starts complete so the full call is readable without JavaScript or interaction.
  const [step, setStep] = useState(total);
  const [playRequested, setPlayRequested] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const timer = useRef<number | null>(null);
  const playing = playRequested && step < total;

  const revealed = call.sheet.rows.map((_, rowIndex) =>
    revealMap.slice(0, step).some((rows) => rows.includes(rowIndex)),
  );
  const stamped = revealMap.slice(0, step).some((rows) => rows.includes(-1));

  useEffect(() => {
    if (!playing) return;
    timer.current = window.setTimeout(() => setStep((s) => s + 1), step === 0 ? 350 : STEP_MS);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [playing, step]);

  let announcement = "";
  if (interacted && step > 0) {
    const line = call.lines[step - 1];
    const who = line.who === "caller" ? "Caller" : "Answervio";
    const done = step === total ? ` ${call.sheet.status}. ${call.sheet.statusNote}.` : "";
    announcement = `${who}: ${line.text}${done}`;
  }

  const play = () => {
    setInteracted(true);
    if (step >= total) setStep(0);
    setPlayRequested(true);
  };
  const pause = () => setPlayRequested(false);
  const next = () => {
    setInteracted(true);
    setPlayRequested(false);
    setStep((s) => (s >= total ? 1 : s + 1));
  };
  const restart = () => {
    setInteracted(true);
    setPlayRequested(false);
    setStep(0);
  };

  const status = step === total ? "Call complete" : step === 0 ? "Ready" : `Line ${step} of ${total}`;

  return (
    <div className="call-demo grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10" data-playing={playing} data-interacted={interacted}>
      <div className="call-window">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line-night)] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-[var(--night-3)] text-[var(--signal)]">
              <PhoneIncoming className="h-[18px] w-[18px]" strokeWidth={2} />
            </span>
            <div>
              <p className="font-[600]">{title}</p>
              <p className="text-[0.8125rem] text-[var(--on-night-2)]">Illustrative script, not a recording</p>
            </div>
          </div>
          <p className="mono tabular rounded-full bg-[var(--night-3)] px-3 py-1.5 text-[var(--on-night-2)]" aria-hidden="true">
            {status}
          </p>
        </div>

        <div className="px-4 py-3 sm:px-6 sm:py-4">
          <Transcript lines={call.lines} current={step >= total ? undefined : step} />
        </div>

        <div className="flex flex-wrap gap-2 border-t border-[var(--line-night)] px-5 py-4 sm:px-6">
          {playing ? (
            <button type="button" onClick={pause} className="btn btn-primary btn-sm">
              <Pause aria-hidden="true" strokeWidth={2.25} />
              Pause
            </button>
          ) : (
            <button type="button" onClick={play} className="btn btn-primary btn-sm">
              <Play aria-hidden="true" strokeWidth={2.25} />
              {step > 0 && step < total ? "Resume" : "Play the call"}
            </button>
          )}
          <button type="button" onClick={next} className="btn btn-outline btn-sm">
            <StepForward aria-hidden="true" strokeWidth={2.25} />
            Next line
          </button>
          <button type="button" onClick={restart} className="btn btn-outline btn-sm" disabled={step === 0 && !playing}>
            <RotateCcw aria-hidden="true" strokeWidth={2.25} />
            Start again
          </button>
        </div>
      </div>

      <div className="lg:pt-10">
        <JobSheet sheet={call.sheet} revealed={revealed} stamped={stamped} className="demo-sheet" />
        {call.aside ? <p className="mt-4 text-[0.9375rem] text-[var(--on-night-2)]">{call.aside}</p> : null}
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
