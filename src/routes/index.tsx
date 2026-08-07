import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  Bell,
  Clock,
  Cpu,
  Droplet,
  Gauge,
  Power,
  RefreshCw,
  Signal,
  Timer,
  TrendingUp,
  Waves,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { KpiCard, StatCard } from "@/components/telemetry/StatCard";
import { TankLevel } from "@/components/telemetry/TankLevel";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Telemetria Industrial | Monitoramento de Poços e Reservatórios" },
      {
        name: "description",
        content:
          "Plataforma de telemetria IoT: nível de reservatório, status do equipamento, vazão, consumo por hora, hidrômetro, horímetro e alarmes em tempo real.",
      },
      { property: "og:title", content: "Telemetria Industrial | Monitoramento IoT" },
      {
        property: "og:description",
        content: "Dashboard de telemetria com nível, vazão, consumo, alarmes e status de comunicação.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const vazaoData = [
  { t: "00h", v: 18.2 },
  { t: "02h", v: 20.1 },
  { t: "04h", v: 17.4 },
  { t: "06h", v: 25.8 },
  { t: "08h", v: 31.2 },
  { t: "10h", v: 29.5 },
  { t: "12h", v: 33.7 },
  { t: "14h", v: 30.4 },
  { t: "16h", v: 34.9 },
  { t: "18h", v: 28.6 },
  { t: "20h", v: 22.3 },
  { t: "22h", v: 19.1 },
];

const consumoData = [
  { t: "00h", m3: 12 },
  { t: "02h", m3: 14 },
  { t: "04h", m3: 11 },
  { t: "06h", m3: 19 },
  { t: "08h", m3: 26 },
  { t: "10h", m3: 24 },
  { t: "12h", m3: 29 },
  { t: "14h", m3: 25 },
  { t: "16h", m3: 30 },
  { t: "18h", m3: 21 },
  { t: "20h", m3: 16 },
  { t: "22h", m3: 13 },
];

const chartAxis = {
  stroke: "var(--border)",
  tick: { fill: "var(--muted-foreground)", fontSize: 11 },
  tickLine: false,
  axisLine: false,
} as const;

const tooltipStyle = {
  contentStyle: {
    borderRadius: 8,
    border: "1px solid var(--border)",
    background: "var(--card)",
    fontSize: 12,
    boxShadow: "0 4px 16px -8px oklch(0.4 0.03 250 / 0.4)",
  },
  labelStyle: { color: "var(--muted-foreground)" },
} as const;

function ChartCard({
  title,
  value,
  children,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <StatCard title={title} icon={icon}>
      <p className="font-display text-2xl font-semibold tabular-nums leading-none">{value}</p>
      <div className="mt-4 h-52 w-full">{mounted ? children : null}</div>
    </StatCard>
  );
}

function Dashboard() {
  const [nivel, setNivel] = useState(84.6);
  const [ligado, setLigado] = useState(true);
  const [agora, setAgora] = useState<Date | null>(null);

  useEffect(() => {
    setAgora(new Date());
    const id = setInterval(() => {
      setAgora(new Date());
      setNivel((n) => Math.max(20, Math.min(100, n + (Math.random() - 0.5) * 0.6)));
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-border bg-card/90 backdrop-blur">
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <Waves className="size-5" />
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-sm font-semibold leading-tight">Telemetria Industrial</h1>
              <p className="truncate text-xs text-muted-foreground">Monitoramento de poços e reservatórios</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Select defaultValue="poco-03">
              <SelectTrigger className="h-9 w-[150px] text-xs sm:w-[210px]">
                <Cpu className="size-3.5 text-muted-foreground" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="poco-03">Poço 03 — Setor Norte</SelectItem>
                <SelectItem value="poco-07">Poço 07 — Setor Leste</SelectItem>
                <SelectItem value="res-01">Reservatório R1 — Centro</SelectItem>
                <SelectItem value="eeb-02">EEB 02 — Booster</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" size="icon" className="relative h-9 w-9" aria-label="Alarmes">
              <Bell className="size-4" />
              <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-destructive text-[10px] font-semibold text-destructive-foreground">
                2
              </span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6">
        {/* barra de estado */}
        <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm">
            <Signal className="size-4 text-signal" />
            <span className="text-muted-foreground">Comunicação</span>
            <span className="ml-auto flex items-center gap-1.5 font-semibold text-signal">
              <span className="size-1.5 animate-pulse-soft rounded-full bg-signal" />
              ONLINE
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm">
            <RefreshCw className="size-4 text-primary" />
            <span className="text-muted-foreground">Última atualização</span>
            <span className="ml-auto font-medium tabular-nums">
              {agora ? agora.toLocaleString("pt-BR") : "--/--/---- --:--:--"}
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm">
            <AlertTriangle className="size-4 text-warn" />
            <span className="text-muted-foreground">Alarmes ativos</span>
            <span className="ml-auto font-semibold text-warn">2 alertas</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm">
            <Activity className="size-4 text-primary" />
            <span className="text-muted-foreground">Sinal</span>
            <span className="ml-auto font-medium tabular-nums">-71 dBm · 4G</span>
          </div>
        </div>

        {/* linha principal */}
        <div className="grid gap-4 lg:grid-cols-3">
          <StatCard
            title="Nível do reservatório / poço"
            icon={<Droplet className="size-4" />}
            className="lg:col-span-2 min-h-[320px]"
            limits
            limitPercent={nivel}
          >
            <TankLevel level={nivel} meters={(nivel / 100) * 4.2} capacity="150 m³" />
          </StatCard>

          <StatCard
            title="Status do equipamento"
            state={ligado ? "normal" : "idle"}
            icon={<Power className="size-4" />}
          >
            <div className="flex flex-1 flex-col items-center justify-center py-2 text-center">
              <span
                className={`grid size-24 place-items-center rounded-full ${
                  ligado ? "bg-signal/10 text-signal" : "bg-muted text-muted-foreground"
                }`}
              >
                <Power className="size-10" />
              </span>
              <p
                className={`mt-4 font-display text-3xl font-semibold ${
                  ligado ? "text-signal" : "text-muted-foreground"
                }`}
              >
                {ligado ? "LIGADO" : "DESLIGADO"}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Bomba principal · modo automático
              </p>
              <div className="mt-5 flex w-full gap-2">
                <Button className="flex-1" size="sm" onClick={() => setLigado(true)}>
                  Ligar
                </Button>
                <Button
                  className="flex-1"
                  size="sm"
                  variant="outline"
                  onClick={() => setLigado(false)}
                >
                  Desligar
                </Button>
              </div>
            </div>
          </StatCard>
        </div>

        {/* KPIs */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <KpiCard
            title="Hidrômetro"
            value="128.472"
            unit="m³"
            hint="Leitura acumulada do medidor"
            icon={<Gauge className="size-4" />}
          />
          <KpiCard
            title="Horímetro"
            value="7.412"
            unit="h"
            hint="Tempo total de operação"
            icon={<Timer className="size-4" />}
          />
          <KpiCard
            title="Volume acumulado"
            value="1.284"
            unit="m³"
            hint="Desde o início do dia"
            icon={<Droplet className="size-4" />}
            limits
            limitPercent={68}
          />
          <KpiCard
            title="Volume do mês"
            value="34.910"
            unit="m³"
            hint="Meta mensal: 42.000 m³"
            icon={<TrendingUp className="size-4" />}
            state="warn"
            limits
            limitPercent={83}
          />
          <KpiCard
            title="Horas trabalhadas"
            value="18,4"
            unit="h"
            hint="Nas últimas 24 horas"
            icon={<Clock className="size-4" />}
          />
        </div>

        {/* gráficos */}
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <ChartCard title="Vazão instantânea (24h)" value="31,2 m³/h" icon={<Activity className="size-4" />}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={vazaoData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="t" {...chartAxis} />
                <YAxis {...chartAxis} width={44} />
                <Tooltip {...tooltipStyle} formatter={(v) => [`${v} m³/h`, "Vazão"]} />
                <Line
                  type="monotone"
                  dataKey="v"
                  stroke="var(--water)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Consumo por hora (m³)" value="240 m³ hoje" icon={<Droplet className="size-4" />}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={consumoData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="t" {...chartAxis} />
                <YAxis {...chartAxis} width={44} />
                <Tooltip {...tooltipStyle} cursor={{ fill: "var(--muted)" }} formatter={(v) => [`${v} m³`, "Consumo"]} />
                <Bar dataKey="m3" fill="var(--water)" radius={[4, 4, 0, 0]} maxBarSize={26} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </main>
    </div>
  );
}
