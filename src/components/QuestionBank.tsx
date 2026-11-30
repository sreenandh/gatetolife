import Icon from './Icon';
import { useEffect, useMemo, useState } from 'react';
import type { Question } from '../lib/schema';
import { useProgress } from './useProgress';

const PAGE_SIZE = 10;

function pageItems(totalPages: number, currentPage: number) {
  if (totalPages <= 7)
    return Array.from({ length: totalPages }, (_, index) => index + 1);

  const firstMiddlePage = Math.max(2, currentPage - 1);
  const lastMiddlePage = Math.min(totalPages - 1, currentPage + 1);
  const items: Array<number | 'ellipsis'> = [1];

  if (firstMiddlePage > 2) items.push('ellipsis');
  for (let page = firstMiddlePage; page <= lastMiddlePage; page += 1)
    items.push(page);
  if (lastMiddlePage < totalPages - 1) items.push('ellipsis');

  items.push(totalPages);
  return items;
}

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
    [status, setStatus] = useState(''),
    [page, setPage] = useState(1);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    setQuery(p.get('q') ?? '');
    setSubject(p.get('subject') ?? '');
    setDifficulty(p.get('difficulty') ?? '');
    setType(p.get('type') ?? '');
    setStatus(p.get('status') ?? '');
    const requestedPage = Number(p.get('page') ?? '1');
    setPage(
      Number.isSafeInteger(requestedPage) && requestedPage > 0
        ? requestedPage
        : 1,
    );
    setHydrated(true);
  }, []);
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
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const firstQuestion = (currentPage - 1) * PAGE_SIZE;
  const lastQuestion = Math.min(firstQuestion + PAGE_SIZE, filtered.length);
  const visibleQuestions = filtered.slice(firstQuestion, lastQuestion);
  const pages = pageItems(totalPages, currentPage);

  useEffect(() => {
    if (page !== currentPage) setPage(currentPage);
  }, [page, currentPage]);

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
    if (currentPage > 1) p.set('page', String(currentPage));
    history.replaceState(
      null,
      '',
      `${location.pathname}${p.size ? '?' + p : ''}`,
    );
  }, [
    query,
    subject,
    difficulty,
    type,
    status,
    currentPage,
    hydrated,
  ]);

  const goToPage = (nextPage: number) => {
    setPage(Math.min(Math.max(nextPage, 1), totalPages));
  };

  const reset = () => {
    setQuery('');
    setSubject('');
    setDifficulty('');
    setType('');
    setStatus('');
    setPage(1);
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
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Find a question, a topic, a little clarity…"
          />
        </div>
        <div className="filter-row">
          <select
            aria-label="Filter by subject"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All subjects</option>
            {[...new Set(questions.map((q) => q.subject))].sort().map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <select
            aria-label="Filter by difficulty"
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All levels</option>
            {['Foundation', 'Moderate', 'Challenging'].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <select
            aria-label="Filter by question type"
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All types</option>
            <option>MCQ</option>
            <option>MSQ</option>
            <option>NAT</option>
          </select>
          <select
            aria-label="Filter by progress"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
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
          {filtered.length
            ? `Showing ${firstQuestion + 1}–${lastQuestion} of ${filtered.length} ${filtered.length === 1 ? 'question' : 'questions'} · Page ${currentPage} of ${totalPages}`
            : '0 questions to explore'}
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
        <>
          <div className="question-list">
            {visibleQuestions.map((q, i) => (
              <QuestionRow
                key={q.id}
                question={q}
                index={firstQuestion + i}
                status={latest[q.id]?.outcome}
                bookmarked={progress.bookmarks[q.id]?.value === 'true'}
              />
            ))}
          </div>
          {totalPages > 1 && (
            <nav className="pagination" aria-label="Question bank pages">
              <button
                className="button small ghost pagination-step"
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <Icon
                  name="chevron"
                  size={14}
                  style={{ transform: 'rotate(180deg)' }}
                />
                Previous
              </button>
              <div className="pagination-pages">
                {pages.map((item, index) =>
                  item === 'ellipsis' ? (
                    <span
                      className="pagination-ellipsis"
                      aria-hidden="true"
                      key={`ellipsis-${index}`}
                    >
                      …
                    </span>
                  ) : (
                    <button
                      className="pagination-page"
                      type="button"
                      key={item}
                      onClick={() => goToPage(item)}
                      aria-label={`Go to page ${item}`}
                      aria-current={item === currentPage ? 'page' : undefined}
                    >
                      {String(item).padStart(2, '0')}
                    </button>
                  ),
                )}
              </div>
              <button
                className="button small ghost pagination-step"
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
                <Icon name="chevron" size={14} />
              </button>
            </nav>
          )}
        </>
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
