---
title: 'Compare IPv4 addresses under a bit mask'
subject: Computer Networks
topic: IPv4 addressing
difficulty: Moderate
type: MCQ
date: '2026-12-04'
source: 'Supplied GATE CSE revision notes · 3–4 Dec 2026 · question 09 · bitwise interpretation specified'
sourceNumber: 52
prompt: 'Treat 255.255.31.0 as a raw bit mask. Which pair of IPv4 addresses gives identical results after bitwise AND with that mask?'
hint: 'The first two octets stay as they are. The third keeps its five low bits and the fourth becomes zero.'
answer: D
takeaway: 'AND with 31 keeps the low five bits, equivalent to taking the remainder modulo 32 for an octet.'
options:
  - id: A
    text: '172.57.88.62 and 172.56.87.23'
    explanation: 'The second octets, 57 and 56, stay different.'
  - id: B
    text: '10.35.28.2 and 10.35.29.4'
    explanation: 'The retained third-octet values are 28 and 29, which differ.'
  - id: C
    text: '191.203.31.87 and 191.234.31.88'
    explanation: 'The mask keeps the second octets, 203 and 234.'
  - id: D
    text: '128.8.129.43 and 128.8.161.55'
    explanation: 'Correct. Both results are 128.8.1.0 because 129 and 161 each leave remainder 1 modulo 32.'
---

In binary, 31 is 00011111, so it retains only the low five bits of the third octet. The first two octets are unchanged, and the last is cleared. In option D the first two octets agree, and $129=4\cdot32+1$ while $161=5\cdot32+1$. Both masked addresses are **128.8.1.0**.

This mask has noncontiguous 1 bits. The exercise is about bitwise AND, separate from the contiguous, high-order prefix used by [CIDR](https://www.rfc-editor.org/rfc/rfc4632.html).

## GATE trick

When a mask octet keeps exactly the lowest $k$ bits, compute the remainder modulo $2^k$. Read the mask bits first to see which positions survive.
