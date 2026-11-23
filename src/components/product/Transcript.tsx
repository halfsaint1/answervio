import type { CallLine } from "@/content/types";

const speaker = (who: CallLine["who"]) => (who === "caller" ? "Caller" : "Answervio");

export function Transcript({ lines, current }: { lines: CallLine[]; current?: number }) {
  return (
    <ol className="m-0 list-none p-0">
      {lines.map((line, i) => {
        const state = current === undefined ? "done" : i < current ? "done" : i === current ? "current" : "pending";
        return (
          <li key={i} className={`turn ${line.who === "answervio" ? "turn-ai" : ""}`} data-state={state}>
            <span className="turn-who">{speaker(line.who)}</span>
            <p>{line.text}</p>
          </li>
        );
      })}
    </ol>
  );
}
