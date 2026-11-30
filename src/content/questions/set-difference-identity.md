---
title: 'Two ways to remove B and C'
revision: 1
subject: Discrete Mathematics
topic: Sets
difficulty: Moderate
type: MCQ
date: '2026-11-30'
source: 'Supplied GATE CSE 2027 revision notes · source question 09 · unofficial practice material'
sourceNumber: 19
prompt: 'Let A, B, and C be nonempty sets. Let X = (A − B) − C and Y = (A − C) − (B − C). Which statement is true?'
hint: 'Describe which elements survive each expression rather than treating set difference like ordinary subtraction.'
answer: A
takeaway: 'Both expressions retain exactly the elements of A that are in neither B nor C: A − (B ∪ C).'
options:
  - id: A
    text: 'X = Y'
    explanation: 'Correct. Both sides keep elements in A after removing every element that belongs to B or C.'
  - id: B
    text: 'X ⊂ Y'
    explanation: 'Neither side has extra elements. They are equal for every choice of A, B, and C.'
  - id: C
    text: 'Y ⊂ X'
    explanation: 'Neither side has extra elements. They are equal for every choice of A, B, and C.'
  - id: D
    text: 'None of these'
    explanation: 'Equality in option A always holds, so this is false.'
---

## Track what survives

For X:

- First remove B from A.
- Then remove C.

So X contains elements that are in A but in neither B nor C. In symbols, X = A − (B ∪ C).

For Y, remove C from A first. Any element of B that is still present cannot be in C, so subtracting B − C removes exactly the remaining B elements. The survivors are again the elements of A outside B ∪ C.

Thus X = Y, and **A is correct**.

