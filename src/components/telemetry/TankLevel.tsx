interface TankLevelProps {
  /** 0 - 100 */
  level: number;
  /** leitura em metros */
  meters: number;
  capacity: string;
}

export function TankLevel({ level, meters, capacity }: TankLevelProps) {
  const clamped = Math.max(0, Math.min(100, level));
  const marks = [100, 75, 50, 25, 0];

  return (
    <div className="flex flex-1 items-stretch gap-5 sm:gap-7">
      {/* escala */}
      <ul className="flex w-8 shrink-0 flex-col justify-between py-1 text-right text-[10px] tabular-nums text-muted-foreground">
        {marks.map((m) => (
          <li key={m} className="leading-none">
            {m}%
          </li>
        ))}
      </ul>

      {/* cilindro */}
      <div className="relative w-20 shrink-0 py-2 sm:w-24">
        <div className="relative h-full">
          {/* corpo */}
          <div
            className="relative h-full overflow-hidden border border-border bg-tank-shell shadow-[inset_-8px_0_16px_-14px_oklch(0.3_0.03_250_/_0.45)]"
            style={{
              borderRadius: "48px / 34px",
              backgroundImage:
                "linear-gradient(90deg, color-mix(in oklab, var(--tank-shell) 60%, white), var(--tank-shell) 45%, var(--tank-shell-dark))",
            }}
          >
            {/* água */}
            <div
              className="absolute inset-x-0 bottom-0 transition-[height] duration-1000 ease-out"
              style={{ height: `${clamped}%`, background: "var(--gradient-water)" }}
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
              <span
                className="absolute inset-x-0 top-0 h-2 bg-white/25"
                style={{ borderRadius: "48px / 8px" }}
              />
              {/* sombreado cilíndrico da água */}
              <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.35),rgba(255,255,255,0)_38%,rgba(0,0,0,0.12))]" />
            </div>

            {/* marcações internas */}
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between py-3">
              {marks.map((m) => (
                <span
                  key={m}
                  className="mx-auto block h-px w-2/3 bg-foreground/10 first:opacity-0 last:opacity-0"
                />
              ))}
            </div>
          </div>

          {/* tampa elíptica */}
          <div
            className="pointer-events-none absolute -top-1 inset-x-2 h-3 border border-border bg-card"
            style={{ borderRadius: "48px / 12px" }}
          />
        </div>
      </div>


      {/* números */}
      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
        <div>
          <p className="font-display text-5xl font-semibold tabular-nums leading-none text-foreground">
            {clamped.toFixed(1)}
            <span className="ml-1 text-2xl font-medium text-muted-foreground">%</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground tabular-nums">
            Coluna d&apos;água:{" "}
            <span className="font-medium text-foreground">{meters.toFixed(2)} m</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Capacidade: <span className="font-medium text-foreground">{capacity}</span>
          </p>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-md bg-muted/60 px-3 py-2">
            <dt className="text-muted-foreground">Mín. 24h</dt>
            <dd className="font-display text-sm font-semibold tabular-nums">62,4 %</dd>
          </div>
          <div className="rounded-md bg-muted/60 px-3 py-2">
            <dt className="text-muted-foreground">Máx. 24h</dt>
            <dd className="font-display text-sm font-semibold tabular-nums">96,1 %</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
