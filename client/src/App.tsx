import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "./lib/api";
import type { BattleLog, ExpeditionResult, Hero, TavernJob } from "./types";
import { HeroPanel } from "./components/HeroPanel";
import { StatsPanel } from "./components/StatsPanel";
import { BattleViewer } from "./components/BattleViewer";
import { TavernBoard } from "./components/TavernBoard";
import { ExpeditionSummary } from "./components/ExpeditionSummary";

const tabs = [
  { key: "character", label: "Karakter Sayfası" },
  { key: "inventory", label: "Envanter" },
  { key: "adventure", label: "Macera" },
  { key: "arena", label: "Arena" },
  { key: "work", label: "Çalışma" },
] as const;

type TabKey = (typeof tabs)[number]["key"];

export default function App() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<TabKey>("character");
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
      setToast(`Arena sonucu: ${data.result.outcome}`);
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
      setToast("Macera tamamlandı");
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
    return <div className="loading">Kahraman bilgileri hazırlanıyor...</div>;
  }

  if (heroQuery.isError) {
    return <div className="loading error">Karakter bilgileri yüklenemedi</div>;
  }

  if (!heroQuery.data) {
    return <div className="loading error">Kayıtlı kahraman bulunamadı</div>;
  }

  const hero = heroQuery.data;
  const jobs = tavernQuery.data?.jobs ?? [];
  const arenaError = battleMutation.isError ? battleMutation.error?.message ?? null : null;
  const adventureError = expeditionMutation.isError ? expeditionMutation.error?.message ?? null : null;

  return (
    <div className="tanoth-shell">
      <header className="tanoth-banner">
        <div className="banner-titles">
          <h1>Chronoforge Güncesi</h1>
          <p>Tanoth usulü eski dünya macerası</p>
        </div>
        <div className="banner-actions">
          <button type="button" onClick={() => heroQuery.refetch()}>
            Kahramanı Yenile
          </button>
          <button type="button" onClick={() => setBattleLog(null)}>Son Savaşı Temizle</button>
        </div>
      </header>

      <div className="tanoth-body">
        <aside className="portrait-column">
          <div className="portrait-frame">
            <div className="hero-portrait" aria-hidden="true">
              <div className="portrait-silhouette" />
            </div>
          </div>
          <div className="portrait-details">
            <h2>{hero.name}</h2>
            <p>{hero.title}</p>
            <ul>
              <li>Seviye: {hero.stats.level}</li>
              <li>Lonca: {hero.faction}</li>
              <li>Enerji: {hero.stamina}/{hero.maxStamina}</li>
            </ul>
          </div>
        </aside>

        <section className="content-column">
          <nav className="page-tabs" aria-label="Ana Sayfalar">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={tab.key === activeTab ? "active" : undefined}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="tab-content">
            {activeTab === "character" && (
              <div className="tab-grid">
                <HeroPanel hero={hero} />
                <StatsPanel stats={hero.stats} />
              </div>
            )}

            {activeTab === "inventory" && (
              <section className="page-section inventory-section">
                <header className="section-header">
                  <h2>Donanım Sandığı</h2>
                </header>
                <div className="inventory-grid">
                  {hero.artifacts.map((artifact) => (
                    <article key={artifact.id} className={`inventory-item rarity-${artifact.rarity}`}>
                      <h3>{artifact.name}</h3>
                      <p className="slot">{artifact.slot}</p>
                      <p>Güç: {artifact.basePower}</p>
                    </article>
                  ))}
                  {hero.artifacts.length === 0 && (
                    <p className="section-placeholder">Kahramanın üzerinde ekipman bulunmuyor.</p>
                  )}
                </div>
              </section>
            )}

            {activeTab === "adventure" && (
              <>
                <ExpeditionSummary
                  expedition={expedition}
                  running={expeditionMutation.isPending}
                  onRun={() => expeditionMutation.mutate()}
                />
                {adventureError && <p className="section-error">{adventureError}</p>}
              </>
            )}

            {activeTab === "arena" && (
              <BattleViewer
                log={battleLog}
                pending={battleMutation.isPending}
                stamina={hero.stamina}
                onBattle={() => battleMutation.mutate()}
                error={arenaError}
              />
            )}

            {activeTab === "work" && (
              <TavernBoard jobs={jobs} accepting={jobMutation.isPending} onAccept={(id) => jobMutation.mutate(id)} />
            )}
          </div>
        </section>
      </div>

      {toast && (
        <div className="toast" role="status" onAnimationEnd={() => setToast(null)}>
          {toast}
        </div>
      )}
    </div>
  );
}
