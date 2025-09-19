import type { TavernJob } from "../types";

interface Props {
  jobs: TavernJob[];
  accepting: boolean;
  onAccept: (jobId: string) => void;
}

export function TavernBoard({ jobs, accepting, onAccept }: Props) {
  return (
    <section className="panel">
      <header className="panel-header">
        <h2>Tavern Contracts</h2>
      </header>
      <div className="panel-body tavern-body">
        {jobs.map((job) => (
          <article key={job.id} className="job-card">
            <header>
              <h3>{job.name}</h3>
              <span className={`badge diff-${job.difficulty}`}>{job.difficulty}</span>
            </header>
            <p>{job.description}</p>
            <dl>
              <div>
                <dt>Duration</dt>
                <dd>{job.durationMinutes} min</dd>
              </div>
              <div>
                <dt>Reward</dt>
                <dd>{job.rewardGold} gold / {job.rewardXp} xp</dd>
              </div>
            </dl>
            <button type="button" disabled={accepting} onClick={() => onAccept(job.id)}>
              {accepting ? "Resolving..." : "Take Job"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
