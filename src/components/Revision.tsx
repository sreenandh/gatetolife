import Icon from './Icon';
import { useState } from 'react';
import { QuestionRow, type QuestionSummary } from './QuestionBank';
import { useProgress } from './useProgress';
export default function Revision({
  questions,
}: {
  questions: QuestionSummary[];
}) {
  const { progress, ready } = useProgress();
  const [tab, setTab] = useState<'mistakes' | 'saved' | 'notes'>('mistakes');
  const latest = Object.fromEntries(
    [...progress.attempts]
      .filter((a) => a.outcome !== 'unanswered')
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      .map((a) => [a.questionId, a]),
  );
  const filtered = questions.filter((q) =>
    tab === 'saved'
      ? progress.bookmarks[q.id]?.value === 'true'
      : tab === 'notes'
        ? Boolean(progress.notes[q.id]?.value.trim())
        : ['incorrect', 'revealed'].includes(latest[q.id]?.outcome) ||
          latest[q.id]?.hinted,
  );
  return (
    <>
      <div className="tab-bar" role="tablist" aria-label="Revision category">
        {(
          [
            ['mistakes', 'Another look'],
            ['saved', 'Bookmarks'],
            ['notes', 'My notes'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={tab === id ? 'active' : ''}
          >
            {label}
          </button>
        ))}
      </div>
      {!ready ? (
        <p role="status">Opening your notes…</p>
      ) : filtered.length ? (
        <>
          <div className="list-heading">
            <span>{filtered.length} questions in this collection</span>
            <a
              className="button small"
              href={`/practice/?ids=${filtered.map((q) => q.id).join(',')}`}
            >
              Practice this collection
            </a>
          </div>
          <div className="question-list">
            {filtered.map((q, i) => (
              <div key={q.id}>
                <QuestionRow
                  question={q}
                  index={i}
                  status={latest[q.id]?.outcome}
                  bookmarked={progress.bookmarks[q.id]?.value === 'true'}
                />
                {tab === 'notes' && (
                  <div className="notice" style={{ whiteSpace: 'pre-wrap' }}>
                    {progress.notes[q.id]?.value}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="empty">
          <Icon name={tab === 'saved' ? 'bookmark' : 'book'} size={34} />
          <h2>
            {tab === 'mistakes'
              ? 'Room to grow. No rush.'
              : tab === 'saved'
                ? 'Keep the good questions close.'
                : 'Your margins are still empty.'}
          </h2>
          <p>
            {tab === 'mistakes'
              ? 'Incorrect answers, revealed solutions, and hinted attempts appear here. An independent correct retry clears a question from this list.'
              : tab === 'saved'
                ? 'Bookmark a question while studying and you’ll find it here whenever you need it.'
                : 'Write a note beside any question. Your own words often make the best revision material.'}
          </p>
          <a className="button primary" href="/questions/">
            Find a question
          </a>
        </div>
      )}
    </>
  );
}
