import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { questionSchema } from './schema';
describe('publishing safeguards', () => {
  it('contains all ten independently authored seed explanations', () => {
    const files = [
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
    ];
    expect(
      readdirSync('src/content/questions').filter((f) => f.endsWith('.md'))
        .length,
    ).toBeGreaterThanOrEqual(10);
    for (const file of files) {
      const text = readFileSync(`src/content/questions/${file}.md`, 'utf8');
      expect(text.slice(text.indexOf('\n---\n', 4) + 5)).toMatch(/## /);
      expect((text.match(/    explanation:/g) ?? []).length).toBe(4);
    }
  });
  it('does not include the prohibited icon dependency', () => {
    const p = JSON.parse(readFileSync('package.json', 'utf8'));
    expect(
      Object.keys({ ...p.dependencies, ...p.devDependencies }).some((name) =>
        /lucide/i.test(name),
      ),
    ).toBe(false);
  });
  it('rejects invalid numeric ranges', () => {
    expect(
      questionSchema.safeParse({
        title: 'Test',
        subject: 'Test',
        topic: 'Test',
        difficulty: 'Foundation',
        date: '2026-11-26',
        source: 'Test',
        sourceNumber: 1,
        prompt: 'Test',
        hint: 'Test',
        takeaway: 'Test',
        type: 'NAT',
        answer: { min: 2, max: 1 },
      }).success,
    ).toBe(false);
  });
});
