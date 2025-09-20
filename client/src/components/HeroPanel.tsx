import type { Hero } from "../types";

interface Props {
  hero: Hero;
}

export function HeroPanel({ hero }: Props) {
  const staminaPercent = Math.round((hero.stamina / hero.maxStamina) * 100);

  return (
    <section className="page-section hero-sheet">
      <header className="section-header">
        <h2>Karakter Bilgileri</h2>
      </header>
      <div className="hero-sheet-body">
        <dl className="hero-basics">
          <div>
            <dt>İsim</dt>
            <dd>{hero.name}</dd>
          </div>
          <div>
            <dt>Unvan</dt>
            <dd>{hero.title}</dd>
          </div>
          <div>
            <dt>Seviye</dt>
            <dd>{hero.stats.level}</dd>
          </div>
          <div>
            <dt>Lonca</dt>
            <dd>{hero.faction}</dd>
          </div>
        </dl>

        <div className="stamina-meter" aria-label="Kuvvet Durumu">
          <div className="meter-bar">
            <span style={{ width: `${staminaPercent}%` }} />
          </div>
          <span className="meter-label">
            {hero.stamina}/{hero.maxStamina} Enerji ({staminaPercent}%)
          </span>
        </div>

        <div className="hero-currencies">
          <div>
            <span className="currency-label">Altın</span>
            <span className="currency-value">{hero.gold}</span>
          </div>
          <div>
            <span className="currency-label">Parşömen</span>
            <span className="currency-value">{hero.shards}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
