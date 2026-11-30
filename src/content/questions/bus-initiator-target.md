---
title: 'Who responds to an initiator?'
revision: 1
subject: Computer Organization
topic: Bus transactions
difficulty: Foundation
type: MCQ
date: '2026-11-30'
source: 'Supplied GATE CSE 2027 revision notes · source question 01 · unofficial practice material'
sourceNumber: 11
prompt: 'In a bus transaction, which device interacts with the initiator after the initiator starts the transaction?'
hint: 'Picture a CPU requesting data from RAM: the CPU begins the request, and RAM answers it.'
answer: A
takeaway: 'The initiator starts a transaction; the target responds to it. Older texts often call them master and slave, respectively.'
options:
  - id: A
    text: 'Slave'
    explanation: 'Correct in the terminology used by the source. The slave, more commonly called the target, receives and responds to the initiator request.'
  - id: B
    text: 'Master'
    explanation: 'The master is the initiator. It starts the transaction, so it is not the device responding to its own request.'
  - id: C
    text: 'Responder'
    explanation: 'Responder is a reasonable plain-English description of the target role, but the source asks for the conventional master/slave bus term, so A is the expected answer.'
  - id: D
    text: 'Friend'
    explanation: 'This is not a bus-architecture role.'
---

## Start with the direction of the request

An **initiator** starts communication. A **target** receives that request and supplies the requested response or data.

For example, when a CPU reads from RAM:

1. The CPU is the initiator (or master).
2. RAM is the target (traditionally called the slave).
3. RAM returns the requested data.

Therefore, in the vocabulary used in the source, **A is correct**.

