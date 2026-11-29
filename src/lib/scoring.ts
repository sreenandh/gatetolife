import type { QuestionData, Response, Outcome, Session } from './schema';
export function isAnswered(response: Response | undefined): boolean {
  return Array.isArray(response)
    ? response.length > 0
    : typeof response === 'string' && response.trim() !== '';
}
export function evaluate(
  question: QuestionData,
  response: Response | undefined,
): Exclude<Outcome, 'revealed'> {
  if (!isAnswered(response)) return 'unanswered';
  if (question.type === 'MCQ')
    return response === question.answer ? 'correct' : 'incorrect';
  if (question.type === 'MSQ') {
    if (!Array.isArray(response)) return 'incorrect';
    const selected = new Set(response);
    return selected.size === question.answer.length &&
      question.answer.every((a) => selected.has(a))
      ? 'correct'
      : 'incorrect';
  }
  if (
    typeof response !== 'string' ||
    !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(response.trim())
  )
    return 'incorrect';
  const value = Number(response);
  return Number.isFinite(value) &&
    value >= question.answer.min &&
    value <= question.answer.max
    ? 'correct'
    : 'incorrect';
}
// Store marks in thirds to avoid floating point accumulation of MCQ penalties.
export function scoreThirds(
  question: QuestionData,
  response: Response | undefined,
): number {
  if (!question.marks) return 0;
  const outcome = evaluate(question, response);
  if (outcome === 'correct') return question.marks * 3;
  return outcome === 'incorrect' && question.type === 'MCQ'
    ? -question.marks
    : 0;
}
export function remainingSeconds(session: Session, now = Date.now()) {
  return session.deadline === null
    ? null
    : Math.max(0, Math.ceil((session.deadline - now) / 1000));
}
export function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
}
