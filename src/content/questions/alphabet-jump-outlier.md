---
title: 'Find the group with different letter jumps'
subject: General Aptitude
topic: Letter patterns
difficulty: Foundation
type: MCQ
date: '2026-12-04'
source: 'Supplied GATE CSE revision notes · 3–4 Dec 2026 · question 07'
sourceNumber: 50
prompt: 'Three of these letter groups follow the same sequence of forward jumps, wrapping from Z back to A. Which group differs?'
hint: 'Number the letters from 1 to 26 and compare the gaps between consecutive letters.'
answer: D
takeaway: 'Add 26 to a negative position difference to find the forward jump across Z.'
options:
  - id: A
    text: 'W, E, K, O'
    explanation: 'The forward gaps are 8, 6, and 4.'
  - id: B
    text: 'I, Q, W, A'
    explanation: 'The forward gaps are 8, 6, and 4, with the last jump wrapping past Z.'
  - id: C
    text: 'F, N, T, X'
    explanation: 'The forward gaps are 8, 6, and 4 without wrapping.'
  - id: D
    text: 'N, V, B, D'
    explanation: 'Correct. The final jump is 2, so its gaps are 8, 6, and 2.'
---

The first three groups all move forward by 8, then 6, then 4 letters. For N, V, B, D, the first two jumps agree. The jump from B to D is only 2. The expected last letter after B would be F.

## GATE trick

Compute each gap in alphabet positions. For example, W to E gives $5-23=-18$; adding 26 gives a forward jump of 8.
