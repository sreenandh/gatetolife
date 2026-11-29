import { describe, expect, it } from 'vitest';
import {
  evaluate,
  formatTime,
  isAnswered,
  remainingSeconds,
  scoreThirds,
} from './scoring';
import type { QuestionData, Session } from './schema';
const base = {
  title: 'Test',
  revision: 1,
  subject: 'Test',
  topic: 'Test',
  difficulty: 'Foundation' as const,
  date: '2026-11-26',
  source: 'Test fixture',
  sourceNumber: 1,
  prompt: 'Test',
  hint: 'Test',
  takeaway: 'Test',
};
const options = (['A', 'B', 'C', 'D'] as const).map((id) => ({
  id,
  text: id,
  explanation: 'Test',
}));
const mcq: QuestionData = {
  ...base,
  type: 'MCQ',
  options,
  answer: 'B',
  marks: 2,
};
const msq: QuestionData = {
  ...base,
  type: 'MSQ',
  options,
  answer: ['A', 'C'],
  marks: 2,
};
const nat: QuestionData = {
  ...base,
  type: 'NAT',
  answer: { min: 1.24, max: 1.26 },
  marks: 1,
};
describe('GATE evaluation', () => {
  it('distinguishes blank, wrong, and correct MCQ answers', () => {
    expect(evaluate(mcq, '')).toBe('unanswered');
    expect(evaluate(mcq, 'A')).toBe('incorrect');
    expect(evaluate(mcq, 'B')).toBe('correct');
  });
  it('requires all and only the correct MSQ options, in any order', () => {
    expect(evaluate(msq, ['C', 'A'])).toBe('correct');
    expect(evaluate(msq, ['A'])).toBe('incorrect');
    expect(evaluate(msq, ['A', 'C', 'D'])).toBe('incorrect');
    expect(evaluate(msq, [])).toBe('unanswered');
  });
  it('accepts inclusive numerical boundaries and rejects malformed input', () => {
    for (const v of ['1.24', '1.26', '1.2500', ' +1.25 '])
      expect(evaluate(nat, v)).toBe('correct');
    for (const v of [
      '1.239',
      '1.261',
      '1.25e0',
      'NaN',
      'Infinity',
      '0x1',
      '1.25kg',
      '1,25',
    ])
      expect(evaluate(nat, v)).toBe('incorrect');
    expect(evaluate(nat, '  ')).toBe('unanswered');
  });
  it('handles zero and negative numerical answers', () => {
    const q: QuestionData = { ...nat, answer: { min: -1, max: 0 } };
    expect(evaluate(q, '-0.5')).toBe('correct');
    expect(evaluate(q, '0')).toBe('correct');
    expect(isAnswered('0')).toBe(true);
  });
  it('uses integer thirds for penalties without rounding accumulation', () => {
    expect(scoreThirds(mcq, 'B')).toBe(6);
    expect(scoreThirds(mcq, 'A')).toBe(-2);
    expect(scoreThirds({ ...mcq, marks: 1 }, 'A')).toBe(-1);
    expect(scoreThirds(mcq, '')).toBe(0);
    expect(scoreThirds(msq, ['A'])).toBe(0);
    expect(scoreThirds(nat, '0')).toBe(0);
    expect(scoreThirds({ ...mcq, marks: undefined }, 'B')).toBe(0);
  });
});
describe('timer recovery', () => {
  const session: Session = {
    id: 's',
    questionIds: ['q'],
    revisions: { q: 1 },
    title: 'Test',
    mode: 'timed',
    startedAt: 0,
    deadline: 120000,
    responses: {},
    flags: [],
    index: 0,
  };
  it('derives time from an absolute deadline, including after reopening', () => {
    expect(remainingSeconds(session, 30000)).toBe(90);
    expect(remainingSeconds(session, 119001)).toBe(1);
    expect(remainingSeconds(session, 125000)).toBe(0);
    expect(remainingSeconds({ ...session, deadline: null }, 125000)).toBeNull();
  });
  it('formats minutes consistently', () => {
    expect(formatTime(0)).toBe('00:00');
    expect(formatTime(125)).toBe('02:05');
    expect(formatTime(10800)).toBe('180:00');
  });
});
