import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Droplet, Hourglass, MoreHorizontal } from "lucide-react";
import { ReservoirTank } from "@/components/ReservoirTank";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Supervisório de Nível de Reservatório | HydroCtrl" },
      {
        name: "description",
        content:
          "Painel supervisório com nível das caixas d'água, acionamento de bombas, tendência do reservatório e status de comunicação.",
      },
      { property: "og:title", content: "Supervisório de Nível de Reservatório | HydroCtrl" },
      {
        property: "og:description",
        content: "Nível das caixas d'água, bombas, tendência e comunicação em tempo real.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Painel,
});

function Tile({
  title,
  subtitle,
  dot = "signal",
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  dot?: "signal" | "muted";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={`relative gap-0 rounded-xl p-4 shadow-sm ${className}`}>
      <div className="flex items-start justify-between">
        <span
          className={`mt-1 size-2 rounded-full ${dot === "signal" ? "bg-signal" : "bg-muted-foreground/40"}`}
        />
        <MoreHorizontal className="size-4 text-muted-foreground/60" />
      </div>
      <div className="-mt-3 text-center">
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        <p className="text-sm font-semibold">{title}</p>
      </div>
      <div className="mt-3 flex flex-1 flex-col items-center justify-center">{children}</div>
    </Card>
  );
}

function BombaCard({ nome }: { nome: string }) {
  const [ligada, setLigada] = useState(false);
  return (
    <Tile title={`Ligar ${nome}`} dot={ligada ? "signal" : "muted"}>
      <p
        className={`font-display text-3xl font-bold ${ligada ? "text-signal" : "text-destructive"}`}
      >
        {ligada ? "Ligado" : "Desligado"}
      </p>
      <div className="mt-4 flex gap-2">
        <Button size="sm" className="h-7 px-4 text-xs" onClick={() => setLigada(true)}>
          Ligar
        </Button>
        <Button size="sm" className="h-7 px-4 text-xs" onClick={() => setLigada(false)}>
          Desligar
        </Button>
      </div>
    </Tile>
  );
}

function Painel() {
  const [inferior, setInferior] = useState(100);
  const [superior, setSuperior] = useState(81);
  const [agora, setAgora] = useState<Date | null>(null);

  useEffect(() => {
    setAgora(new Date());
    const id = setInterval(() => {
      setAgora(new Date());
      setInferior((n) => Math.max(20, Math.min(100, n + (Math.random() - 0.55) * 2)));
      setSuperior((n) => Math.max(20, Math.min(100, n + (Math.random() - 0.5) * 2)));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="sr-only">Supervisório de nível de reservatório</h1>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Tile subtitle="Nível Reservatório" title="Caixa D'Água Inferior" className="row-span-2">
          <ReservoirTank level={inferior} reading={`${(inferior / 60).toFixed(2)}m`} />
        </Tile>

        <Tile subtitle="Nível Reservatório" title="Caixa D'Água Superior" className="row-span-2">
          <ReservoirTank level={superior} reading={`${(superior / 16.7).toFixed(2)}mca`} />
        </Tile>

        <BombaCard nome="Bomba 1" />
        <BombaCard nome="Bomba 2" />

        <Tile title="Tendência Res." dot="muted">
          <p className="font-display text-3xl font-bold text-destructive">Esvaziando</p>
          <p className="mt-2 flex items-center gap-1 text-sm font-medium text-water">
            <Droplet className="size-4" />
            250.27 l/h
          </p>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <Hourglass className="size-4 text-muted-foreground" />
            {["00 h", "38 m", "45 s"].map((t) => (
              <span key={t} className="rounded border border-border px-2 py-1 tabular-nums">
                {t}
              </span>
            ))}
          </div>
        </Tile>

        <Tile title="Comunicação" dot="signal">
          <span className="size-14 rounded-full bg-signal shadow-[0_0_20px_-4px_var(--signal)]" />
          <p className="mt-4 font-display text-xl font-semibold tabular-nums">
            {agora ? agora.toLocaleDateString("pt-BR") : "--/--/----"}
          </p>
          <p className="font-display text-xl font-semibold tabular-nums">
            {agora ? agora.toLocaleTimeString("pt-BR") : "--:--:--"}
          </p>
        </Tile>
      </section>
    </main>
  );
}
