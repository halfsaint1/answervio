type LogoProps = {
  tone?: "light" | "dark";
  className?: string;
  wordmarkOnly?: boolean;
};

// The crossbar of the A loops back on itself like a telephone cord.
export function LogoMark({ tone = "dark", className }: Omit<LogoProps, "wordmarkOnly">) {
  return (
    <svg viewBox="0 0 48 44" fill="none" strokeLinecap="round" className={className} aria-hidden="true">
      <path
        stroke={tone === "light" ? "#fff" : "#103d34"}
        strokeWidth="6.8"
        d="M4 36 14 13C18 3 27 4 29 14L33 30C35 39 41 38 44 30M31 24C29 16 17 17 16 28C15 39 28 40 32 28"
      />
      <path stroke="#eba526" strokeWidth="4.5" d="m36 10 3-5m1 12 5-2" />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "", wordmarkOnly }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 align-middle leading-none ${tone === "light" ? "text-white" : "text-[#103d34]"} ${className}`}>
      {!wordmarkOnly && <LogoMark tone={tone} className="w-[1.35em] text-[1.8rem]" />}
      <span className="text-[1.825rem] font-bold tracking-[-0.065em]">answervio</span>
    </span>
  );
}
