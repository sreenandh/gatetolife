---
title: 'What disk scheduling actually chooses'
revision: 1
subject: Operating Systems
topic: Disk scheduling
difficulty: Foundation
type: MCQ
date: '2026-12-01'
source: 'Supplied GATE CSE 2027 revision notes · 30 Nov 2026 · source question 02 · unofficial practice material'
sourceNumber: 25
prompt: 'Disk scheduling involves deciding:'
hint: 'Scheduling is about choosing which waiting request is served first, second, and so on.'
answer: B
takeaway: 'GATE trick: disk scheduling chooses the service order; SSTF chooses the smallest distance from the current head position.'
options:
  - id: A
    text: 'Which disk should be accessed next'
    explanation: 'The issue is normally not choosing between physical disks. Disk scheduling orders pending access requests for a disk.'
  - id: B
    text: 'The order in which disk access requests must be serviced'
    explanation: 'Correct. The operating system chooses a request order to manage waiting time and head movement.'
  - id: C
    text: 'The physical location where files should be accessed in the disk'
    explanation: 'File placement and disk layout are different storage-management concerns.'
  - id: D
    text: 'None of the above'
    explanation: 'Option B states the definition of disk scheduling.'
---

## It is an ordering problem

A hard disk head may have several pending requests at different cylinder positions. Disk scheduling chooses **which request to service next**, then the next one after that.

Common policies differ only in how they choose the order:

- FCFS follows arrival order.
- SSTF chooses the closest pending request.
- SCAN moves in one direction, then reverses.
- C-SCAN services in one direction and returns to the other end.

Therefore **B is correct**.

## GATE trick

For SSTF, calculate distance as |request − current head|. Choose the smallest distance, not the smallest cylinder number.

