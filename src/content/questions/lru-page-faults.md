---
title: 'Count LRU page faults from a warm start'
revision: 1
subject: Operating Systems
topic: Page replacement
difficulty: Moderate
type: MCQ
date: '2026-12-01'
source: 'Supplied GATE CSE 2027 revision notes · 30 Nov 2026 · source question 01 · unofficial practice material'
sourceNumber: 24
prompt: 'RAM has three page frames and initially contains pages 1 and 2, with page 1 brought in earlier than page 2. Using LRU, how many page faults occur for the reference sequence 1, 2, 4, 5, 2, 1, 2, 4?'
hint: 'A page not in RAM is a fault even if an empty frame exists. Keep the least recently used page on the left.'
answer: C
takeaway: 'GATE trick: a hit changes recency too. On a miss, use an empty frame first; only a full RAM needs an LRU eviction.'
options:
  - id: A
    text: '3'
    explanation: 'There are four missing-page requests: 4, 5, 1, and the final 4.'
  - id: B
    text: '5'
    explanation: 'The initial pages and the requests to 1 and 2 that find them in RAM are hits, so five faults is too many.'
  - id: C
    text: '4'
    explanation: 'Correct. Requests 4, 5, 1, and the final 4 cause faults; every other request is a hit.'
  - id: D
    text: 'None of the above'
    explanation: 'The count is exactly 4, which is listed in option C.'
---

## Keep the oldest use on the left

The initial pages do not count as faults during the given sequence. After every request, move the requested page to the newest position.

| Request | Frames from oldest to newest | Result | Faults |
| --- | --- | --- | --- |
| Initial | 1, 2, empty | - | 0 |
| 1 | 2, 1, empty | Hit | 0 |
| 2 | 1, 2, empty | Hit | 0 |
| 4 | 1, 2, 4 | Fault | 1 |
| 5 | 2, 4, 5 | Fault | 2 |
| 2 | 4, 5, 2 | Hit | 2 |
| 1 | 5, 2, 1 | Fault | 3 |
| 2 | 5, 1, 2 | Hit | 3 |
| 4 | 1, 2, 4 | Fault | 4 |

There are **4 page faults**, so **C is correct**.

## GATE trick

Present page = hit. Missing page = fault. On a full RAM, evict the page whose last use was longest ago. A hit also refreshes recency.

