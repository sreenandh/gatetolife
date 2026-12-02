---
title: 'Where nonresident pages may be backed'
revision: 1
subject: Operating Systems
topic: Virtual memory
difficulty: Foundation
type: MCQ
date: '2026-12-03'
source: 'Supplied GATE CSE revision notes · 1 Dec 2026 · question 06 · options clarified'
sourceNumber: 39
prompt: 'In a virtual-memory system, where may data for pages not currently resident in RAM be backed?'
hint: 'Think of the storage used for swap space or memory-mapped files.'
answer: A
takeaway: 'Virtual memory is a memory-management technique; nonresident pages may be backed by secondary storage.'
options:
  - id: A
    text: 'Secondary storage, such as an SSD'
    explanation: 'Correct. Swap space or files on secondary storage can back nonresident data.'
  - id: B
    text: 'Only processor registers'
    explanation: 'Registers hold active processor state, not general backing for nonresident pages.'
  - id: C
    text: 'Only physical RAM'
    explanation: 'A nonresident page is not currently in a RAM frame.'
  - id: D
    text: 'Only the arithmetic logic unit'
    explanation: 'The ALU performs operations; it is not backing storage.'
---

Virtual memory gives a process an address space whose valid pages need not all be in RAM at once. The MMU translates addresses. A valid page that is absent can cause a page fault, after which the OS may load its data from backing storage. Some pages are recreated or zero-filled instead, so backing storage is not needed for every absent page.

The source's choices included both disks and secondary storage, which overlap. This version clarifies the question and choices.

## GATE trick

MMU translates addresses; the OS handles page faults; secondary storage can back nonresident pages.
