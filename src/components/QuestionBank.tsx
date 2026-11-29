import Icon from './Icon';
import { useEffect, useMemo, useState } from 'react';
import type { Question } from '../lib/schema';
import { useProgress } from './useProgress';
export type QuestionSummary = Pick<
  Question,
  | 'id'
  | 'title'
  | 'subject'
  | 'topic'
  | 'difficulty'
  | 'type'
  | 'revision'
  | 'sourceNumber'
>;
export function QuestionRow({
  question: q,
  index,
  status,
  bookmarked,
}: {
  question: QuestionSummary;
  index: number;
  status?: string;
  bookmarked?: boolean;
}) {
  return (
    <a className="question-row" href={`/questions/${q.id}/`}>
      <span className="q-number">{String(index + 1).padStart(2, '0')}</span>
      <div>
        <h3>{q.title}</h3>
        <div className="row-meta">
          <span>{q.subject}</span>
          <span aria-hidden="true">·</span>
          <span>{q.topic}</span>
          <span className="badge">{q.type}</span>
          <span>{q.difficulty}</span>
        </div>
      </div>
      <span
        className={`row-status ${status === 'correct' ? 'result-correct' : status === 'incorrect' ? 'result-incorrect' : ''}`}
      >
        <span className="status-word">
          {status === 'correct'
            ? 'Correct'
            : status === 'incorrect'
              ? 'Revisit'
              : status === 'revealed'
                ? 'Explored'
                : ''}
        </span>
        <Icon
          name={
            bookmarked
              ? 'bookmark'
              : status === 'correct'
                ? 'check'
                : status === 'incorrect'
                  ? 'close'
                  : 'chevron'
          }
          size={17}
        />
      </span>
    </a>
  );
}
export default function QuestionBank({
  questions,
}: {
  questions: QuestionSummary[];
}) {
  const { progress } = useProgress();
  const [query, setQuery] = useState(''),
    [subject, setSubject] = useState(''),
    [difficulty, setDifficulty] = useState(''),
    [type, setType] = useState(''),
    [status, setStatus] = useState('');
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    setQuery(p.get('q') ?? '');
    setSubject(p.get('subject') ?? '');
    setDifficulty(p.get('difficulty') ?? '');
    setType(p.get('type') ?? '');
    setStatus(p.get('status') ?? '');
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (!hydrated) return;
    const p = new URLSearchParams();
    for (const [key, value] of Object.entries({
      q: query,
      subject,
      difficulty,
      type,
      status,
    }))
      if (value) p.set(key, value);
    history.replaceState(
      null,
      '',
      `${location.pathname}${p.size ? '?' + p : ''}`,
    );
  }, [query, subject, difficulty, type, status, hydrated]);
  const latest = useMemo(
    () =>
      Object.fromEntries(
        [...progress.attempts]
          .filter((a) => a.outcome !== 'unanswered')
          .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
          .map((a) => [a.questionId, a]),
      ),
    [progress],
  );
  const filtered = questions.filter(
    (q) =>
      (!query ||
        `${q.title} ${q.subject} ${q.topic}`
          .toLowerCase()
          .includes(query.toLowerCase())) &&
      (!subject || q.subject === subject) &&
      (!difficulty || q.difficulty === difficulty) &&
      (!type || q.type === type) &&
      (!status ||
        (status === 'new'
          ? !latest[q.id]
          : status === 'saved'
            ? progress.bookmarks[q.id]?.value === 'true'
            : status === 'attempted'
              ? Boolean(latest[q.id])
              : latest[q.id]?.outcome === status)),
  );
  const reset = () => {
    setQuery('');
    setSubject('');
    setDifficulty('');
    setType('');
    setStatus('');
  };
  return (
    <>
      <div className="filters">
        <div className="search-field">
          <Icon name="search" size={19} />
          <label className="sr-only" htmlFor="question-search">
            Search questions, topics, or subjects
          </label>
          <input
            id="question-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a question, a topic, a little clarity…"
          />
        </div>
        <div className="filter-row">
          <select
            aria-label="Filter by subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          >
            <option value="">All subjects</option>
            {[...new Set(questions.map((q) => q.subject))].sort().map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <select
            aria-label="Filter by difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="">All levels</option>
            {['Foundation', 'Moderate', 'Challenging'].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <select
            aria-label="Filter by question type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">All types</option>
            <option>MCQ</option>
            <option>MSQ</option>
            <option>NAT</option>
          </select>
          <select
            aria-label="Filter by progress"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">Any progress</option>
            <option value="new">Not attempted</option>
            <option value="attempted">Attempted</option>
            <option value="incorrect">Needs another look</option>
            <option value="correct">Correct</option>
            <option value="saved">Bookmarked</option>
          </select>
          {(query || subject || difficulty || type || status) && (
            <button className="button small ghost" onClick={reset}>
              Clear filters
            </button>
          )}
        </div>
      </div>
      <div className="list-heading">
        <span role="status">
          {filtered.length} {filtered.length === 1 ? 'question' : 'questions'}{' '}
          to explore
        </span>
        {filtered.length > 0 && (
          <a
            className="button small"
            href={`/practice/?ids=${filtered.map((q) => q.id).join(',')}&mode=timed`}
          >
            <Icon name="clock" size={15} />
            Make a timed set
          </a>
        )}
      </div>
      {filtered.length ? (
        <div className="question-list">
          {filtered.map((q, i) => (
            <QuestionRow
              key={q.id}
              question={q}
              index={i}
              status={latest[q.id]?.outcome}
              bookmarked={progress.bookmarks[q.id]?.value === 'true'}
            />
          ))}
        </div>
      ) : (
        <div className="empty">
          <Icon name="search" size={30} />
          <h2>A little too specific?</h2>
          <p>
            No questions match these filters yet. This journal grows as new
            questions are studied.
          </p>
          <button className="button" onClick={reset}>
            See all questions
          </button>
        </div>
      )}
    </>
  );
}
