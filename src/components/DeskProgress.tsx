import { useProgress } from './useProgress';
export function ResumeBanner() {
  const { progress, ready } = useProgress();
  const session = progress.sessions.find(
    (s) => s.id === progress.activeSessionId && !s.submittedAt,
  );
  if (!ready || !session) return null;
  return (
    <div className="resume-banner">
      <p>
        <strong>You left a page open.</strong>
        {session.title} ·{' '}
        {session.mode === 'timed' ? 'Timed set' : 'Practice session'}
      </p>
      <a
        className="button small primary"
        href={`/practice/?resume=${session.id}`}
      >
        Continue session
      </a>
    </div>
  );
}
export default function DeskProgress({ ids }: { ids: string[] }) {
  const { progress, ready } = useProgress();
  const attempts = progress.attempts.filter(
    (a) => ids.includes(a.questionId) && a.outcome !== 'unanswered',
  );
  const studied = new Set(attempts.map((a) => a.questionId)).size;
  const first = [
    ...new Map(
      [...attempts]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map((a) => [a.questionId, a]),
    ).values(),
  ];
  const correct = first.filter(
    (a) => a.outcome === 'correct' && !a.hinted,
  ).length;
  const bookmarks = ids.filter(
    (id) => progress.bookmarks[id]?.value === 'true',
  ).length;
  const ratio = ids.length ? studied / ids.length : 0;
  return (
    <section className="progress-card" aria-label="Your study progress">
      <h3>Your small wins</h3>
      <svg
        className="progress-ring"
        viewBox="0 0 132 132"
        role="img"
        aria-label={`${studied} of ${ids.length} questions explored`}
      >
        <circle
          className="track"
          cx="66"
          cy="66"
          r="52"
          fill="none"
          strokeWidth="5"
        />
        <circle
          className="fill"
          cx="66"
          cy="66"
          r="52"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="326.73"
          strokeDashoffset={326.73 * (1 - ratio)}
          transform="rotate(-90 66 66)"
        />
        <text x="66" y="66" textAnchor="middle">
          {ready ? studied.toString().padStart(2, '0') : '—'}
        </text>
        <text className="ring-label" x="66" y="85" textAnchor="middle">
          QUESTIONS EXPLORED
        </text>
      </svg>
      <div className="progress-small">
        <span>First-try correct</span>
        <strong>
          {correct} / {ids.length}
        </strong>
      </div>
      <div className="progress-small">
        <span>Saved for later</span>
        <strong>{bookmarks}</strong>
      </div>
      <a className="text-link" href="/progress/">
        A look at your progress
      </a>
    </section>
  );
}
