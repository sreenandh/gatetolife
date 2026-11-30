---
title: 'A label does not make halting decidable'
revision: 1
subject: Theory of Computation
topic: Recursively enumerable languages
difficulty: Challenging
type: MCQ
date: '2026-11-30'
source: 'Supplied GATE CSE 2027 revision notes · source question 05 · unofficial practice material'
sourceNumber: 15
prompt: 'Let L₀ = {⟨M,w,0⟩ | M halts on w} and L₁ = {⟨M,w,1⟩ | M does not halt on w}. Let L = L₀ ∪ L₁ and let Lᶜ be its complement. Which statement is true?'
hint: 'Restrict a hypothetical recognizer to triples whose final bit is 1 or 0. What hard problem would that recognize?'
answer: D
takeaway: 'Changing a label does not make non-halting recognizable. Neither L nor its complement is RE here.'
options:
  - id: A
    text: 'L is RE, but Lᶜ is not.'
    explanation: 'If L were RE, then recognizing only members ending in bit 1 would recognize the non-halting problem, which is impossible.'
  - id: B
    text: 'Lᶜ is RE, but L is not.'
    explanation: 'If Lᶜ were RE, then recognizing only its members ending in bit 0 would recognize non-halting, which is also impossible.'
  - id: C
    text: 'Both L and Lᶜ are recursive.'
    explanation: 'A recursive language must be decidable. Both languages still encode the non-halting problem, so neither can be recursive.'
  - id: D
    text: 'Neither L nor Lᶜ is RE.'
    explanation: 'Correct. Either recognizer would let us recognize non-halting after fixing the final label bit.'
---

## Look at one label at a time

For a machine-input pair:

- If M halts on w, the triple with final bit 0 belongs to L.
- If M does not halt on w, the triple with final bit 1 belongs to L.

Suppose L were RE. Feed its recognizer only triples of the form ⟨M,w,1⟩. It would accept exactly when M does **not** halt on w, giving a recognizer for non-halting. That is impossible.

The same argument works for Lᶜ by fixing the final bit to 0. Therefore neither language is RE, so **D is correct**.

