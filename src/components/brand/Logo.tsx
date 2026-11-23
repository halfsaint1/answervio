type LogoProps = {
  /** "light" for use on petrol backgrounds, "dark" for paper. */
  tone?: "light" | "dark";
  className?: string;
};

export function LogoMark({ tone = "light", className }: LogoProps) {
  const tile = tone === "light" ? "var(--on-petrol)" : "var(--petrol)";
  const handset = tone === "light" ? "var(--petrol)" : "var(--on-petrol)";
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={className}>
      <rect width="32" height="32" rx="7" fill={tile} />
      <g transform="translate(5.2 6.4) scale(0.86)">
        <path
          d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
          fill="none"
          stroke={handset}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <circle cx="23.2" cy="9" r="3.4" fill="var(--signal)" />
    </svg>
  );
}

export function Logo({ tone = "light", className }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark tone={tone} className="h-8 w-8 shrink-0" />
      <span
        className="text-[1.375rem] leading-none font-[720] tracking-[-0.02em]"
        style={{ fontVariationSettings: '"wdth" 82' }}
      >
        Answervio
      </span>
    </span>
  );
}
