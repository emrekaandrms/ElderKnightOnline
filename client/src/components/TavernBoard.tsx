import type { TavernJob } from "../types";

interface Props {
  jobs: TavernJob[];
  accepting: boolean;
  onAccept: (jobId: string) => void;
}

export function TavernBoard({ jobs, accepting, onAccept }: Props) {
  return (
    <section className="page-section work-board">
      <header className="section-header">
        <h2>Çalışma Görevleri</h2>
      </header>
      <div className="job-list">
        {jobs.map((job) => (
          <article key={job.id} className={`job-entry difficulty-${job.difficulty.toLowerCase()}`}>
            <header>
              <h3>{job.name}</h3>
              <span className="job-difficulty">{job.difficulty}</span>
            </header>
            <p>{job.description}</p>
            <dl>
              <div>
                <dt>Süre</dt>
                <dd>{job.durationMinutes} dk</dd>
              </div>
              <div>
                <dt>Ücret</dt>
                <dd>{job.rewardGold} altın / {job.rewardXp} tecrübe</dd>
              </div>
            </dl>
            <button type="button" disabled={accepting} onClick={() => onAccept(job.id)}>
              {accepting ? "Anlaşma yapılıyor..." : "Görevi Al"}
            </button>
          </article>
        ))}
        {jobs.length === 0 && <p className="section-placeholder">Tavernada uygun iş yok. Daha sonra tekrar uğra.</p>}
      </div>
    </section>
  );
}
