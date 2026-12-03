import { getCollection } from 'astro:content';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';
import { codeToHtml } from 'shiki';
import type { Question, SetInfo } from './schema';

const renderer = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkRehype)
  .use(rehypeSanitize, {
    ...defaultSchema,
    attributes: {
      ...defaultSchema.attributes,
      code: [['className', /^language-./, 'math-inline', 'math-display']],
    },
  })
  .use(rehypeKatex, { strict: 'error' })
  .use(rehypeStringify);
async function markdown(value: string) {
  const file = await renderer.process(value);
  if (file.messages.length)
    throw new Error(
      `Invalid mathematics: ${file.messages.map((m) => m.message).join('; ')}`,
    );
  const html = String(file);
  const matches = [
    ...html.matchAll(
      /<pre><code class="language-(\w+)">([\s\S]*?)<\/code><\/pre>/g,
    ),
  ];
  let output = html;
  for (const match of matches) {
    const code = match[2]
      .replace(/&#x26;/g, '&')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"');
    output = output.replace(
      match[0],
      await codeToHtml(code, {
        lang: match[1],
        themes: { light: 'github-light', dark: 'github-dark' },
      }),
    );
  }
  return output;
}
let cache: Promise<Question[]> | undefined;
export function getQuestions() {
  return (cache ??= (async () => {
    const entries = await getCollection('questions');
    const questions = await Promise.all(
      entries.map(async (entry) => {
        if (!entry.body?.trim())
          throw new Error(`Missing worked explanation: ${entry.id}`);
        const q = entry.data;
        const optionsHtml: Question['optionsHtml'] = {};
        if (q.type !== 'NAT')
          for (const o of q.options)
            optionsHtml[o.id] = {
              text: await markdown(o.text),
              explanation: await markdown(o.explanation),
            };
        return {
          ...q,
          id: entry.id,
          explanation: await markdown(entry.body),
          promptHtml: await markdown(q.prompt),
          hintHtml: await markdown(q.hint),
          takeawayHtml: await markdown(q.takeaway),
          optionsHtml,
        } as Question;
      }),
    );
    return questions.sort((a, b) => a.sourceNumber - b.sourceNumber);
  })());
}
export const sets: SetInfo[] = [
  {
    id: 'cs-model-01',
    title: 'A little of everything.',
    date: '2026-11-26',
    label: 'CS & IT / MODEL PRACTICE 01',
    description:
      'Ten questions. Nine subjects. A good place to find your footing.',
    note:
      'These questions come from the supplied English model paper, an unofficial practice set. No official marks are assigned.',
    minutes: 20,
    questionIds: [
      'unique-mst',
      'master-theorem',
      'deadlock-resources',
      'cache-tag',
      'language-classification',
      'candidate-keys',
      'network-delays',
      'boolean-minimization',
      'balls-and-boxes',
      'unsequenced-c',
    ],
  },
  {
    id: 'cse-revision-01',
    title: 'Fundamentals, revisited.',
    date: '2026-11-30',
    label: 'CS & IT / REVISION NOTES 01',
    description:
      'Ten supplied revision questions across COA, theory, algorithms, discrete mathematics, and aptitude.',
    note:
      'Adapted from supplied GATE CSE 2027 revision notes. These are unofficial practice questions, not an official GATE paper.',
    minutes: 20,
    questionIds: [
      'bus-initiator-target',
      'fsm-cfg-decidability',
      'partition-refinement',
      'dfs-edge-classification',
      'halting-union',
      'asynchronous-peripherals',
      'essential-disease-characteristic',
      'permutation-equal-minima',
      'set-difference-identity',
      'equivalence-intersection',
    ],
  },
  {
    id: 'general-aptitude-number-systems-01',
    title: 'Three quick number checks.',
    date: '2026-11-30',
    label: 'GENERAL APTITUDE / NUMBER SYSTEMS',
    description:
      'A short warm-up on algebraic expansion, summation, and number sets.',
    note:
      'Adapted from supplied general-aptitude formula notes. This is supplementary practice material, not an official GATE paper.',
    minutes: 6,
    questionIds: [
      'binomial-cube-expansion',
      'sum-first-hundred-naturals',
      'whole-number-set',
    ],
  },
  {
    id: 'cse-revision-02',
    title: 'Ten principles under pressure.',
    date: '2026-12-01',
    label: 'CS & IT / REVISION NOTES 02',
    description:
      'A focused ten-question revision set across operating systems, theory of computation, aptitude, and digital logic.',
    note:
      'Adapted from supplied GATE CSE 2027 revision notes dated 30 November 2026. These are unofficial practice questions, not an official GATE paper.',
    minutes: 20,
    questionIds: [
      'lru-page-faults',
      'disk-scheduling-order',
      'finite-language-pumping-length',
      'pumping-lemma-identification',
      'pumping-lemma-prefix-bound',
      'successive-percentages-original',
      'priority-inheritance',
      'weighted-percentage-ratio',
      'sstf-seek-time',
      'two-way-switch-xnor',
    ],
  },
  {
    id: 'cse-revision-03',
    title: 'Connections that count.',
    date: '2026-12-03',
    label: 'CS & IT / REVISION NOTES 03',
    description: 'Ten questions on graph algorithms, memory, grammar, and mathematics.',
    note: 'Adapted from the supplied 1 December 2026 revision notes. Some wording has been clarified and the SCC graph is written as an edge list. Unofficial practice material.',
    minutes: 20,
    questionIds: [
      'floyd-warshall-technique', 'palindrome-grammar', 'bfs-distance-order',
      'tangent-logarithm-limit', 'statistics-method-matching', 'virtual-memory-backing',
      'isa-expansion-bus', 'dfs-leaf-neighbour-cycle', 'flash-eeprom', 'scc-shared-cycles',
    ],
  },
  {
    id: 'cse-revision-04',
    title: 'What connects to what.',
    date: '2026-12-04',
    label: 'CS & IT / REVISION NOTES 04',
    description:
      'Ten questions on buses, scheduling, compilers, shortest paths, C, aptitude, and networks.',
    note:
      'Adapted from the supplied 3–4 December 2026 revision notes. The monitor question has been corrected and the subnet question is framed as a bitwise exercise. Unofficial practice material.',
    minutes: 20,
    questionIds: [
      'single-bus-tradeoff',
      'scheduling-method-matching',
      'cross-compiler-bootstrap',
      'monitor-display-interface',
      'shortest-path-edge-increase',
      'c-sizeof-literals',
      'alphabet-jump-outlier',
      'email-user-transfer-agents',
      'noncontiguous-subnet-mask',
      'on-demand-mail-relay',
    ],
  },
];
export function validateSets(questions: Question[]) {
  const ids = new Set(questions.map((q) => q.id));
  for (const set of sets) {
    if (new Set(set.questionIds).size !== set.questionIds.length)
      throw new Error(`Duplicate question in ${set.id}`);
    for (const id of set.questionIds)
      if (!ids.has(id)) throw new Error(`Unknown question ${id} in ${set.id}`);
  }
}
export const subjectCodes: Record<string, string> = {
  Algorithms: 'AL',
  'Operating Systems': 'OS',
  'Computer Organization': 'CO',
  'Theory of Computation': 'TO',
  Databases: 'DB',
  'Computer Networks': 'CN',
  'Digital Logic': 'DL',
  'Discrete Mathematics': 'DM',
  'C Programming': 'CP',
  'Compiler Design': 'CD',
  'General Aptitude': 'GA',
  'Engineering Mathematics': 'EM',
};
