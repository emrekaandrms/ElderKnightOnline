import type { ExpeditionResult } from "../types";

interface Props {
  expedition: ExpeditionResult | null;
  running: boolean;
  onRun: () => void;
}

export function ExpeditionSummary({ expedition, running, onRun }: Props) {
  return (
    <section className="panel">
      <header className="panel-header expedition-header">
        <h2>Expedition</h2>
        <button type="button" onClick={onRun} disabled={running}>
          {running ? "Simulating..." : "Start Expedition"}
        </button>
      </header>
      <div className="panel-body expedition-body">
        {expedition ? (
          <>
            <div className="exp-path">
              {expedition.path.map((point, idx) => (
                <span key={point}>
                  {point}
                  {idx !== expedition.path.length - 1 && <span className="exp-sep">→</span>}
                </span>
              ))}
            </div>
            <div className="exp-rewards">
              <div>
                <dt>Gold</dt>
                <dd>{expedition.rewards.gold}</dd>
              </div>
              <div>
                <dt>Shards</dt>
                <dd>{expedition.rewards.shards}</dd>
              </div>
              {expedition.rewards.artifactBlueprint && (
                <div>
                  <dt>Blueprint</dt>
                  <dd>{expedition.rewards.artifactBlueprint}</dd>
                </div>
              )}
            </div>
            <div className="exp-encounters">
              <h3>Encounters</h3>
              <ul>
                {expedition.encounterLog.map((battle) => (
                  <li key={battle.seed}>
                    {battle.hero.name} vs {battle.enemy.name} — {battle.outcome}
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <p className="placeholder">Launch an expedition to explore the frontier.</p>
        )}
      </div>
    </section>
  );
}
