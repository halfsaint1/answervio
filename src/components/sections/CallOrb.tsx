"use client";

import { Phone } from "lucide-react";
import { LobbyStackWidget } from "@/components/product/LobbyStackWidget";
import { homeHero } from "@/content/home";

/** One irregular closed ring, reused at four scales so the ripple looks drawn. */
const RING =
  "M200 22c62 0 118 34 146 88 28 54 24 122-12 172-36 50-98 76-158 68-60-8-110-48-128-104C30 190 44 122 88 76c30-32 70-54 112-54Z";

type TriggerProps = {
  live: boolean;
  ready: boolean;
  open: () => void;
  className: string;
  label: string;
  children: React.ReactNode;
};

/** Only offer the voice control when the widget is available. */
function Trigger({ live, ready, open, className, label, children }: TriggerProps) {
  if (live) {
    return (
      <button type="button" onClick={open} disabled={!ready} className={className} aria-label={label}>
        {children}
      </button>
    );
  }
  return null;
}

export function CallOrb() {
  return (
    <LobbyStackWidget color="#103d34">
      {({ open, ready, configured, failed }) => {
        const live = configured && !failed;
        const label = live ? (ready ? homeHero.orbLabel : "Loading…") : "Hear it answer";
        return (
          <div className="call-orb">
            <svg viewBox="0 0 400 400" className="call-orb-ripple" aria-hidden="true" focusable="false">
              <path className="ring ring-4" d={RING} fill="#f7f4ef" />
              <path
                className="ring ring-3"
                d={RING}
                fill="#f1ece3"
                transform="translate(200 200) scale(0.86) rotate(18) translate(-200 -200)"
              />
              <path
                className="ring ring-2"
                d={RING}
                fill="#eae3d7"
                transform="translate(200 200) scale(0.72) rotate(-14) translate(-200 -200)"
              />
              <path
                className="ring ring-1"
                d={RING}
                fill="#e3dacb"
                transform="translate(200 200) scale(0.58) rotate(32) translate(-200 -200)"
              />
            </svg>

            <div className="call-orb-core">
              <Trigger
                live={live}
                ready={ready}
                open={open}
                className="call-orb-btn"
                label="Start a call with the receptionist"
              >
                <Phone className="size-8" strokeWidth={1.75} />
              </Trigger>
            </div>

            <Trigger
              live={live}
              ready={ready}
              open={open}
              className="call-orb-pill"
              label={label}
            >
              <Phone className="size-[15px]" strokeWidth={2} />
              {label}
            </Trigger>
          </div>
        );
      }}
    </LobbyStackWidget>
  );
}
