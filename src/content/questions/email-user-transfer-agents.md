---
title: 'Count the agents in a direct email transfer'
subject: Computer Networks
topic: Email architecture
difficulty: Foundation
type: MCQ
date: '2026-12-04'
source: 'Supplied GATE CSE revision notes · 3–4 Dec 2026 · question 08 · model specified'
sourceNumber: 51
prompt: 'In a simplified email model with a sender and receiver on different systems, one direct SMTP transfer connects the systems. How many user agents (UAs) and message transfer agent (MTA) pairs does this model use?'
hint: 'Each user has an email interface. Count the sending and receiving roles for the single transfer.'
answer: C
takeaway: 'A UA lets a person work with mail. Each direct SMTP transfer has a sending role and a receiving role.'
options:
  - id: A
    text: 'One MTA'
    explanation: 'This omits both user-facing agents and counts only one end of the transfer.'
  - id: B
    text: 'Two UAs'
    explanation: 'There is a UA at each end, but they do not account for the SMTP transfer.'
  - id: C
    text: 'Two UAs and one pair of MTAs'
    explanation: 'Correct. There is one user agent per person and one pair for the direct SMTP transfer.'
  - id: D
    text: 'Two UAs and two pairs of MTAs'
    explanation: 'A second pair would describe another transfer, such as a relay hop, which this model does not include.'
---

The sender uses a UA to compose the message, and the receiver uses a UA to read it. In the model given, one sending MTA role and one receiving MTA role transfer the message over SMTP. Real mail systems may add submission servers, relay hops, and mailbox access services.

## GATE trick

Count people for the user interfaces and transfers for the sending/receiving pairs. SMTP handles transfer. POP3 and IMAP give a client access to mailbox messages.
