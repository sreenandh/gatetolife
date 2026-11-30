---
title: 'Use the original ratio as the weight'
revision: 1
subject: General Aptitude
topic: Ratios and percentages
difficulty: Moderate
type: MCQ
date: '2026-12-01'
source: 'Supplied GATE CSE 2027 revision notes · 30 Nov 2026 · source question 08 · unofficial practice material'
sourceNumber: 31
prompt: 'The weights of friends A and B are in the ratio 1:2. A gains 20%, and their combined weight gains 30% to become 60 kg. By what percentage does B gain weight?'
hint: 'Use convenient original values in the ratio, such as 100 and 200. The 60 kg final total is not needed to find the percentage.'
answer: B
takeaway: 'GATE trick: a combined percentage is a weighted average using original values. Never take the ordinary average of the individual percentages.'
options:
  - id: A
    text: '30%'
    explanation: '30% is the combined increase, not B’s individual increase.'
  - id: B
    text: '35%'
    explanation: 'Correct. Starting from 100 and 200, the combined final total is 390; after A becomes 120, B must be 270, a 35% gain.'
  - id: C
    text: '40%'
    explanation: 'A 40% increase for B would make the combined increase exceed 30% for the original 1:2 weighting.'
  - id: D
    text: '45%'
    explanation: 'This is even larger than required and does not produce the stated combined 30% increase.'
---

## Scale the ratio to easy numbers

Use 100 and 200 for the original 1:2 ratio.

| Quantity | Before | After |
| --- | --- | --- |
| A | 100 | 120 after a 20% gain |
| B | 200 | ? |
| Combined | 300 | 390 after a 30% gain |

B must be 390 − 120 = 270 after the increase. Its gain is 270 − 200 = 70.

B percentage increase = 70 / 200 × 100 = 35%.

So **B is correct**. The final total of 60 kg merely scales every number by the same factor.

## GATE trick

For original ratio a:b, combined change T, and A change P:

B change = [(a + b)T − aP] / b.

Use original ratio parts as weights, not an unweighted average.

