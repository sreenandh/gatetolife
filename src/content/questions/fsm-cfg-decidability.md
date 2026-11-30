---
title: 'Two questions that always terminate'
revision: 1
subject: Theory of Computation
topic: Decidable problems
difficulty: Foundation
type: MCQ
date: '2026-11-30'
source: 'Supplied GATE CSE 2027 revision notes · source question 02 · unofficial practice material'
sourceNumber: 12
prompt: 'P₁ asks whether a given finite-state machine accepts a given string. P₂ asks whether a given context-free grammar generates infinitely many strings. Which statement is true?'
hint: 'Ask whether there is an algorithm that always finishes, not whether the language itself is regular.'
answer: A
takeaway: 'Finite-automaton membership and CFG infiniteness are decidable. CFG equivalence and universality are classic undecidable contrasts.'
options:
  - id: A
    text: 'Both P₁ and P₂ are decidable.'
    explanation: 'Correct. A finite-state machine can be simulated on a finite input, and there is a grammar-analysis algorithm for checking whether a CFG has infinitely many generated strings.'
  - id: B
    text: 'Neither P₁ nor P₂ is decidable.'
    explanation: 'Both are decidable, so this is too pessimistic.'
  - id: C
    text: 'Only P₁ is decidable.'
    explanation: 'P₁ is decidable, but CFG infiniteness is decidable as well.'
  - id: D
    text: 'Only P₂ is decidable.'
    explanation: 'P₂ is decidable, but simulating a finite-state machine on one finite string also always terminates.'
---

## Solve the two parts separately

For **P₁**, start in the finite-state machine's initial state and consume the input one symbol at a time. The input is finite, so this simulation finishes. Then check whether the final state is accepting.

For **P₂**, we do not need to list infinitely many strings. A CFG can be analysed for a reachable, productive growth cycle. Such an algorithm determines whether the grammar can derive strings of unbounded length.

Both questions have an algorithm that returns YES or NO and always halts. So **A is correct**.

