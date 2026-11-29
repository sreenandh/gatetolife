import { describe, expect, it } from 'vitest';
import { backupSchema, emptyProgress, mergeProgress } from './store';
import type { Attempt } from './schema';
const attempt: Attempt = {
  id: 'a',
  questionId: 'q',
  revision: 1,
  response: 'A',
  outcome: 'incorrect',
  hinted: false,
  mode: 'practice',
  createdAt: '2026-11-26T12:00:00.000Z',
};
describe('portable progress', () => {
  it('round-trips a backup with notes and bookmarks', () => {
    const data = {
      ...emptyProgress(),
      attempts: [attempt],
      notes: { q: { value: 'My note', updatedAt: attempt.createdAt } },
      bookmarks: { q: { value: 'true', updatedAt: attempt.createdAt } },
    };
    expect(backupSchema.parse(JSON.parse(JSON.stringify(data)))).toEqual(data);
  });
  it('merges attempts by stable ID without erasing existing progress', () => {
    const current = { ...emptyProgress(), attempts: [attempt] };
    const incoming = {
      ...emptyProgress(),
      attempts: [
        attempt,
        { ...attempt, id: 'b', response: 'B', outcome: 'correct' as const },
      ],
    };
    const result = mergeProgress(current, incoming);
    expect(result.attempts).toHaveLength(2);
    expect(mergeProgress(result, incoming).attempts).toHaveLength(2);
  });
  it('keeps newer note edits and bookmark removals', () => {
    const current = {
      ...emptyProgress(),
      notes: { q: { value: 'New', updatedAt: '2026-11-27T00:00:00.000Z' } },
      bookmarks: {
        q: { value: 'false', updatedAt: '2026-11-27T00:00:00.000Z' },
      },
    };
    const incoming = {
      ...emptyProgress(),
      notes: { q: { value: 'Old', updatedAt: attempt.createdAt } },
      bookmarks: { q: { value: 'true', updatedAt: attempt.createdAt } },
    };
    expect(mergeProgress(current, incoming).notes.q.value).toBe('New');
    expect(mergeProgress(current, incoming).bookmarks.q.value).toBe('false');
  });
  it('rejects unsupported versions and malformed attempts', () => {
    expect(
      backupSchema.safeParse({ ...emptyProgress(), version: 2 }).success,
    ).toBe(false);
    expect(
      backupSchema.safeParse({
        ...emptyProgress(),
        attempts: [{ ...attempt, outcome: 'made-up' }],
      }).success,
    ).toBe(false);
  });
  it('does not restore a foreign active timer during import', () => {
    expect(
      mergeProgress(emptyProgress(), {
        ...emptyProgress(),
        activeSessionId: 'another-device',
      }).activeSessionId,
    ).toBeNull();
  });
});
