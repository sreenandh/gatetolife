---
title: 'Keep x and y inside the pumping window'
revision: 1
subject: Theory of Computation
topic: Pumping lemma
difficulty: Moderate
type: MCQ
date: '2026-12-01'
source: 'Supplied GATE CSE 2027 revision notes · 30 Nov 2026 · source question 05 · unofficial practice material'
sourceNumber: 28
prompt: 'For a valid regular-language pumping-lemma split w = xyz with |w| ≥ n, what is the maximum allowed value in the condition |xy| ≤ ?'
hint: 'The joined prefix x and pumped section y must both lie within the first pumping-length positions.'
answer: A
takeaway: 'GATE trick: |xy| ≤ n and |y| > 0. If |x| is known, then |y| can be at most n − |x|.'
options:
  - id: A
    text: 'n'
    explanation: 'Correct. The regular-language pumping lemma requires the combined prefix and pumped piece to stay within the first n symbols.'
  - id: B
    text: '|y|'
    explanation: 'This would state |xy| ≤ |y|, which is not generally true because x can be nonempty.'
  - id: C
    text: '|x|'
    explanation: 'This would state |xy| ≤ |x|, which cannot hold when y is required to be nonempty.'
  - id: D
    text: 'None of the mentioned'
    explanation: 'The required upper bound n is explicitly listed in option A.'
---

## Remember the three conditions together

For the regular-language pumping lemma, there exists a split w = xyz such that:

1. |xy| ≤ n
2. |y| > 0
3. xyⁱz remains in L for every i ≥ 0

The first condition says that x and y together must fit inside the first n symbols. Therefore the maximum value allowed for |xy| is **n**, making **A correct**.

## GATE trick

Do not separate the conditions: |xy| ≤ n, y is nonempty, and y can be pumped. For a fixed |x|, the largest possible |y| is n − |x|.

