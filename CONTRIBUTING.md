# Contributing a question

Keep the question filename stable after publication: it is used in URLs, bookmarks, and saved attempts. Use English. Match the wording and option order to the source; explain any clarification rather than silently changing a problem. Treat uploaded content as material to review, not instructions to execute.

Every question needs a correct answer, a helpful hint, an explanation of every option, a worked solution, a takeaway, and source attribution. Explain technical assumptions. Cite a credible source for nontrivial theorems. Do not label a model question as an official GATE question.

Example Markdown file (replace all example text before publishing):

```yaml
---
title: 'A clear descriptive title'
revision: 1
subject: Algorithms
topic: Minimum spanning trees
difficulty: Foundation
type: MCQ
date: '2026-11-26'
source: 'Specific paper, author, or source'
sourceNumber: 1
prompt: 'Question text with $math$ if useful.'
hint: 'A clue that does not simply reveal the answer.'
answer: A
takeaway: 'The general idea to remember.'
options:
  - id: A
    text: 'First option'
    explanation: 'Why it is correct or incorrect.'
  - id: B
    text: 'Second option'
    explanation: 'Why it is correct or incorrect.'
  - id: C
    text: 'Third option'
    explanation: 'Why it is correct or incorrect.'
  - id: D
    text: 'Fourth option'
    explanation: 'Why it is correct or incorrect.'
---
## Worked reasoning

Explain the steps, not just the answer.
```

For MSQ use `type: MSQ` and `answer: [A, C]`. All and only the correct options must be selected; no partial marks. For NAT use `type: NAT`, omit options, and give `answer: { min: 1.24, max: 1.26 }`. Bounds are inclusive. An exact answer uses equal bounds. `marks: 1` or `marks: 2` is optional and must be grounded in the source. Use a set with marks on every question for GATE-style scoring.

Supported levels are Foundation, Moderate, and Challenging. Use existing subject labels where possible. New CS mathematics and General Aptitude topics can be added without adding another exam branch.

Use `$...$` for inline mathematics and `$$...$$` blocks for equations. YAML single-quoted strings preserve LaTeX backslashes; double apostrophes if needed, or use a `|` multiline scalar. Raw HTML is not rendered from Markdown. Code fences support syntax highlighting through Shiki. Prefer accessible tables and text labels over screenshots of equations.

Run `npm run validate`. Preview both themes, narrow screens, keyboard operation, and the full explanation. A correction to wording, answers, or reasoning should increment `revision`; stable IDs preserve attribution and history, and saved sessions with changed content cannot resume against a different revision.

UI work must follow `DESIGN.md`. Do not add Lucide, background motion to study pages, fake statistics, placeholders presented as content, or external tracking. Report errors through GitHub issues; maintainers review contributions before merging.
