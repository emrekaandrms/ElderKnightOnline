import type { BattleLog } from "../types";

interface Props {
  log: BattleLog | null;
  pending: boolean;
  stamina: number;
  onBattle: () => void;
  error?: string | null;
}

export function BattleViewer({ log, pending, stamina, onBattle, error }: Props) {
  return (
    <section className="page-section arena-section">
      <header className="section-header">
        <div>
          <h2>Arena Meydanı</h2>
          <p className="section-subtitle">Gladyatör şanını korumak için savaş.</p>
        </div>
        <button type="button" onClick={onBattle} disabled={pending || stamina <= 0}>
          {pending ? "Savaş sürüyor..." : "Rakip Bul"}
        </button>
      </header>

      {error && <p className="section-error">{error}</p>}

      {log ? (
        <div className="battle-ledger">
          <div className={`battle-outcome outcome-${log.outcome}`}>
            <span>{log.hero.name}</span> vs <span>{log.enemy.name}</span> — {log.outcome.toUpperCase()}
          </div>
          <ol className="turn-ledger">
            {log.turns.map((turn, index) => (
              <li key={`${turn.actor}-${index}`}>
                <strong>{turn.actor}</strong> {turn.action} → <em>{turn.target}</em> ({turn.value} hasar)
                <span className="remaining">Kalan Can: {turn.remainingHp}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <p className="section-placeholder">Rakip aramak için düğmeye bas. Son dövüş kaydın burada tutulur.</p>
      )}
    </section>
  );
}
