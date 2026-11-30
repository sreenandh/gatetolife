---
title: 'Fix priority inversion by boosting the holder'
revision: 1
subject: Operating Systems
topic: Process synchronization
difficulty: Moderate
type: MCQ
date: '2026-12-01'
source: 'Supplied GATE CSE 2027 revision notes · 30 Nov 2026 · source question 07 · unofficial practice material'
sourceNumber: 30
prompt: 'Which strategy is used to overcome priority inversion?'
hint: 'Identify the low-priority process holding the resource that the high-priority process needs.'
answer: A
takeaway: 'GATE trick: priority inversion is handled by priority inheritance. Boost the resource holder, not the blocked high-priority waiter.'
options:
  - id: A
    text: 'Temporarily raise the priority of the lower-priority process'
    explanation: 'Correct. Priority inheritance temporarily boosts the process holding the needed resource so it can finish and release it.'
  - id: B
    text: 'Have a fixed priority-level scheme'
    explanation: 'Fixed priorities alone do not stop a medium-priority process from delaying the resource holder.'
  - id: C
    text: 'Implement kernel pre-emption'
    explanation: 'Kernel pre-emption is a separate scheduling capability and does not directly resolve the resource-holding problem.'
  - id: D
    text: 'Allow the lower-priority process to complete its job'
    explanation: 'Letting it finish may eventually help, but the standard strategy is to raise its priority temporarily so medium-priority work cannot keep delaying it.'
---

## See who is blocking whom

Suppose:

- P1 has high priority and waits for a lock.
- P3 has low priority and holds that lock.
- P2 has medium priority and keeps preempting P3.

P1 cannot run until P3 releases the lock, but P3 cannot get enough CPU time because P2 keeps running. The high-priority process is indirectly delayed by a medium-priority process: this is **priority inversion**.

With **priority inheritance**, P3 temporarily receives P1's priority, finishes its critical section, releases the lock, and then returns to its normal priority. Thus **A is correct**.

## GATE trick

Problem = priority inversion. Solution = priority inheritance. The priority boost goes to the **holder** of the resource, not the process waiting for it.

