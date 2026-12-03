---
title: 'The trade-off of a single bus'
subject: Computer Organization
topic: Bus architecture
difficulty: Foundation
type: MCQ
date: '2026-12-04'
source: 'Supplied GATE CSE revision notes · 3–4 Dec 2026 · question 01'
sourceNumber: 44
prompt: 'What is the main advantage of a single bus shared by the CPU, memory, and I/O devices?'
hint: 'Think about how many separate connections are needed when devices share a pathway.'
answer: C
takeaway: 'A shared bus simplifies connectivity, but its devices compete for bandwidth.'
options:
  - id: A
    text: 'Fast data transfers'
    explanation: 'When devices request the bus at the same time, some must wait. Higher transfer speed is not the main advantage.'
  - id: B
    text: 'Cost-effective connectivity and speed'
    explanation: 'Sharing can reduce connection cost, but it does not guarantee higher transfer speed.'
  - id: C
    text: 'Cost-effective connectivity and ease of attaching peripherals'
    explanation: 'Correct. Compatible devices attach to the shared pathway through suitable interfaces.'
  - id: D
    text: 'None of the above'
    explanation: 'Option C describes the main benefit.'
---

A bus carries data, addresses, and control signals. Sharing one bus avoids providing a separate link for each pair of devices. It also gives compatible peripherals a common way to connect. When more than one device requests access, bus arbitration decides who goes first. The shared bandwidth can become a bottleneck.

## GATE trick

Associate a single bus with simpler wiring and shared bandwidth.
