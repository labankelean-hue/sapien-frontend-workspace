/** Sapien Agro Suite brand mark: sprouting leaves over a sunrise of crop rows. */
export function SapienMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Sapien Agro Suite">
      <path d="M32 30 C 30 20, 22 14, 12 15 C 13 25, 21 31, 32 30 Z" fill="var(--success)" />
      <path d="M32 30 C 34 18, 43 11, 54 12 C 53 24, 44 31, 32 30 Z" fill="oklch(0.65 0.17 140)" />
      <path d="M32 31 L32 22" stroke="oklch(0.65 0.17 140)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M6 40 Q32 26 58 40" fill="none" stroke="var(--primary)" strokeWidth="5" strokeLinecap="round" />
      <path d="M10 49 Q32 37 54 49" fill="none" stroke="var(--primary)" strokeWidth="5" strokeLinecap="round" />
      <path d="M16 57 Q32 48 48 57" fill="none" stroke="var(--primary)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function SapienLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex flex-col items-center text-center leading-none">
      <SapienMark className={compact ? "h-9 w-9" : "h-14 w-14"} />
      {!compact && (
        <>
          <div className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight">
            <span className="text-sidebar-foreground">SAPIEN</span>{" "}
            <span className="text-primary">AGRO</span>
          </div>
          <div className="mt-1 text-[11px] font-semibold tracking-[0.45em] text-sidebar-foreground/90">
            SUITE
          </div>
          <div className="mt-2 text-[10px] text-sidebar-foreground/60">Grow · Trade · Prosper</div>
        </>
      )}
    </div>
  );
}
