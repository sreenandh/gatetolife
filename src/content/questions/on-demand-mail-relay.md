---
title: 'On-demand mail relay'
subject: Computer Networks
topic: Email protocols
difficulty: Moderate
type: MCQ
date: '2026-12-04'
source: 'Supplied GATE CSE revision notes · 3–4 Dec 2026 · question 10'
sourceNumber: 53
prompt: 'How is On-Demand Mail Relay (ODMR) classified?'
hint: 'Think of a mail server that reconnects and asks a provider to relay messages queued for it.'
answer: B
takeaway: 'ODMR uses extended SMTP to deliver queued mail to a server when it connects and requests delivery.'
options:
  - id: A
    text: 'A general protocol for securing SMTP'
    explanation: 'ODMR uses authentication, but its purpose is on-demand mail delivery.'
  - id: B
    text: 'An SMTP extension for on-demand mail relay'
    explanation: 'Correct. ODMR defines an authenticated way to request SMTP delivery of queued mail.'
  - id: C
    text: 'A protocol for transferring web pages'
    explanation: 'Web pages are served over HTTP or HTTPS. ODMR handles email.'
  - id: D
    text: 'None of the above'
    explanation: 'Option B describes ODMR.'
---

A mail server that is intermittently online can connect to a provider that has queued its incoming mail. After authenticating, it can request delivery with ATRN (Authenticated TURN). The SMTP roles then reverse so the provider can send the queued messages over the connection. [RFC 2645](https://www.rfc-editor.org/rfc/rfc2645.html) defines ODMR.

## GATE trick

Distinguish server-to-server relay from mailbox access. ODMR requests queued mail for a mail server, while POP3 and IMAP serve mailbox clients.
