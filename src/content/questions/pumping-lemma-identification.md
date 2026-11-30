---
title: 'Recognize the pumping lemma'
revision: 1
subject: Theory of Computation
topic: Pumping lemma
difficulty: Foundation
type: MCQ
date: '2026-12-01'
source: 'Supplied GATE CSE 2027 revision notes · 30 Nov 2026 · source question 04 · unofficial practice material'
sourceNumber: 27
prompt: 'All sufficiently long strings in a regular language can have a middle section repeated any number of times while remaining in the language. Which theorem does this describe?'
hint: 'Look for the theorem whose central idea is repeating a selected part of a long string.'
answer: B
takeaway: 'GATE trick: regular-language pumping has the form w = xyz and xyⁱz ∈ L for every i ≥ 0, with y not empty.'
options:
  - id: A
    text: 'Turing Machine'
    explanation: 'A Turing machine is a computational model, not the theorem about repeating a substring of a regular-language string.'
  - id: B
    text: 'Pumping Lemma'
    explanation: 'Correct. The pumping lemma says a sufficiently long string in a regular language has a suitable nonempty part that can be repeated.'
  - id: C
    text: 'Arden theorem'
    explanation: 'Arden theorem solves certain regular-expression equations; it is not the repeat-a-middle-section result.'
  - id: D
    text: 'None of the mentioned'
    explanation: 'The description is precisely the pumping lemma.'
---

## The word pumping means repetition

For a regular language, a sufficiently long string can be written as:

w = xyz

where y is nonempty and:

xyⁱz ∈ L for every integer i ≥ 0.

Changing i repeats y zero, one, two, or more times while keeping the result in the language. That is exactly the **pumping lemma**, so **B is correct**.

## GATE trick

Think: long regular string → split xyz → repeat y. The lemma is commonly used by contradiction to show that a language is **not** regular.

