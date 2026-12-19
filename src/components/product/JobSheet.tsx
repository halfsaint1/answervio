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
    <div className={`job-card ${className}`}>
      <div className="job-card-head">
        <Title className="job-card-title m-0">{sheet.title}</Title>
        <span className="text-[0.8125rem] text-[var(--ink-3)]">Example summary</span>
      </div>
      <dl className="m-0">
        {sheet.rows.map((row, i) => {
          const shown = revealed ? revealed[i] : true;
          return (
            <div key={row.label} className="sheet-row" data-filled={shown ? "true" : "false"}>
              <dt>{row.label}</dt>
              <dd>
                <span className="sheet-value">{row.value}</span>
              </dd>
            </div>
          );
        })}
      </dl>
      <div className="job-card-foot">
        <span className="sheet-status" data-stamped={stamped ? "true" : "false"}>
          <Check aria-hidden="true" className="h-4 w-4" strokeWidth={3} />
          {sheet.status}
        </span>
        <span className="text-[0.8125rem] text-[var(--ink-2)]">{stamped ? sheet.statusNote : "Call in progress"}</span>
      </div>
    </div>
  );
}
