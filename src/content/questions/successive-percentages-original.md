---
title: 'Recover the original after two percentage changes'
revision: 1
subject: General Aptitude
topic: Percentages
difficulty: Moderate
type: MCQ
date: '2026-12-01'
source: 'Supplied GATE CSE 2027 revision notes · 30 Nov 2026 · source question 06 · unofficial practice material'
sourceNumber: 29
prompt: 'A number is first decreased by 25%. The decreased number is then increased by 20%. The final result is 40 less than the original number. What was the original number?'
hint: 'Start with 100 to find the net percentage change before using the given difference of 40.'
answer: D
takeaway: 'GATE trick: successive percentages act on the current value. A 25% decrease followed by a 20% increase is a net 10% decrease.'
options:
  - id: A
    text: '100'
    explanation: 'A net 10% decrease of 100 is only 10, not the stated decrease of 40.'
  - id: B
    text: '200'
    explanation: 'A net 10% decrease of 200 is 20, not 40.'
  - id: C
    text: '300'
    explanation: 'A net 10% decrease of 300 is 30, not 40.'
  - id: D
    text: '400'
    explanation: 'Correct. The changes produce a net 10% decrease, and 10% of 400 is 40.'
---

## Find the net change first

Pretend the original number is 100:

1. Decrease by 25%: 100 becomes 75.
2. Increase that new value by 20%: 75 becomes 90.

So the final value is 90% of the original. The overall decrease is 10%.

If 10% of the actual original is 40:

Original = 40 × 100 / 10 = 400.

Therefore **D is correct**.

## GATE trick

Apply the second percentage to the changed value, never to the original. For changes a% and b%, use a + b + ab/100 with decreases treated as negative.

