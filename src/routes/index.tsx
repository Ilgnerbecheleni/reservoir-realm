import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  Droplets,
  Gauge,
  Power,
  ShieldAlert,
  Thermometer,
  Waves,
} from "lucide-react";
import { ReservoirTank } from "@/components/ReservoirTank";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Painel de Nível do Reservatório | HydroCtrl" },
      {
        name: "description",
        content:
          "Monitoramento em tempo real do nível do reservatório com tanque 3D animado, vazão, pressão e alarmes.",
      },
      { property: "og:title", content: "Painel de Nível do Reservatório | HydroCtrl" },
      {
        property: "og:description",
        content: "Supervisório com tanque 3D animado, vazão, pressão, bomba e alarmes em tempo real.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Painel,
});

const CAPACIDADE = 50000; // litros

function Metric({
  icon: Icon,
  label,
  value,
  unit,
  tone = "default",
}: {
  icon: typeof Gauge;
  label: string;
  value: string;
  unit: string;
  tone?: "default" | "signal" | "warn";
}) {
  const toneClass =
    tone === "signal" ? "text-signal" : tone === "warn" ? "text-warn" : "text-primary";
  return (
    <Card className="panel flex flex-col gap-2 rounded-2xl p-5">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
        <Icon className={`size-4 ${toneClass}`} />
        {label}
      </div>
      <p className="font-display text-3xl font-semibold tabular-nums">
        {value}
        <span className="ml-1 text-base font-normal text-muted-foreground">{unit}</span>
      </p>
    </Card>
  );
}

function Painel() {
  const [nivel, setNivel] = useState(64);
  const [bomba, setBomba] = useState(true);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setNivel((n) => {
        const delta = (bomba ? 1.6 : -1.1) + (Math.random() - 0.5);
        const next = Math.max(4, Math.min(99, n + delta));
        if (auto && next > 92) setBomba(false);
        if (auto && next < 25) setBomba(true);
        return next;
      });
    }, 1600);
    return () => clearInterval(id);
  }, [bomba, auto]);

  const status = useMemo(() => {
    if (nivel < 25) return { label: "Nível crítico", tone: "warn" as const };
    if (nivel > 92) return { label: "Próximo do transbordo", tone: "warn" as const };
    return { label: "Operação normal", tone: "signal" as const };
  }, [nivel]);

  const historico = useMemo(
    () => Array.from({ length: 28 }, (_, i) => 40 + Math.sin(i / 2.2) * 22 + (i % 4) * 2),
    [],
  );

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-5 py-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">HydroCtrl · SCADA</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Controle de Nível — Reservatório R-01</h1>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`size-2.5 animate-pulse-soft rounded-full ${
              status.tone === "warn" ? "bg-warn" : "bg-signal"
            }`}
          />
          <Badge variant="outline" className="border-border text-sm">
            {status.label}
          </Badge>
        </div>
      </header>

      <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
        <Card className="panel flex flex-col items-center rounded-3xl p-8">
          <ReservoirTank level={nivel} />
          <div className="mt-8 grid w-full grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Volume</p>
              <p className="font-display text-xl font-semibold tabular-nums">
                {Math.round((nivel / 100) * CAPACIDADE).toLocaleString("pt-BR")} L
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Capacidade</p>
              <p className="font-display text-xl font-semibold tabular-nums">
                {CAPACIDADE.toLocaleString("pt-BR")} L
              </p>
            </div>
          </div>
        </Card>

        <div className="grid content-start gap-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Metric
              icon={Waves}
              label="Vazão entrada"
              value={bomba ? "18,4" : "0,0"}
              unit="m³/h"
              tone="signal"
            />
            <Metric icon={Gauge} label="Pressão" value="2,7" unit="bar" />
            <Metric icon={Thermometer} label="Temperatura" value="21,3" unit="°C" />
            <Metric icon={Droplets} label="Consumo hoje" value="12,8" unit="m³" />
            <Metric icon={Activity} label="Horas bomba" value="146" unit="h" />
            <Metric
              icon={ShieldAlert}
              label="Alarmes"
              value={status.tone === "warn" ? "1" : "0"}
              unit="ativos"
              tone={status.tone === "warn" ? "warn" : "default"}
            />
          </div>

          <Card className="panel flex flex-col gap-6 rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Power className={`size-5 ${bomba ? "text-signal" : "text-muted-foreground"}`} />
                <div>
                  <p className="font-medium">Bomba principal</p>
                  <p className="text-sm text-muted-foreground">
                    {bomba ? "Enchendo o reservatório" : "Parada — consumo em curso"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 text-sm text-muted-foreground">
                  Modo automático
                  <Switch checked={auto} onCheckedChange={setAuto} />
                </label>
                <Button
                  variant={bomba ? "secondary" : "default"}
                  onClick={() => {
                    setAuto(false);
                    setBomba((b) => !b);
                  }}
                >
                  {bomba ? "Desligar" : "Ligar"}
                </Button>
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
                Histórico 24h
              </p>
              <div className="flex h-24 items-end gap-1">
                {historico.map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t bg-water/70 transition-all"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}
