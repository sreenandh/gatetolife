---
title: 'Total SSTF movement, then convert units'
revision: 1
subject: Operating Systems
topic: Disk scheduling
difficulty: Moderate
type: MCQ
date: '2026-12-01'
source: 'Supplied GATE CSE 2027 revision notes · 30 Nov 2026 · source question 09 · unofficial practice material'
sourceNumber: 32
prompt: 'A disk has cylinders 0 through 99. Pending requests are 12, 26, 24, 4, 42, 8, and 50. The head is at cylinder 24, and each cylinder movement takes 6 ms. What is the SSTF seek time?'
hint: 'At each move, recalculate the nearest remaining request from the current head. The request already at 24 needs zero movement.'
answer: D
takeaway: 'GATE trick: SSTF repeatedly chooses minimum |request − current head|. Total time in seconds = total movement × ms per cylinder / 1000.'
options:
  - id: A
    text: '0.984 s'
    explanation: 'This does not match the SSTF path or the 70-cylinder total movement.'
  - id: B
    text: '0.396 s'
    explanation: 'This is too small; the correct movement is 70 cylinders, not 66.'
  - id: C
    text: '0.738 s'
    explanation: 'This does not result from the nearest-request path.'
  - id: D
    text: '0.42 s'
    explanation: 'Correct. SSTF moves 70 cylinders in total, and 70 × 6 ms = 420 ms = 0.42 s.'
---

## Choose the nearest request every time

The request at 24 is already under the head, so it takes no movement. Continue with the closest remaining request:

24 → 26 → 12 → 8 → 4 → 42 → 50

| Movement | Distance |
| --- | --- |
| 24 → 26 | 2 |
| 26 → 12 | 14 |
| 12 → 8 | 4 |
| 8 → 4 | 4 |
| 4 → 42 | 38 |
| 42 → 50 | 8 |
| Total | 70 |

Seek time = 70 × 6 ms = 420 ms = **0.42 s**.

Therefore **D is correct**.

## GATE trick

SSTF means shortest seek time first: always compare distances from the **current** head, not the initial head. Convert milliseconds to seconds only after summing the movement.

