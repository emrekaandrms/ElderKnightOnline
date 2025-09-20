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
    <section className="page-section stats-sheet">
      <header className="section-header">
        <h2>Özellikler</h2>
      </header>
      <div className="stats-columns">
        <ul className="primary-stats">
          {primaryAttributes.map((key) => (
            <li key={key}>
              <span className="stat-label">{key}</span>
              <span className="stat-value">{stats[key]}</span>
            </li>
          ))}
        </ul>
        <div className="resistances">
          <h3>Dirençler</h3>
          <ul>
            {Object.entries(stats.resist).map(([type, value]) => (
              <li key={type}>
                <span>{type}</span>
                <span>{Math.round(value * 100)}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
