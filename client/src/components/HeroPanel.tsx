import type { Hero } from "../types";

interface Props {
  hero: Hero;
}

export function HeroPanel({ hero }: Props) {
  const staminaPercent = Math.round((hero.stamina / hero.maxStamina) * 100);

  return (
    <section className="panel">
      <header className="panel-header">
        <div>
          <h1>{hero.name}</h1>
          <p className="subtitle">{hero.title}</p>
        </div>
        <div className="badge">Lvl. {hero.stats.level}</div>
      </header>
      <div className="panel-body hero-body">
        <dl>
          <div>
            <dt>Faction</dt>
            <dd>{hero.faction}</dd>
          </div>
          <div>
            <dt>Stamina</dt>
            <dd>
              {hero.stamina}/{hero.maxStamina} ({staminaPercent}%)
            </dd>
          </div>
          <div>
            <dt>Gold</dt>
            <dd>{hero.gold}</dd>
          </div>
          <div>
            <dt>Shards</dt>
            <dd>{hero.shards}</dd>
          </div>
        </dl>
        <div className="artifact-list">
          {hero.artifacts.map((artifact) => (
            <div key={artifact.id} className={`artifact-card rarity-${artifact.rarity}`}>
              <strong>{artifact.name}</strong>
              <span>{artifact.slot}</span>
              <span>Power {artifact.basePower}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
