type PatternProps = {
  className?: string;
  color?: string;
  flip?: boolean;
};

/** A restrained Kente/Bamileke-inspired geometric divider. */
export function PatternDivider({ className = "", color = "currentColor", flip = false }: PatternProps) {
  return (
    <div className={`pattern-divider ${flip ? "rotate-180" : ""} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 34" preserveAspectRatio="none" fill="none">
        {Array.from({ length: 30 }).map((_, index) => {
          const x = index * 48;
          return (
            <g key={x} stroke={color} strokeWidth="1.5">
              <path d={`M${x} 17l12-12 12 12-12 12-12-12Z`} />
              <path d={`M${x + 24} 17h24`} />
              <path d={`M${x + 6} 17h12M${x + 12} 11v12`} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function SpiceIllustration({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 140" fill="none" aria-hidden="true">
      <path d="M60 128C58 92 61 57 73 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M69 45C43 43 28 28 30 8C55 9 71 22 69 45Z" fill="currentColor" opacity=".16" stroke="currentColor" strokeWidth="2" />
      <path d="M65 72C91 69 107 54 105 33C81 35 65 49 65 72Z" fill="currentColor" opacity=".22" stroke="currentColor" strokeWidth="2" />
      <path d="M60 101C36 99 21 85 22 65C46 66 61 80 60 101Z" fill="currentColor" opacity=".14" stroke="currentColor" strokeWidth="2" />
      <circle cx="87" cy="16" r="4" fill="currentColor" />
      <circle cx="26" cy="43" r="3" fill="currentColor" opacity=".6" />
      <circle cx="99" cy="89" r="3" fill="currentColor" opacity=".6" />
    </svg>
  );
}

export function PlantainIllustration({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 150 120" fill="none" aria-hidden="true">
      <path d="M21 91C42 42 87 18 132 25C119 67 82 96 35 101" fill="currentColor" opacity=".12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M29 96C54 56 88 34 126 29" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M48 79L43 61M68 63L64 44M89 49L87 31M108 39L109 23" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity=".7" />
      <circle cx="24" cy="25" r="3" fill="currentColor" opacity=".6" />
      <circle cx="139" cy="78" r="4" fill="currentColor" opacity=".5" />
    </svg>
  );
}
