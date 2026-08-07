import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type State = "normal" | "warn" | "alarm" | "idle";

const dotColor: Record<State, string> = {
  normal: "bg-signal",
  warn: "bg-warn",
  alarm: "bg-destructive",
  idle: "bg-muted-foreground/40",
};

export function StatCard({
  title,
  state = "normal",
  icon,
  action,
  limits = false,
  limitPercent = 0,
  className,
  children,
}: {
  title: string;
  state?: State;
  icon?: ReactNode;
  action?: ReactNode;
  /** mostra faixa verde/amarelo/vermelho de limites de operação */
  limits?: boolean;
  /** 0-100, posição do marcador na faixa */
  limitPercent?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={cn(
        "flex flex-col rounded-lg border border-border bg-card p-5 shadow-[0_1px_2px_0_oklch(0.4_0.03_250_/_0.06)]",
        className,
      )}
    >
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className={cn("size-1.5 shrink-0 rounded-full", dotColor[state])} />
          <h2 className="truncate text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            {title}
          </h2>
        </div>
        <div className="shrink-0 text-muted-foreground/70">{action ?? icon}</div>
      </header>

      <div className="mt-4 flex flex-1 flex-col">{children}</div>

      {limits && (
        <div className="mt-5">
          <div className="relative flex h-1.5 gap-0.5 overflow-hidden rounded-full">
            <span className="h-full flex-[6] rounded-l-full bg-signal/70" />
            <span className="h-full flex-[2] bg-warn/70" />
            <span className="h-full flex-[2] rounded-r-full bg-destructive/70" />
          </div>
          <div className="relative mt-1 h-2">
            <span
              className="absolute top-0 -ml-1 size-2 rounded-full border-2 border-card bg-foreground"
              style={{ left: `${Math.max(0, Math.min(100, limitPercent))}%` }}
            />
          </div>
        </div>
      )}
    </section>
  );
}

export function KpiCard({
  title,
  value,
  unit,
  hint,
  icon,
  state = "normal",
  limits,
  limitPercent,
}: {
  title: string;
  value: string;
  unit?: string;
  hint?: string;
  icon?: ReactNode;
  state?: State;
  limits?: boolean;
  limitPercent?: number;
}) {
  return (
    <StatCard
      title={title}
      icon={icon}
      state={state}
      limits={limits ?? false}
      limitPercent={limitPercent ?? 0}
    >
      <p className="font-display text-3xl font-semibold tabular-nums leading-none text-foreground">
        {value}
        {unit && <span className="ml-1 text-base font-medium text-muted-foreground">{unit}</span>}
      </p>
      {hint && <p className="mt-2 text-xs text-muted-foreground">{hint}</p>}
    </StatCard>
  );
}
