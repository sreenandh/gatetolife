---
title: 'Choose a pumping length for a finite language'
revision: 1
subject: Theory of Computation
topic: Pumping lemma
difficulty: Foundation
type: MCQ
date: '2026-12-01'
source: 'Supplied GATE CSE 2027 revision notes · 30 Nov 2026 · source question 03 · unofficial practice material'
sourceNumber: 26
prompt: 'A finite language L has maximum string length p. In terms of p, which pumping length n makes the pumping-lemma condition hold trivially?'
hint: 'Choose n so that no string in L is long enough for the lemma to inspect.'
answer: B
takeaway: 'GATE trick: for a finite language, take the pumping length one more than its longest string. The condition then has no qualifying string to check.'
options:
  - id: A
    text: 'p × 1'
    explanation: 'This is just p, so a longest string of length p would still have to satisfy the pumping condition.'
  - id: B
    text: 'p + 1'
    explanation: 'Correct. No string in the finite language has length at least p + 1, so the condition is vacuously true.'
  - id: C
    text: 'p − 1'
    explanation: 'This is smaller than the longest string length, so it leaves even more strings to check.'
  - id: D
    text: 'None of the mentioned'
    explanation: 'p + 1 is listed and is the smallest simple choice that works.'
---

## Make the condition empty

The pumping lemma speaks about strings in L whose length is at least n.

If the longest string in a finite language has length p, choose:

n = p + 1.

Then no string in L has length at least n. There is nothing to test, so the condition is automatically satisfied. Any larger integer also works, but **p + 1** is the smallest choice here.

Thus **B is correct**.

## GATE trick

Finite languages are regular. For a finite language, pumping length = longest string length + 1. Passing the pumping-lemma condition alone does not prove that an arbitrary language is regular.

