import Icon from './Icon';
import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  Attempt,
  Question,
  Response,
  Session,
  SetInfo,
} from '../lib/schema';
import {
  evaluate,
  formatTime,
  isAnswered,
  remainingSeconds,
  scoreThirds,
} from '../lib/scoring';
import { finishSession, loadProgress, saveSession } from '../lib/store';
import PracticeQuestion, {
  AnswerInputs,
  QuestionHeading,
  Solution,
} from './QuestionPlayer';
import { useProgress } from './useProgress';
import Modal from './Modal';

export default function StudySession({
  questions,
  sets,
}: {
  questions: Question[];
  sets: SetInfo[];
}) {
  const { progress, ready } = useProgress();
  const [session, setSession] = useState<Session | null>(null);
  const currentRef = useRef<Session | null>(null);
  const submitting = useRef(false);
  const initialized = useRef(false);
  const [mode, setMode] = useState<'practice' | 'timed'>('practice');
  const [minutes, setMinutes] = useState(20);
  const [count, setCount] = useState(10);
  const [pool, setPool] = useState(questions);
  const [title, setTitle] = useState('A little of everything.');
  const [loaded, setLoaded] = useState(false);
  const [seconds, setSeconds] = useState<number | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [notice, setNotice] = useState('');
  const [replace, setReplace] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  function reflect(next: Session) {
    currentRef.current = next;
    setSession(next);
  }
  useEffect(() => {
    if (!ready || initialized.current) return;
    initialized.current = true;
    const params = new URLSearchParams(location.search);
    const saved = progress.sessions.find((s) => s.id === params.get('resume'));
    if (saved) {
      const valid = saved.questionIds.every((id) =>
        questions.some(
          (q) => q.id === id && q.revision === saved.revisions[id],
        ),
      );
      if (valid) {
        reflect(saved);
        setSeconds(remainingSeconds(saved));
      } else
        setNotice(
          'A question in this saved session has changed. Your previous attempts are safe; start a fresh session with the updated explanations.',
        );
    } else if (params.has('resume'))
      setNotice(
        'That session is not saved on this device. You can start a new one below.',
      );
    const set = sets.find((s) => s.id === params.get('set')) ?? sets[0];
    const requestedIds = params.get('ids')?.split(',');
    const subject = params.get('subject');
    const selected = requestedIds
      ? questions.filter((q) => requestedIds.includes(q.id))
      : subject
        ? questions.filter((q) => q.subject === subject)
        : set
          ? set.questionIds
              .map((id) => questions.find((q) => q.id === id)!)
              .filter(Boolean)
          : questions;
    setPool(selected);
    setCount(selected.length);
    setMinutes(Math.max(1, selected.length * 2));
    setTitle(
      subject
        ? `${subject} practice`
        : requestedIds
          ? 'Your own little challenge.'
          : (set?.title ?? 'Your practice session'),
    );
    setMode(params.get('mode') === 'timed' ? 'timed' : 'practice');
    setLoaded(true);
  }, [ready, progress, questions, sets]);
  async function start() {
    const n = Math.max(1, Math.min(pool.length, Math.floor(count) || 1));
    const ordered = [...pool];
    if (shuffle)
      for (let i = ordered.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ordered[i], ordered[j]] = [ordered[j], ordered[i]];
      }
    const selected = ordered.slice(0, n);
    const next: Session = {
      id: crypto.randomUUID(),
      title,
      questionIds: selected.map((q) => q.id),
      revisions: Object.fromEntries(selected.map((q) => [q.id, q.revision])),
      mode,
      startedAt: Date.now(),
      deadline:
        mode === 'timed'
          ? Date.now() + Math.max(1, Math.min(180, minutes || 1)) * 60_000
          : null,
      responses: {},
      flags: [],
      index: 0,
    };
    submitting.current = false;
    await saveSession(next);
    reflect(next);
    setSeconds(remainingSeconds(next));
    setReplace(false);
    history.replaceState(null, '', `/practice/?resume=${next.id}`);
    window.scrollTo({ top: 0 });
  }
  const submit = useCallback(async () => {
    const current = currentRef.current;
    if (!current || current.submittedAt || submitting.current) return;
    submitting.current = true;
    const submitted = { ...current, submittedAt: Date.now() };
    const attempts: Attempt[] =
      current.mode === 'timed'
        ? current.questionIds.map((id) => {
            const q = questions.find((q) => q.id === id)!;
            return {
              id: `${current.id}:${id}`,
              questionId: id,
              revision: q.revision,
              response: current.responses[id] ?? '',
              outcome: evaluate(q, current.responses[id]),
              hinted: false,
              mode: 'timed',
              createdAt: new Date(submitted.submittedAt).toISOString(),
              sessionId: current.id,
            };
          })
        : [];
    await finishSession(submitted, attempts);
    reflect(submitted);
    setConfirm(false);
    window.scrollTo({ top: 0 });
  }, [questions]);
  useEffect(() => {
    if (!session || session.submittedAt || session.mode !== 'timed') return;
    const tick = () => {
      const current = currentRef.current;
      if (!current || current.submittedAt) return;
      const left = remainingSeconds(current);
      setSeconds(left);
      if (left === 0) void submit();
    };
    tick();
    const interval = setInterval(tick, 500);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [session?.id, session?.submittedAt, submit]);
  // Another tab can finish the same session. Do not let this tab submit a second result.
  useEffect(() => {
    const onFocus = async () => {
      const current = currentRef.current;
      if (!current) return;
      const latest = (await loadProgress()).sessions.find(
        (s) => s.id === current.id,
      );
      if (latest?.submittedAt) reflect(latest);
    };
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, []);
  function update(change: Partial<Session>) {
    const current = currentRef.current;
    if (!current || current.submittedAt || submitting.current) return;
    if (current.mode === 'timed' && remainingSeconds(current) === 0) {
      void submit();
      return;
    }
    const next = { ...current, ...change };
    reflect(next);
    void saveSession(next);
  }
  const closeConfirm = useCallback(() => setConfirm(false), []);
  const closeReplace = useCallback(() => setReplace(false), []);
  if (!loaded)
    return (
      <div className="empty" role="status">
        <Icon name="book" size={30} />
        <h2>Opening your study desk…</h2>
        <p>Finding your saved session on this device.</p>
      </div>
    );
  if (!session)
    return (
      <>
        <div className="setup-card">
          <span className="eyebrow">
            <span className="line" />
            MAKE A LITTLE TIME FOR YOURSELF
          </span>
          <h1>{title}</h1>
          <p>
            {pool.length} questions available. Settle in, take your time, and
            see what clicks.
          </p>
          {notice && (
            <div className="notice warning" role="status">
              {notice}
            </div>
          )}
          {pool.length ? (
            <>
              <div className="setup-fields">
                <div className="field">
                  <label htmlFor="session-mode">
                    How would you like to study?
                  </label>
                  <select
                    id="session-mode"
                    value={mode}
                    onChange={(e) =>
                      setMode(e.target.value as 'practice' | 'timed')
                    }
                  >
                    <option value="practice">Practice · learn as you go</option>
                    <option value="timed">Timed · review at the end</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="question-count">Number of questions</label>
                  <input
                    id="question-count"
                    type="number"
                    min="1"
                    max={pool.length}
                    value={count}
                    onChange={(e) => setCount(Number(e.target.value))}
                  />
                </div>
                {mode === 'timed' && (
                  <div className="field">
                    <label htmlFor="duration">Time limit, in minutes</label>
                    <input
                      id="duration"
                      type="number"
                      min="1"
                      max="180"
                      value={minutes}
                      onChange={(e) => setMinutes(Number(e.target.value))}
                    />
                  </div>
                )}
              </div>
              <label className="check-row">
                <input
                  type="checkbox"
                  checked={shuffle}
                  onChange={(e) => setShuffle(e.target.checked)}
                />
                Shuffle question order
              </label>
              <div className="notice">
                {mode === 'timed'
                  ? 'The clock keeps running if you leave. Answers save as you go. Explanations open when you finish.'
                  : 'Check each answer, ask for a hint, and explore the explanation at your own pace.'}
              </div>
              <p className="result-note">
                {pool.every((q) => q.marks)
                  ? 'GATE marking applies: MCQ errors lose one-third of the question’s marks. MSQ and NAT have no penalty.'
                  : 'This model collection has no assigned marks. Results show correct answers and accuracy.'}
              </p>
              <div className="feature-actions">
                <button
                  className="button primary"
                  disabled={
                    !Number.isInteger(count) ||
                    count < 1 ||
                    count > pool.length ||
                    (mode === 'timed' &&
                      (!Number.isFinite(minutes) ||
                        minutes < 1 ||
                        minutes > 180))
                  }
                  onClick={() =>
                    progress.activeSessionId ? setReplace(true) : start()
                  }
                >
                  <Icon name={mode === 'timed' ? 'clock' : 'book'} size={17} />
                  {mode === 'timed' ? 'Start timed set' : 'Start practicing'}
                </button>
                <a className="button ghost" href="/questions/">
                  Back to questions
                </a>
              </div>
            </>
          ) : (
            <div className="empty">
              <p>No questions match this selection.</p>
              <a href="/questions/" className="button">
                Keep exploring
              </a>
            </div>
          )}
        </div>
        {replace && (
          <Modal title="Start a fresh session?" onClose={closeReplace}>
            <p>
              You have an unfinished session. Starting this one replaces your
              active session; past attempts stay saved.
            </p>
            <div className="feature-actions">
              <button className="button" onClick={closeReplace}>
                Keep current session
              </button>
              <button className="button primary" onClick={start}>
                Start fresh
              </button>
            </div>
            <a
              className="text-link"
              href={`/practice/?resume=${progress.activeSessionId}`}
            >
              Resume the saved session
            </a>
          </Modal>
        )}
      </>
    );
  const selected = session.questionIds.map((id) =>
    questions.find((q) => q.id === id)!,
  );
  if (session.submittedAt) {
    const sessionAttempts = progress.attempts.filter(
      (a) => a.sessionId === session.id,
    );
    const outcomes = selected.map((q) =>
      session.mode === 'timed'
        ? evaluate(q, session.responses[q.id])
        : (sessionAttempts
            .filter((a) => a.questionId === q.id)
            .sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0]
            ?.outcome ?? 'unanswered'),
    );
    const correct = outcomes.filter((o) => o === 'correct').length,
      incorrect = outcomes.filter((o) => o === 'incorrect').length;
    const marked = selected.every((q) => q.marks) && session.mode === 'timed';
    const points =
      selected.reduce(
        (sum, q) => sum + scoreThirds(q, session.responses[q.id]),
        0,
      ) / 3;
    return (
      <>
        <header className="page-header">
          <span className="eyebrow">
            <span className="line" />A GOOD PLACE TO PAUSE
          </span>
          <h1>More than a score.</h1>
          <p>
            Every question you worked through is something to build on. Take a
            look at what clicked and what deserves another visit.
          </p>
        </header>
        <div className="stats-grid">
          <div className="stat">
            <strong>
              {correct}
              <span> / {selected.length}</span>
            </strong>
            <span>Correct answers</span>
          </div>
          <div className="stat">
            <strong>{Math.round((correct / selected.length) * 100)}%</strong>
            <span>Accuracy across the set</span>
          </div>
          <div className="stat">
            <strong>{marked ? points.toFixed(2) : incorrect}</strong>
            <span>{marked ? 'GATE-style marks' : 'To work through again'}</span>
          </div>
          <div className="stat">
            <strong>
              {formatTime(
                Math.max(
                  0,
                  Math.round(
                    ((session.deadline
                      ? Math.min(session.deadline, session.submittedAt)
                      : session.submittedAt) -
                      session.startedAt) /
                      1000,
                  ),
                ),
              )}
            </strong>
            <span>Time elapsed</span>
          </div>
        </div>
        {session.mode === 'practice' && (
          <p className="result-note mb-24">
            Practice results use the first submitted attempt for each question
            in this session. Hinted answers are included here; your progress
            page separates independent first-try answers.
          </p>
        )}
        <div className="section-heading">
          <h2>The useful part: your review</h2>
          <a className="text-link" href="/review/">
            Open revision
          </a>
        </div>
        <div className="results-list">
          {selected.map((q, i) => (
            <details key={q.id}>
              <summary>
                <span className={`result-symbol result-${outcomes[i]}`}>
                  <Icon
                    name={
                      outcomes[i] === 'correct'
                        ? 'check'
                        : outcomes[i] === 'incorrect'
                          ? 'close'
                          : 'book'
                    }
                    size={18}
                  />
                </span>
                <span>{q.title}</span>
                <span className="badge">{outcomes[i]}</span>
              </summary>
              <p className="result-note">
                Your saved answer:{' '}
                {Array.isArray(session.responses[q.id])
                  ? (session.responses[q.id] as string[]).join(', ') ||
                    'No answer'
                  : session.responses[q.id] || 'No answer'}
              </p>
              <Solution question={q} />
            </details>
          ))}
        </div>
        <div className="feature-actions mt-24">
          <a className="button primary" href="/questions/">
            Keep exploring
          </a>
          <a className="button" href="/progress/">
            See my progress
          </a>
          <a
            className="button"
            href={`/practice/?ids=${session.questionIds.join(',')}&mode=${session.mode}`}
          >
            Try this set again
          </a>
        </div>
      </>
    );
  }
  const q = selected[session.index];
  const answered = selected.filter((q) =>
    isAnswered(session.responses[q.id]),
  ).length;
  const response = session.responses[q.id] ?? (q.type === 'MSQ' ? [] : '');
  const change = (value: Response) =>
    update({ responses: { ...currentRef.current!.responses, [q.id]: value } });
  return (
    <>
      <div className="session-toolbar">
        <div>
          <span className="eyebrow">
            {session.mode === 'timed' ? 'TIMED SET' : 'PRACTICE SESSION'}
          </span>
          <h1>{session.title}</h1>
        </div>
        {session.mode === 'timed' && (
          <div
            className={`timer${seconds !== null && seconds < 60 ? ' urgent' : ''}`}
            role="timer"
            aria-label="Time remaining"
          >
            <Icon name="clock" size={18} />
            {formatTime(seconds ?? 0)}
          </div>
        )}
      </div>
      <div className="study-layout">
        <div>
          {session.mode === 'practice' ? (
            <PracticeQuestion
              key={`${session.id}-${q.id}`}
              question={q}
              showTools={false}
              initialResponse={response}
              onResponseChange={change}
              sessionId={session.id}
            />
          ) : (
            <article className="study-paper">
              <QuestionHeading question={q} />
              <AnswerInputs
                question={q}
                response={response}
                onChange={change}
              />
              <div className="question-actions">
                <button
                  className="text-button"
                  onClick={() => change(q.type === 'MSQ' ? [] : '')}
                >
                  Clear answer
                </button>
                <p className="result-note">Answers save automatically.</p>
              </div>
            </article>
          )}
          <div className="session-navigation">
            <button
              className="button"
              disabled={session.index === 0}
              onClick={() => update({ index: session.index - 1 })}
            >
              Previous question
            </button>
            <button
              className="button ghost"
              aria-pressed={session.flags.includes(q.id)}
              onClick={() =>
                update({
                  flags: session.flags.includes(q.id)
                    ? session.flags.filter((id) => id !== q.id)
                    : [...session.flags, q.id],
                })
              }
            >
              <Icon name="flag" size={15} />
              {session.flags.includes(q.id)
                ? 'Flagged for review'
                : 'Mark for review'}
            </button>
            {session.index < selected.length - 1 ? (
              <button
                className="button primary"
                onClick={() => {
                  update({ index: session.index + 1 });
                  window.scrollTo({ top: 0 });
                }}
              >
                Next question
              </button>
            ) : (
              <button
                className="button primary"
                onClick={() => setConfirm(true)}
              >
                Finish set
              </button>
            )}
          </div>
        </div>
        <aside className="study-aside">
          <div className="aside-box">
            <h3>Your question map</h3>
            <div className="palette">
              {selected.map((item, i) => (
                <button
                  key={item.id}
                  className={`${isAnswered(session.responses[item.id]) ? 'answered ' : ''}${session.index === i ? 'current ' : ''}${session.flags.includes(item.id) ? 'flagged' : ''}`}
                  onClick={() => update({ index: i })}
                  aria-label={`Question ${i + 1}${isAnswered(session.responses[item.id]) ? ', answered' : ', unanswered'}${session.flags.includes(item.id) ? ', flagged' : ''}`}
                  aria-current={session.index === i ? 'step' : undefined}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <p className="palette-legend">
              Blue: answered · Dot: flagged
              <br />
              {answered} of {selected.length} answered
            </p>
            <button className="button primary" onClick={() => setConfirm(true)}>
              {session.mode === 'timed' ? 'Submit set' : 'Finish practice'}
            </button>
          </div>
          <div className="aside-box">
            <h3>A small reminder</h3>
            <p>
              {session.mode === 'timed'
                ? 'You can revisit any question before submitting. A review flag does not change your answer.'
                : 'Understanding one question well is better than rushing through ten.'}
            </p>
            <a className="text-link" href="/">
              Return to desk
            </a>
          </div>
        </aside>
      </div>
      {confirm && (
        <Modal
          title={
            session.mode === 'timed'
              ? 'Ready to submit?'
              : 'Finish this practice?'
          }
          onClose={closeConfirm}
        >
          <p>
            {selected.length - answered} unanswered · {session.flags.length}{' '}
            flagged for review.{' '}
            {session.mode === 'timed'
              ? 'After submitting, answers are locked and explanations become available.'
              : 'Your submitted attempts are saved.'}
          </p>
          <div className="feature-actions">
            <button className="button" onClick={closeConfirm}>
              Keep working
            </button>
            <button className="button primary" onClick={submit}>
              Finish and review
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
