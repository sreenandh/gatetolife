---
title: 'One more resource breaks the deadlock'
subject: Operating Systems
topic: Deadlock
difficulty: Moderate
type: MCQ
date: '2026-11-26'
source: 'Supplied English model paper · unofficial practice set'
sourceNumber: 3
prompt: 'In a system, three processes $P_1$, $P_2$, and $P_3$ require at most 4, 5, and 6 units, respectively, of the same resource type. What is the minimum number of resource units the system must have to avoid deadlock?'
hint: 'How many units could be held if every process were exactly one unit short of its maximum?'
answer: B
takeaway: 'For reusable instances of one resource type, the worst-case guarantee is $R_{\min}=1+\sum_i(M_i-1)$ under the maximum-demand model.'
options:
  - id: A
    text: '12'
    explanation: 'The processes could hold 3, 4, and 5 units, respectively. All 12 units are allocated, and each process can still need one more; deadlock is possible.'
  - id: B
    text: '13'
    explanation: 'Correct. Once 12 units are held in the worst-case pattern, a thirteenth unit lets at least one process reach its maximum and finish.'
  - id: C
    text: '14'
    explanation: 'Fourteen units are sufficient, but the question asks for the minimum. Thirteen already guarantee progress under the stated model.'
  - id: D
    text: '15'
    explanation: 'This is the sum of all maximum demands. It is sufficient but unnecessary because a completed process releases its resources for other processes.'
---

## Build the worst-case allocation

To block every process, each must hold resources while still being able to request more. The largest such allocation leaves each process one unit short:

| Process   | Maximum demand | Can hold while still waiting |
| --------- | -------------: | ---------------------------: |
| $P_1$     |              4 |                            3 |
| $P_2$     |              5 |                            4 |
| $P_3$     |              6 |                            5 |
| **Total** |         **15** |                       **12** |

With only 12 units, all can be held and no free unit remains. Thus 12 cannot guarantee freedom from deadlock.

## Add one unit

$$R_{\min}=(4-1)+(5-1)+(6-1)+1=\boxed{13}.$$

With 13 units, either a process can already complete or some resource remains available while all processes are below their maximum demands. Continued allocation lets at least one process finish and release its resources. The remaining processes can then progress.

## What the formula assumes

The units are **identical, reusable instances of one resource type**. A process never needs more than its declared maximum and eventually finishes and releases its units once its needs are met. This is a worst-case guarantee against resource deadlock, not a claim that a system with 12 units must always deadlock. A careful scheduler can avoid unsafe allocations with fewer units; starvation is a separate scheduling issue.
