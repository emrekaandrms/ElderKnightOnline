import type { HeroStats } from "../types";

interface Props {
  stats: HeroStats;
}

const primaryAttributes: Array<"might" | "cunning" | "aether" | "resilience"> = [
  "might",
  "cunning",
  "aether",
  "resilience",
];

export function StatsPanel({ stats }: Props) {
  return (
    <section className="panel">
      <header className="panel-header">
        <h2>Core Attributes</h2>
      </header>
      <div className="panel-body">
        <div className="grid attrs">
          {primaryAttributes.map((key) => (
            <div key={key} className="attr-card">
              <span className="attr-label">{key}</span>
              <span className="attr-value">{stats[key]}</span>
            </div>
          ))}
        </div>
        <div className="resist-grid">
          {Object.entries(stats.resist).map(([type, value]) => (
            <div key={type}>
              <span>{type}</span>
              <span>{Math.round(value * 100)}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
