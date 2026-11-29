import Icon from './Icon';
import type { QuestionSummary } from './QuestionBank';
import { useProgress } from './useProgress';
function dayKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
export default function Progress({
  questions,
}: {
  questions: QuestionSummary[];
}) {
  const { progress, ready } = useProgress();
  const attempts = progress.attempts.filter(
    (a) =>
      a.outcome !== 'unanswered' &&
      questions.some((q) => q.id === a.questionId),
  );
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
  const days = new Set(attempts.map((a) => dayKey(new Date(a.createdAt))));
  const recent = Array.from({ length: 28 }, (_, i) => {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - (27 - i));
    return dayKey(d);
  });
  const subjects = [...new Set(questions.map((q) => q.subject))];
  if (!ready) return <p role="status">Gathering your small wins…</p>;
  return (
    <>
      <div className="stats-grid">
        <div className="stat">
          <strong>{first.length}</strong>
          <span>Questions explored</span>
        </div>
        <div className="stat">
          <strong>
            {first.length ? Math.round((correct / first.length) * 100) : 0}%
          </strong>
          <span>Independent first-try accuracy</span>
        </div>
        <div className="stat">
          <strong>{days.size}</strong>
          <span>Days you showed up</span>
        </div>
        <div className="stat">
          <strong>
            {progress.sessions.filter((s) => s.submittedAt).length}
          </strong>
          <span>Sets completed</span>
        </div>
      </div>
      <div className="panel">
        <div className="section-heading">
          <h2>A little, often.</h2>
          <span className="muted" style={{ fontSize: '.8rem' }}>
            Last 28 days
          </span>
        </div>
        <p>
          A blue square is a day you explored a question. No streak to lose.
          Just evidence that you kept going.
        </p>
        <div
          className="activity-grid"
          role="list"
          aria-label="Study activity over the last 28 days"
        >
          {recent.map((d) => (
            <span
              key={d}
              role="listitem"
              className={`activity-day ${days.has(d) ? 'studied' : ''}`}
              title={`${d}: ${days.has(d) ? 'studied' : 'no activity'}`}
              aria-label={`${d}: ${days.has(d) ? 'studied' : 'no activity'}`}
            />
          ))}
        </div>
        <p className="result-note">Dates follow the timezone on this device.</p>
      </div>
      <div className="panel">
        <h2>Where things are clicking</h2>
        <p>
          Independent first-try answers, by subject. Revealed solutions and
          hinted attempts count as explored, not independently correct.
        </p>
        {subjects.map((subject) => {
          const all = questions.filter((q) => q.subject === subject);
          const good = first.filter(
            (a) =>
              a.outcome === 'correct' &&
              !a.hinted &&
              all.some((q) => q.id === a.questionId),
          ).length;
          return (
            <div className="bar-row" key={subject}>
              <span>{subject}</span>
              <div
                className="bar-track"
                role="meter"
                aria-label={`${subject} independently correct`}
                aria-valuemin={0}
                aria-valuemax={all.length}
                aria-valuenow={good}
              >
                <div
                  className="bar-fill"
                  style={{ width: `${(good / all.length) * 100}%` }}
                />
              </div>
              <span className="muted">
                {good} / {all.length}
              </span>
            </div>
          );
        })}
      </div>
      {!attempts.length && (
        <div className="desk-note">
          <Icon name="book" />
          <p>
            <strong>Every page starts somewhere.</strong> Your first question is
            waiting in the{' '}
            <a href="/questions/" className="text-link">
              question bank
            </a>
            .
          </p>
        </div>
      )}
      <div className="section-heading mt-24">
        <h2>Completed sessions</h2>
        <a href="/settings/" className="text-link">
          Back up my progress
        </a>
      </div>
      {progress.sessions.filter((s) => s.submittedAt).length ? (
        <div className="question-list">
          {progress.sessions
            .filter((s) => s.submittedAt)
            .sort((a, b) => (b.submittedAt ?? 0) - (a.submittedAt ?? 0))
            .map((s) => (
              <a
                key={s.id}
                className="question-row"
                href={`/practice/?resume=${s.id}`}
              >
                <Icon name={s.mode === 'timed' ? 'clock' : 'book'} />
                <div>
                  <h3>{s.title}</h3>
                  <div className="row-meta">
                    <span>
                      {new Date(s.submittedAt!).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <span>
                      {s.questionIds.length} questions · {s.mode}
                    </span>
                  </div>
                </div>
                <Icon name="chevron" size={18} />
              </a>
            ))}
        </div>
      ) : (
        <p className="result-note">
          Finish a practice session or timed set to see it here.
        </p>
      )}
    </>
  );
}
