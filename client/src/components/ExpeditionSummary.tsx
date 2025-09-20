import type { ExpeditionResult } from "../types";

interface Props {
  expedition: ExpeditionResult | null;
  running: boolean;
  onRun: () => void;
}

export function ExpeditionSummary({ expedition, running, onRun }: Props) {
  return (
    <section className="page-section adventure-section">
      <header className="section-header">
        <div>
          <h2>Macera Defteri</h2>
          <p className="section-subtitle">Vahşi diyarlarda ganimet ara.</p>
        </div>
        <button type="button" onClick={onRun} disabled={running}>
          {running ? "Keşif sürüyor..." : "Macera Başlat"}
        </button>
      </header>
      {expedition ? (
        <div className="expedition-report">
          <div className="expedition-route">
            {expedition.path.map((point, idx) => (
              <span key={point}>
                {point}
                {idx !== expedition.path.length - 1 && <span className="route-sep">➤</span>}
              </span>
            ))}
          </div>
          <div className="expedition-rewards">
            <h3>Ganimet</h3>
            <ul>
              <li>Altın: {expedition.rewards.gold}</li>
              <li>Parşömen: {expedition.rewards.shards}</li>
              {expedition.rewards.artifactBlueprint && (
                <li>Plan: {expedition.rewards.artifactBlueprint}</li>
              )}
            </ul>
          </div>
          <div className="expedition-encounters">
            <h3>Çatışmalar</h3>
            <ul>
              {expedition.encounterLog.map((battle) => (
                <li key={battle.seed}>
                  {battle.hero.name} vs {battle.enemy.name} — {battle.outcome}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <p className="section-placeholder">Efsanevi bir maceraya atıl ve yol hikâyeni burada takip et.</p>
      )}
    </section>
  );
}
