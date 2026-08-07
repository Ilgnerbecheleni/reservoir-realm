interface ReservoirTankProps {
  /** 0 - 100 */
  level: number;
  /** texto secundário abaixo do percentual, ex: "1.68m" */
  reading?: string;
  status?: string;
}

export function ReservoirTank({ level, reading, status = "Normal" }: ReservoirTankProps) {
  const clamped = Math.max(0, Math.min(100, level));

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[168px] select-none">
        {/* tampa */}
        <div className="mx-auto h-3 w-16 rounded-t-md bg-tank-shell" />
        <div className="mx-auto -mt-1 h-2 w-24 rounded-full bg-tank-shell-dark" />

        {/* corpo */}
        <div className="relative mt-1 h-[190px] overflow-hidden rounded-b-[28px] rounded-t-[18px] bg-tank-shell shadow-[inset_-14px_0_24px_-12px_rgba(0,0,0,0.25)]">
          {/* água */}
          <div
            className="absolute inset-x-0 bottom-0 transition-[height] duration-1000 ease-out"
            style={{
              height: `${clamped}%`,
              background: "var(--gradient-water)",
            }}
          >
            {/* superfície ondulada */}
            <div className="absolute -top-2 left-0 h-4 w-full overflow-hidden">
              <svg
                viewBox="0 0 1200 60"
                preserveAspectRatio="none"
                className="h-4 w-[200%] animate-wave-a text-water"
                aria-hidden="true"
              >
                <path
                  d="M0,30 C150,60 250,0 400,30 C550,60 650,0 800,30 C950,60 1050,0 1200,30 L1200,60 L0,60 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>

          {/* aros do tanque */}
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-around py-4">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="block h-px w-full bg-black/10" />
            ))}
          </div>

          {/* brilho lateral */}
          <div className="pointer-events-none absolute inset-y-3 left-4 w-3 rounded-full bg-white/35 blur-[2px]" />

          {/* leitura */}
          <div className="pointer-events-none absolute inset-x-0 bottom-8 text-center">
            <div className="font-display text-4xl font-bold tabular-nums text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]">
              {Math.round(clamped)}%
            </div>
            {reading && (
              <p className="text-lg font-semibold text-white/90 tabular-nums">{reading}</p>
            )}
          </div>
        </div>

        {/* base */}
        <div className="mx-auto h-2 w-[88%] rounded-b-lg bg-tank-shell-dark" />
      </div>

      <span className="mt-4 rounded bg-signal/15 px-2 py-0.5 text-xs font-medium text-signal">
        {status}
      </span>
    </div>
  );
}
