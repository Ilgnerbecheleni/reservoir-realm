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
    <div className="flex flex-1 items-stretch gap-6">
      {/* coluna vertical do tanque */}
      <div className="flex w-24 shrink-0 flex-col">
        <div className="relative flex-1 overflow-hidden rounded-md border border-border bg-muted/60">
          <div
            className="absolute inset-x-0 bottom-0 transition-[height] duration-1000 ease-out"
            style={{ height: `${clamped}%`, background: "var(--gradient-water)" }}
          >
            <div className="absolute -top-1.5 left-0 h-3 w-full overflow-hidden">
              <svg
                viewBox="0 0 1200 60"
                preserveAspectRatio="none"
                className="h-3 w-[200%] animate-wave-a text-water"
                aria-hidden="true"
              >
                <path
                  d="M0,30 C150,60 250,0 400,30 C550,60 650,0 800,30 C950,60 1050,0 1200,30 L1200,60 L0,60 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between py-[1px]">
            {marks.map((m) => (
              <span key={m} className="block h-px w-full bg-border/70" />
            ))}
          </div>
        </div>
      </div>

      {/* escala + números */}
      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
        <div>
          <p className="font-display text-5xl font-semibold tabular-nums leading-none text-foreground">
            {clamped.toFixed(1)}
            <span className="ml-1 text-2xl font-medium text-muted-foreground">%</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground tabular-nums">
            Coluna d&apos;água: <span className="font-medium text-foreground">{meters.toFixed(2)} m</span>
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
