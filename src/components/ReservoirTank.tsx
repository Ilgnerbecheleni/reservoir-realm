interface ReservoirTankProps {
  /** 0 - 100 */
  level: number;
}

function Wave({ className, style }: { className: string; style?: React.CSSProperties }) {
  return (
    <div className={className} style={style}>
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="h-full w-[200%]"
        aria-hidden="true"
      >
        <path
          d="M0,30 C150,60 250,0 400,30 C550,60 650,0 800,30 C950,60 1050,0 1200,30 L1200,60 L0,60 Z"
          fill="currentColor"
        />
        <path
          d="M1200,30 C1350,60 1450,0 1600,30 C1750,60 1850,0 2000,30 C2150,60 2250,0 2400,30 L2400,60 L1200,60 Z"
          fill="currentColor"
          transform="translate(-1200 0)"
        />
      </svg>
    </div>
  );
}

export function ReservoirTank({ level }: ReservoirTankProps) {
  const clamped = Math.max(0, Math.min(100, level));

  return (
    <div className="relative mx-auto w-full max-w-[280px] select-none">
      {/* corpo do tanque */}
      <div
        className="relative h-[340px] overflow-hidden rounded-[999px/64px] border border-border/80"
        style={{
          background:
            "linear-gradient(90deg, color-mix(in oklab, var(--card) 60%, black 40%) 0%, color-mix(in oklab, var(--card) 100%, white 6%) 28%, color-mix(in oklab, var(--card) 92%, white 12%) 46%, color-mix(in oklab, var(--card) 70%, black 30%) 82%, color-mix(in oklab, var(--card) 55%, black 45%) 100%)",
          boxShadow: "var(--shadow-panel), inset 0 2px 12px rgb(255 255 255 / 0.07)",
        }}
      >
        {/* água */}
        <div
          className="absolute inset-x-0 bottom-0 transition-[height] duration-1000 ease-out"
          style={{ height: `${clamped}%` }}
        >
          {/* superfície ondulada */}
          <div className="absolute -top-4 left-0 h-8 w-full overflow-hidden">
            <Wave className="absolute inset-0 h-8 animate-wave-a text-water/70" />
            <Wave className="absolute inset-0 h-8 animate-wave-b text-water" style={{ top: 4 }} />
          </div>

          <div
            className="h-full w-full"
            style={{
              background: "var(--gradient-water)",
              boxShadow: "inset 0 -28px 40px -20px oklch(0.2 0.08 250 / 0.9)",
            }}
          />

          {/* elipse da superfície (perspectiva 3d) */}
          <div className="pointer-events-none absolute -top-[10px] left-1/2 h-5 w-[86%] -translate-x-1/2 rounded-[50%] bg-water-foam/25 blur-[1px]" />

          {/* bolhas */}
          {[12, 34, 56, 74, 88].map((left, i) => (
            <span
              key={left}
              className="absolute bottom-2 block rounded-full bg-water-foam/50 animate-rise"
              style={{
                left: `${left}%`,
                width: 5 + (i % 3) * 3,
                height: 5 + (i % 3) * 3,
                animationDelay: `${i * 1.1}s`,
                animationDuration: `${5 + i}s`,
              }}
            />
          ))}
        </div>

        {/* reflexo do vidro */}
        <div className="pointer-events-none absolute inset-y-4 left-[16%] w-6 rounded-full bg-white/12 blur-[3px]" />
        <div className="pointer-events-none absolute inset-y-8 right-[14%] w-2 rounded-full bg-white/8 blur-[2px]" />

        {/* marcações */}
        <div className="pointer-events-none absolute inset-y-0 right-3 flex flex-col justify-between py-6">
          {[100, 75, 50, 25, 0].map((m) => (
            <div key={m} className="flex items-center justify-end gap-1.5">
              <span className="font-mono text-[10px] text-muted-foreground">{m}</span>
              <span className="block h-px w-4 bg-border" />
            </div>
          ))}
        </div>

        {/* leitura central */}
        <div className="pointer-events-none absolute inset-x-0 top-10 text-center animate-bob">
          <div className="font-display text-5xl font-bold tabular-nums text-foreground drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            {clamped.toFixed(1)}
            <span className="text-2xl text-muted-foreground">%</span>
          </div>
          <p className="mt-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">nível atual</p>
        </div>
      </div>

      {/* topo elíptico */}
      <div className="pointer-events-none absolute -top-3 left-1/2 h-7 w-[92%] -translate-x-1/2 rounded-[50%] border border-border bg-secondary/80" />
      {/* base */}
      <div className="mx-auto -mt-3 h-6 w-[96%] rounded-[50%] bg-secondary/70 blur-[1px]" />
      <div
        className="mx-auto mt-2 h-6 w-[70%] rounded-[50%] opacity-60 blur-xl"
        style={{ background: "var(--shadow-glow)" }}
      />
    </div>
  );
}
