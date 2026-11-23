import { Check } from "lucide-react";
import type { JobSheet as JobSheetData } from "@/content/types";

type JobSheetProps = {
  sheet: JobSheetData;
  /** Row indexes that are filled in. Omit to show every row. */
  revealed?: boolean[];
  stamped?: boolean;
  className?: string;
  headingLevel?: "h3" | "p";
};

export function JobSheet({ sheet, revealed, stamped = true, className = "", headingLevel = "p" }: JobSheetProps) {
  const Title = headingLevel;
  return (
    <div className={`docket ${className}`}>
      <div className="docket-head">
        <Title className="docket-title m-0">{sheet.title}</Title>
        <span className="text-[0.75rem] font-[600] text-[var(--ink-3)]">Illustrative {sheet.reference.toLowerCase()}</span>
      </div>
      <dl className="m-0">
        {sheet.rows.map((row, i) => {
          const shown = revealed ? revealed[i] : true;
          return (
            <div key={row.label} className="docket-row" data-filled={shown ? "true" : "false"}>
              <dt>{row.label}</dt>
              <dd>
                <span className="sheet-value">{row.value}</span>
              </dd>
            </div>
          );
        })}
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t-[1.5px] border-[var(--ink)] px-[1.1rem] py-3">
        <span className="stamp" data-stamped={stamped ? "true" : "false"}>
          <Check aria-hidden="true" className="h-4 w-4" strokeWidth={3} />
          {sheet.status}
        </span>
        <span className="text-[0.8125rem] text-[var(--ink-2)]">{stamped ? sheet.statusNote : "Call in progress"}</span>
      </div>
    </div>
  );
}
