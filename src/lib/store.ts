import { openDB, type DBSchema } from 'idb';
import { z } from 'zod';
import type { Attempt, Session } from './schema';

export type SavedItem = { value: string; updatedAt: string };
export type Progress = {
  version: 1;
  attempts: Attempt[];
  bookmarks: Record<string, SavedItem>;
  notes: Record<string, SavedItem>;
  sessions: Session[];
  activeSessionId: string | null;
};
const responseSchema = z.union([z.string(), z.array(z.string())]);
const attemptSchema = z.object({
  id: z.string().min(1),
  questionId: z.string().min(1),
  revision: z.number().int().positive(),
  response: responseSchema,
  outcome: z.enum(['correct', 'incorrect', 'unanswered', 'revealed']),
  hinted: z.boolean(),
  mode: z.enum(['practice', 'timed']),
  createdAt: z.iso.datetime(),
  sessionId: z.string().optional(),
});
const sessionSchema = z
  .object({
    id: z.string().min(1),
    questionIds: z.array(z.string()).min(1),
    revisions: z.record(z.string(), z.number().int().positive()),
    title: z.string(),
    mode: z.enum(['practice', 'timed']),
    startedAt: z.number(),
    deadline: z.number().nullable(),
    responses: z.record(z.string(), responseSchema),
    flags: z.array(z.string()),
    index: z.number().int().nonnegative(),
    submittedAt: z.number().optional(),
  })
  .refine(
    (s) =>
      s.index < s.questionIds.length &&
      new Set(s.questionIds).size === s.questionIds.length &&
      s.questionIds.every((id) => s.revisions[id]),
    'Invalid session questions or position',
  );
const itemSchema = z.object({ value: z.string(), updatedAt: z.iso.datetime() });
export const backupSchema = z.object({
  version: z.literal(1),
  attempts: z.array(attemptSchema),
  bookmarks: z.record(z.string(), itemSchema),
  notes: z.record(z.string(), itemSchema),
  sessions: z.array(sessionSchema),
  activeSessionId: z.string().nullable(),
});
export function emptyProgress(): Progress {
  return {
    version: 1,
    attempts: [],
    bookmarks: {},
    notes: {},
    sessions: [],
    activeSessionId: null,
  };
}
interface StudyDB extends DBSchema {
  state: { key: string; value: Progress };
}
let database: ReturnType<typeof openDB<StudyDB>> | undefined;
let memory = emptyProgress();
let unavailable = false;
const listeners = new Set<() => void>();
export function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}
function notify() {
  listeners.forEach((l) => l());
  if (typeof window !== 'undefined')
    window.dispatchEvent(new Event('study-updated'));
}
function fail() {
  unavailable = true;
  if (typeof window !== 'undefined')
    window.dispatchEvent(new Event('study-storage-error'));
}
export function storageUnavailable() {
  return unavailable;
}
function db() {
  return (database ??= openDB<StudyDB>('gate-to-life', 1, {
    upgrade(database) {
      database.createObjectStore('state');
    },
  }));
}
export async function loadProgress(): Promise<Progress> {
  if (unavailable) return memory;
  try {
    memory = (await (await db()).get('state', 'progress')) ?? emptyProgress();
    return memory;
  } catch {
    fail();
    return memory;
  }
}
// A read/write transaction serializes updates even between browser tabs.
export async function updateProgress(
  change: (progress: Progress) => Progress,
): Promise<Progress> {
  if (unavailable) {
    memory = change(memory);
    notify();
    return memory;
  }
  try {
    const tx = (await db()).transaction('state', 'readwrite');
    const current = (await tx.store.get('progress')) ?? emptyProgress();
    const next = change(current);
    await tx.store.put(next, 'progress');
    await tx.done;
    memory = next;
  } catch {
    fail();
    memory = change(memory);
  }
  notify();
  return memory;
}
export async function addAttempt(attempt: Attempt) {
  return updateProgress((p) =>
    p.attempts.some((a) => a.id === attempt.id)
      ? p
      : { ...p, attempts: [...p.attempts, attempt] },
  );
}
export async function saveSession(session: Session) {
  return updateProgress((p) => {
    const old = p.sessions.find((s) => s.id === session.id);
    if (old?.submittedAt) return p;
    return {
      ...p,
      sessions: [...p.sessions.filter((s) => s.id !== session.id), session],
      activeSessionId: session.submittedAt ? null : session.id,
    };
  });
}
export async function finishSession(session: Session, attempts: Attempt[]) {
  return updateProgress((p) => {
    if (p.sessions.find((s) => s.id === session.id)?.submittedAt) return p;
    const ids = new Set(p.attempts.map((a) => a.id));
    return {
      ...p,
      sessions: [...p.sessions.filter((s) => s.id !== session.id), session],
      activeSessionId:
        p.activeSessionId === session.id ? null : p.activeSessionId,
      attempts: [...p.attempts, ...attempts.filter((a) => !ids.has(a.id))],
    };
  });
}
export function mergeProgress(current: Progress, incoming: Progress): Progress {
  const byId = <T extends { id: string }>(a: T[], b: T[]) => [
    ...new Map([...b, ...a].map((item) => [item.id, item])).values(),
  ];
  const mergeItems = (
    a: Record<string, SavedItem>,
    b: Record<string, SavedItem>,
  ) => {
    const result = { ...a };
    for (const [id, item] of Object.entries(b))
      if (!result[id] || item.updatedAt > result[id].updatedAt)
        result[id] = item;
    return result;
  };
  return {
    version: 1,
    attempts: byId(current.attempts, incoming.attempts),
    sessions: byId(current.sessions, incoming.sessions),
    bookmarks: mergeItems(current.bookmarks, incoming.bookmarks),
    notes: mergeItems(current.notes, incoming.notes),
    activeSessionId: current.activeSessionId,
  };
}
export async function importProgress(text: string) {
  if (text.length > 10_000_000)
    throw new Error('This backup is too large (maximum 10 MB).');
  const parsed = backupSchema.safeParse(JSON.parse(text));
  if (!parsed.success)
    throw new Error(
      'This file is not a supported Gate to Life backup. Your existing progress has not changed.',
    );
  return updateProgress((p) => mergeProgress(p, parsed.data));
}
