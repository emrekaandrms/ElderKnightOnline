import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "./lib/api";
import type { BattleLog, ExpeditionResult, Hero, TavernJob } from "./types";
import { HeroPanel } from "./components/HeroPanel";
import { StatsPanel } from "./components/StatsPanel";
import { BattleViewer } from "./components/BattleViewer";
import { TavernBoard } from "./components/TavernBoard";
import { ExpeditionSummary } from "./components/ExpeditionSummary";

export default function App() {
  const queryClient = useQueryClient();
  const [battleLog, setBattleLog] = useState<BattleLog | null>(null);
  const [expedition, setExpedition] = useState<ExpeditionResult | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const heroQuery = useQuery({
    queryKey: ["hero"],
    queryFn: () => apiFetch<Hero>("/hero"),
  });

  const tavernQuery = useQuery({
    queryKey: ["tavern-jobs"],
    queryFn: () => apiFetch<{ jobs: TavernJob[]; stamina: number }>("/tavern/jobs"),
  });

  const battleMutation = useMutation({
    mutationFn: () => apiFetch<{ result: BattleLog; hero: Hero }>("/combat/arena/battle", { method: "POST" }),
    onSuccess: (data) => {
      setBattleLog(data.result);
      queryClient.setQueryData(["hero"], data.hero);
      setToast(`Arena result: ${data.result.outcome}`);
      queryClient.invalidateQueries({ queryKey: ["tavern-jobs"] });
    },
    onError: (error: Error) => setToast(error.message),
  });

  const expeditionMutation = useMutation({
    mutationFn: () => apiFetch<{ result: ExpeditionResult; hero: Hero }>("/expeditions", { method: "POST" }),
    onSuccess: (data) => {
      setExpedition(data.result);
      setBattleLog(data.result.encounterLog.at(-1) ?? null);
      queryClient.setQueryData(["hero"], data.hero);
      setToast("Expedition completed");
      queryClient.invalidateQueries({ queryKey: ["tavern-jobs"] });
    },
    onError: (error: Error) => setToast(error.message),
  });

  const jobMutation = useMutation({
    mutationFn: (jobId: string) =>
      apiFetch<{ hero: Hero; message: string; success: boolean }>(`/tavern/jobs/${jobId}/accept`, {
        method: "POST",
      }),
    onSuccess: (data) => {
      queryClient.setQueryData(["hero"], data.hero);
      tavernQuery.refetch();
      setToast(data.message);
    },
    onError: (error: Error) => setToast(error.message),
  });

  if (heroQuery.isLoading) {
    return <div className="loading">Summoning hero data...</div>;
  }

  if (heroQuery.isError) {
    return <div className="loading error">Failed to load hero sheet</div>;
  }

  if (!heroQuery.data) {
    return <div className="loading error">No hero found</div>;
  }

  const hero = heroQuery.data;
  const jobs = tavernQuery.data?.jobs ?? [];

  return (
    <div className="app-shell">
      <nav className="top-bar">
        <span className="logo">Chronoforge Prototype</span>
        <div className="top-actions">
          <button type="button" onClick={() => heroQuery.refetch()}>
            Refresh Hero
          </button>
          <button type="button" onClick={() => setBattleLog(null)}>
            Clear Battle Log
          </button>
        </div>
      </nav>

      <main className="grid">
        <div className="column">
          <HeroPanel hero={hero} />
          <StatsPanel stats={hero.stats} />
        </div>

        <div className="column">
          <section className="panel">
            <header className="panel-header">
              <h2>Command Console</h2>
            </header>
            <div className="panel-body console-body">
              <button
                type="button"
                onClick={() => battleMutation.mutate()}
                disabled={battleMutation.isPending || hero.stamina <= 0}
              >
                {battleMutation.isPending ? "Battling..." : "Arena Clash"}
              </button>
              <button
                type="button"
                onClick={() => expeditionMutation.mutate()}
                disabled={expeditionMutation.isPending || hero.stamina < 2}
              >
                {expeditionMutation.isPending ? "Venturing..." : "Start Expedition"}
              </button>
            </div>
            {(battleMutation.isError || expeditionMutation.isError) && (
              <p className="error-text">{battleMutation.error?.message ?? expeditionMutation.error?.message}</p>
            )}
          </section>
          <BattleViewer log={battleLog} />
        </div>

        <div className="column">
          <TavernBoard
            jobs={jobs}
            accepting={jobMutation.isPending}
            onAccept={(id) => jobMutation.mutate(id)}
          />
          <ExpeditionSummary
            expedition={expedition}
            running={expeditionMutation.isPending}
            onRun={() => expeditionMutation.mutate()}
          />
        </div>
      </main>

      {toast && (
        <div className="toast" role="status" onAnimationEnd={() => setToast(null)}>
          {toast}
        </div>
      )}
    </div>
  );
}

