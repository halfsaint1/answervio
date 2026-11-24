"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type FeatureTab = {
  key: string;
  label: string;
  icon: ReactNode;
  panel: ReactNode;
};

/** WAI-ARIA tabs with automatic activation. Every panel is server-rendered; inactive ones are `hidden`. */
export function FeatureTabs({ tabs, label }: { tabs: FeatureTab[]; label: string }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    const next = (i + tabs.length) % tabs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") select(active + 1);
    else if (e.key === "ArrowLeft") select(active - 1);
    else if (e.key === "Home") select(0);
    else if (e.key === "End") select(tabs.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div>
      <div className="flex justify-center">
        <div role="tablist" aria-label={label} className="tablist" onKeyDown={onKeyDown}>
          {tabs.map((t, i) => (
            <button
              key={t.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${t.key}`}
              aria-selected={i === active}
              aria-controls={`${baseId}-panel-${t.key}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className="tab"
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-10 md:mt-12">
        {tabs.map((t, i) => (
          <div
            key={t.key}
            role="tabpanel"
            id={`${baseId}-panel-${t.key}`}
            aria-labelledby={`${baseId}-tab-${t.key}`}
            hidden={i !== active}
            tabIndex={0}
            className="tabpanel rounded-[var(--r-l)] outline-offset-4"
          >
            {t.panel}
          </div>
        ))}
      </div>
    </div>
  );
}
