import { z } from 'zod';

const option = z.object({
  id: z.enum(['A', 'B', 'C', 'D']),
  text: z.string().min(1),
  explanation: z.string().min(1),
});
const common = {
  title: z.string().min(1),
  revision: z.number().int().positive().default(1),
  subject: z.string().min(1),
  topic: z.string().min(1),
  difficulty: z.enum(['Foundation', 'Moderate', 'Challenging']),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  source: z.string().min(1),
  sourceNumber: z.number().int().positive(),
  marks: z.union([z.literal(1), z.literal(2)]).optional(),
  prompt: z.string().min(1),
  hint: z.string().min(1),
  takeaway: z.string().min(1),
};
export const questionSchema = z
  .discriminatedUnion('type', [
    z.object({
      ...common,
      type: z.literal('MCQ'),
      options: z.array(option).min(2).max(4),
      answer: z.enum(['A', 'B', 'C', 'D']),
    }),
    z.object({
      ...common,
      type: z.literal('MSQ'),
      options: z.array(option).length(4),
      answer: z
        .array(z.enum(['A', 'B', 'C', 'D']))
        .min(1)
        .max(4),
    }),
    z.object({
      ...common,
      type: z.literal('NAT'),
      answer: z.object({ min: z.number(), max: z.number() }),
    }),
  ])
  .superRefine((q, ctx) => {
    if (q.type === 'NAT') {
      if (q.answer.min > q.answer.max)
        ctx.addIssue({
          code: 'custom',
          message: 'NAT minimum exceeds maximum',
        });
    } else {
      if (new Set(q.options.map((o) => o.id)).size !== q.options.length)
        ctx.addIssue({ code: 'custom', message: 'Option IDs must be unique' });
      if (q.type === 'MSQ' && new Set(q.answer).size !== q.answer.length)
        ctx.addIssue({ code: 'custom', message: 'Duplicate correct options' });
    }
  });
export type QuestionData = z.infer<typeof questionSchema>;
export type Question = QuestionData & {
  id: string;
  explanation: string;
  promptHtml: string;
  hintHtml: string;
  takeawayHtml: string;
  optionsHtml: Record<string, { text: string; explanation: string }>;
};
export type Response = string | string[];
export type Outcome = 'correct' | 'incorrect' | 'unanswered' | 'revealed';
export type Attempt = {
  id: string;
  questionId: string;
  revision: number;
  response: Response;
  outcome: Outcome;
  hinted: boolean;
  mode: 'practice' | 'timed';
  createdAt: string;
  sessionId?: string;
};
export type Session = {
  id: string;
  questionIds: string[];
  revisions: Record<string, number>;
  title: string;
  mode: 'practice' | 'timed';
  startedAt: number;
  deadline: number | null;
  responses: Record<string, Response>;
  flags: string[];
  index: number;
  submittedAt?: number;
};
export type SetInfo = {
  id: string;
  title: string;
  date: string;
  label: string;
  description: string;
  note: string;
  questionIds: string[];
  minutes: number;
};
