type LogoProps = {
  /** "dark" for white and mist backgrounds, "light" for night bands. */
  tone?: "light" | "dark";
  className?: string;
};

export function LogoMark({ tone = "dark", className }: LogoProps) {
  const tile = tone === "light" ? "#ffffff" : "var(--ink)";
  const handset = tone === "light" ? "var(--ink)" : "#ffffff";
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={className}>
      <rect width="32" height="32" rx="9" fill={tile} />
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

export function Logo({ tone = "dark", className }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark tone={tone} className="h-8 w-8 shrink-0" />
      <span className="text-[1.3125rem] leading-none font-[650] tracking-[-0.03em]">Answervio</span>
    </span>
  );
}
