---
title: 'Match four scheduling and processing methods'
subject: Operating Systems
topic: Scheduling
difficulty: Foundation
type: MCQ
date: '2026-12-04'
source: 'Supplied GATE CSE revision notes · 3–4 Dec 2026 · question 02'
sourceNumber: 45
prompt: 'Match the settings A. Disk scheduling, B. Batch processing in arrival order, C. Time sharing with time slices, and D. Restoring nested interrupt contexts with methods 1. Round Robin, 2. SCAN, 3. LIFO, and 4. FIFO.'
hint: 'SCAN moves like an elevator. Round Robin gives ready tasks a time slice.'
answer: C
takeaway: 'SCAN is an elevator algorithm, FIFO is arrival order, Round Robin uses time slices, and LIFO unwinds a stack.'
options:
  - id: A
    text: '3, 4, 2, 1'
    explanation: 'The disk-head method among these choices is SCAN (2), not LIFO (3).'
  - id: B
    text: '4, 3, 2, 1'
    explanation: 'Batch jobs processed in arrival order use FIFO (4), not LIFO (3).'
  - id: C
    text: '2, 4, 1, 3'
    explanation: 'Correct. The matches are SCAN, FIFO, Round Robin, and LIFO, in that order.'
  - id: D
    text: '2, 1, 4, 3'
    explanation: 'The middle two are swapped. Arrival order is FIFO, and rotating time slices use Round Robin.'
---

| Setting | Method | Why |
| --- | --- | --- |
| Disk scheduling | SCAN | The head serves requests while sweeping in one direction before reversing. |
| Batch processing in arrival order | FIFO | The earliest job in the queue goes first. |
| Time sharing with time slices | Round Robin | A ready process gets a quantum, then rejoins the queue if it still needs CPU time. |
| Restoring nested interrupt contexts | LIFO | If an interrupt interrupts a handler, the inner handler returns before the outer one resumes. |

The question describes specific textbook examples. Batch systems, disks, and interrupt controllers can use other policies.

## GATE trick

Match the most distinctive pair first: SCAN with the moving disk head, or Round Robin with time slices.
