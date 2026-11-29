import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  addAttempt,
  emptyProgress,
  finishSession,
  loadProgress,
  saveSession,
  updateProgress,
} from './store';
import type { Attempt, Session } from './schema';
const session: Session = {
  id: 'test-session',
  title: 'Test',
  questionIds: ['q'],
  revisions: { q: 1 },
  mode: 'timed',
  startedAt: 100,
  deadline: 1000,
  responses: { q: 'A' },
  flags: [],
  index: 0,
};
const attempt: Attempt = {
  id: 'test-session:q',
  questionId: 'q',
  revision: 1,
  response: 'A',
  outcome: 'correct',
  hinted: false,
  mode: 'timed',
  createdAt: '2026-11-26T12:00:00.000Z',
  sessionId: 'test-session',
};
beforeEach(async () => {
  await updateProgress(() => emptyProgress());
});
describe('durable study actions', () => {
  it('persists answers and a resumable absolute timer', async () => {
    await saveSession(session);
    const saved = await loadProgress();
    expect(saved.activeSessionId).toBe(session.id);
    expect(saved.sessions[0]).toEqual(session);
  });
  it('submits once even when two finish requests race', async () => {
    await saveSession(session);
    const finished = { ...session, submittedAt: 500 };
    await Promise.all([
      finishSession(finished, [attempt]),
      finishSession(finished, [attempt]),
    ]);
    const saved = await loadProgress();
    expect(saved.attempts).toHaveLength(1);
    expect(saved.sessions).toHaveLength(1);
    expect(saved.activeSessionId).toBeNull();
  });
  it('ignores late autosaves after submission', async () => {
    await saveSession(session);
    await finishSession({ ...session, submittedAt: 500 }, [attempt]);
    await saveSession({ ...session, responses: { q: 'B' } });
    const saved = await loadProgress();
    expect(saved.sessions[0].responses.q).toBe('A');
    expect(saved.sessions[0].submittedAt).toBe(500);
  });
  it('deduplicates repeated practice writes and preserves unrelated notes', async () => {
    await updateProgress((p) => ({
      ...p,
      notes: { q: { value: 'Keep this', updatedAt: attempt.createdAt } },
    }));
    await Promise.all([addAttempt(attempt), addAttempt(attempt)]);
    const saved = await loadProgress();
    expect(saved.attempts).toHaveLength(1);
    expect(saved.notes.q.value).toBe('Keep this');
  });
});
