export type Speaker = "caller" | "answervio";

export type CallLine = { who: Speaker; text: string };

export type SheetStatus = "Booked" | "Message taken" | "Put through" | "Visit booked";

export type JobSheet = {
  title: string;
  reference: string;
  rows: { label: string; value: string }[];
  status: SheetStatus;
  statusNote: string;
};

export type CallExample = {
  lines: CallLine[];
  sheet: JobSheet;
  /** Plain note on what would change for an urgent version of this call. */
  aside?: string;
};

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type QA = { q: string; a: string };
