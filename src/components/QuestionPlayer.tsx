import Icon from './Icon';
import { useEffect, useRef, useState } from 'react';
import type { Question, Response, Outcome } from '../lib/schema';
import { evaluate, isAnswered } from '../lib/scoring';
import { addAttempt, updateProgress } from '../lib/store';
import { useProgress } from './useProgress';

export function Html({
  html,
  className = '',
}: {
  html: string;
  className?: string;
}) {
  return (
    <div className={className} dangerouslySetInnerHTML={{ __html: html }} />
  );
}
export function Solution({ question }: { question: Question }) {
  return (
    <section className="solution" aria-label="Worked explanation">
      <div className="solution-heading">Let’s work it out</div>
      <Html html={question.explanation} className="prose" />
      {question.type !== 'NAT' && (
        <div className="option-explanations">
          <h3>Every option, explained</h3>
          {question.options.map((o) => (
            <div className="option-explanation" key={o.id}>
              <span className="answer-letter">{o.id}</span>
              <Html html={question.optionsHtml[o.id].explanation} />
            </div>
          ))}
        </div>
      )}
      <div className="takeaway">
        <span className="tiny-label">TAKE THIS WITH YOU</span>
        <Html html={question.takeawayHtml} />
      </div>
      <p className="question-source-note">
        Source: {question.source} · Question {question.sourceNumber} ·
        Explanation revision {question.revision}
      </p>
      <a
        className="text-link"
        href={`https://github.com/sreenandh/gatetolife/issues/new?title=${encodeURIComponent(`Question correction: ${question.id}`)}&body=${encodeURIComponent(`Question: https://gatetolife.in/questions/${question.id}/\n\nWhat needs correcting?\n\nSuggested correction and source:\n`)}`}
        target="_blank"
        rel="noreferrer"
      >
        Spotted something? Suggest a correction
      </a>
    </section>
  );
}
export function AnswerInputs({
  question: q,
  response,
  onChange,
  locked = false,
  reveal = false,
}: {
  question: Question;
  response: Response;
  onChange: (response: Response) => void;
  locked?: boolean;
  reveal?: boolean;
}) {
  if (q.type === 'NAT')
    return (
      <div className="field">
        <label htmlFor={`nat-${q.id}`}>Your numerical answer</label>
        <input
          id={`nat-${q.id}`}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={typeof response === 'string' ? response : ''}
          onChange={(e) => onChange(e.target.value)}
          disabled={locked}
          placeholder="Enter a number"
          aria-describedby={`nat-help-${q.id}`}
        />
        <p id={`nat-help-${q.id}`} className="result-note">
          Use a decimal number, with a minus sign if needed. No units or
          expressions.
        </p>
        {reveal && (
          <p className="result-note">
            Accepted range: {q.answer.min} to {q.answer.max}, inclusive.
          </p>
        )}
      </div>
    );
  return (
    <fieldset className="answer-options">
      <legend>
        {q.type === 'MSQ' ? 'Select all correct answers' : 'Select one answer'}
      </legend>
      {q.options.map((option) => {
        const selected = Array.isArray(response)
          ? response.includes(option.id)
          : response === option.id;
        const correct =
          q.type === 'MCQ'
            ? q.answer === option.id
            : q.answer.includes(option.id);
        const resultClass =
          reveal && correct
            ? ' correct'
            : reveal && selected && !correct
              ? ' incorrect'
              : '';
        return (
          <label
            key={option.id}
            className={`answer-option${selected ? ' selected' : ''}${locked ? ' locked' : ''}${resultClass}`}
          >
            <input
              type={q.type === 'MCQ' ? 'radio' : 'checkbox'}
              name={`answer-${q.id}`}
              value={option.id}
              checked={selected}
              disabled={locked}
              onChange={() =>
                onChange(
                  q.type === 'MCQ'
                    ? option.id
                    : selected
                      ? (Array.isArray(response) ? response : []).filter(
                          (v) => v !== option.id,
                        )
                      : [
                          ...(Array.isArray(response) ? response : []),
                          option.id,
                        ],
                )
              }
            />
            <span className="answer-letter">{option.id}</span>
            <Html
              html={q.optionsHtml[option.id].text}
              className="answer-text"
            />
            {reveal && correct ? (
              <span className="option-label result-correct">
                Correct <Icon name="check" size={14} />
              </span>
            ) : reveal && selected ? (
              <span className="option-label result-incorrect">
                Your choice <Icon name="close" size={14} />
              </span>
            ) : selected ? (
              <Icon name="check" size={16} />
            ) : null}
          </label>
        );
      })}
    </fieldset>
  );
}
export function QuestionHeading({ question: q }: { question: Question }) {
  return (
    <>
      <div className="question-top">
        <span className="badge blue">{q.subject}</span>
        <span className="badge">{q.type}</span>
        <span className="question-source">
          {q.marks
            ? `${q.marks} ${q.marks === 1 ? 'mark' : 'marks'}`
            : 'MODEL PRACTICE'}
        </span>
      </div>
      <h2 className="question-title">{q.title}</h2>
      <Html html={q.promptHtml} className="question-prompt" />
    </>
  );
}
export function QuestionTools({ question: q }: { question: Question }) {
  const { progress, ready } = useProgress();
  const saved = progress.bookmarks[q.id]?.value === 'true';
  const [note, setNote] = useState('');
  const [message, setMessage] = useState('');
  const initialized = useRef<string | null>(null);
  useEffect(() => {
    if (ready && initialized.current !== q.id) {
      setNote(progress.notes[q.id]?.value ?? '');
      initialized.current = q.id;
      setMessage('');
    }
  }, [ready, q.id, progress]);
  async function bookmark() {
    await updateProgress((p) => ({
      ...p,
      bookmarks: {
        ...p.bookmarks,
        [q.id]: {
          value: p.bookmarks[q.id]?.value === 'true' ? 'false' : 'true',
          updatedAt: new Date().toISOString(),
        },
      },
    }));
  }
  return (
    <aside className="study-aside">
      <div className="aside-box">
        <h3>A place in your syllabus</h3>
        <div className="aside-label">SUBJECT</div>
        <div className="aside-value">{q.subject}</div>
        <div className="aside-label">TOPIC</div>
        <div className="aside-value">{q.topic}</div>
        <div className="aside-label">LEVEL</div>
        <div className="aside-value">{q.difficulty}</div>
        <button
          className="button"
          type="button"
          onClick={bookmark}
          disabled={!ready}
          aria-pressed={saved}
        >
          <Icon name="bookmark" size={16} />
          {saved ? 'Bookmarked' : 'Save for later'}
        </button>
      </div>
      <div className="aside-box">
        <h3>Your margin notes</h3>
        <p>What made it click? Leave a reminder for future you.</p>
        <label className="sr-only" htmlFor={`note-${q.id}`}>
          Personal note
        </label>
        <textarea
          id={`note-${q.id}`}
          value={note}
          maxLength={20000}
          onChange={(e) => {
            setNote(e.target.value);
            setMessage('Unsaved changes');
          }}
          placeholder="The bit I want to remember…"
          disabled={!ready}
        />
        <button
          className="button small"
          disabled={!ready}
          onClick={async () => {
            await updateProgress((p) => ({
              ...p,
              notes: {
                ...p.notes,
                [q.id]: { value: note, updatedAt: new Date().toISOString() },
              },
            }));
            setMessage('Note saved on this device');
          }}
        >
          Save note
        </button>
        <p className="note-status" role="status">
          {message}
        </p>
      </div>
    </aside>
  );
}
export default function PracticeQuestion({
  question,
  onComplete,
  showTools = true,
  initialResponse,
  onResponseChange,
  sessionId,
}: {
  question: Question;
  onComplete?: () => void;
  showTools?: boolean;
  initialResponse?: Response;
  onResponseChange?: (response: Response) => void;
  sessionId?: string;
}) {
  const [response, setResponse] = useState<Response>(
    initialResponse ?? (question.type === 'MSQ' ? [] : ''),
  );
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [hinted, setHinted] = useState(false);
  const submitting = useRef(false);
  const attemptId = useRef<string | null>(null);
  const [saving, setSaving] = useState(false);
  async function submit(reveal = false) {
    if (submitting.current || outcome || (!reveal && !isAnswered(response)))
      return;
    if (
      !reveal &&
      question.type === 'NAT' &&
      (typeof response !== 'string' ||
        !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(response.trim()))
    )
      return;
    submitting.current = true;
    setSaving(true);
    const result = reveal ? 'revealed' : evaluate(question, response);
    attemptId.current ??= crypto.randomUUID();
    await addAttempt({
      id: attemptId.current,
      questionId: question.id,
      revision: question.revision,
      response,
      outcome: result,
      hinted,
      mode: 'practice',
      createdAt: new Date().toISOString(),
      sessionId,
    });
    setOutcome(result);
    setSaving(false);
    onComplete?.();
  }
  function changeResponse(value: Response) {
    setResponse(value);
    onResponseChange?.(value);
  }
  function retry() {
    changeResponse(question.type === 'MSQ' ? [] : '');
    setOutcome(null);
    setHinted(false);
    submitting.current = false;
    attemptId.current = null;
  }
  const body = (
    <article className="study-paper">
      <QuestionHeading question={question} />
      <AnswerInputs
        question={question}
        response={response}
        onChange={changeResponse}
        locked={Boolean(outcome)}
        reveal={Boolean(outcome)}
      />
      {!outcome && (
        <div className="question-actions">
          <button
            className="button primary"
            disabled={!isAnswered(response) || saving}
            onClick={() => submit()}
          >
            {saving ? 'Saving…' : 'Check answer'}
          </button>
          <button
            className="button ghost"
            onClick={() => setHinted(true)}
            disabled={hinted}
          >
            A little hint
          </button>
          <button
            className="text-button"
            onClick={() => submit(true)}
            disabled={saving}
          >
            Show solution
          </button>
        </div>
      )}
      {question.type === 'NAT' &&
        isAnswered(response) &&
        typeof response === 'string' &&
        !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(response.trim()) && (
          <p className="result-note" role="alert">
            Enter a number such as 12, −0.5 (using a standard minus sign), or
            1.25.
          </p>
        )}
      {hinted && !outcome && (
        <div className="hint">
          <Html html={question.hintHtml} />
        </div>
      )}
      {outcome && (
        <>
          <div className={`feedback ${outcome}`} role="status">
            <Icon
              name={
                outcome === 'correct'
                  ? 'check'
                  : outcome === 'incorrect'
                    ? 'close'
                    : 'book'
              }
            />
            <div>
              <h3>
                {outcome === 'correct'
                  ? hinted
                    ? 'You got it, with a little help.'
                    : 'That’s right. Keep that thought.'
                  : outcome === 'incorrect'
                    ? 'Not quite. Here’s the useful part.'
                    : 'Let’s understand it together.'}
              </h3>
              <p>
                {outcome === 'revealed'
                  ? 'Saved as a revealed solution, not a correct attempt.'
                  : hinted
                    ? 'This attempt is marked as assisted.'
                    : 'Your attempt is saved. The reasoning matters more than the tick.'}
              </p>
            </div>
          </div>
          <Solution question={question} />
          <button className="button small mt-24" onClick={retry}>
            Try again
          </button>
        </>
      )}
    </article>
  );
  return showTools ? (
    <div className="study-layout">
      {body}
      <QuestionTools question={question} />
    </div>
  ) : (
    body
  );
}
