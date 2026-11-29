---
title: 'Travel time versus time on the wire'
subject: Computer Networks
topic: Transmission and propagation
difficulty: Foundation
type: MCQ
date: '2026-11-26'
source: 'Supplied English model paper · unofficial practice set'
sourceNumber: 7
prompt: 'Data packets of size 1000 bytes are sent over a 2-kilometre link at 1 Gbps. If the signal propagation speed is $2\times10^8$ m/s, what is the ratio of propagation delay to transmission delay, $T_p/T_t$?'
hint: 'Propagation depends on distance; transmission depends on packet length. Convert bytes to bits before dividing by bandwidth.'
answer: C
takeaway: 'Use $T_p=d/v$ and $T_t=L/R$. Keep distance in metres, length in bits, and rate in bits per second.'
options:
  - id: A
    text: '0.80'
    explanation: 'This is the inverse ratio, $T_t/T_p=8/10$. The question asks for propagation divided by transmission.'
  - id: B
    text: '1.00'
    explanation: 'The two delays are not equal: propagation takes 10 μs while transmission takes 8 μs.'
  - id: C
    text: '1.25'
    explanation: 'Correct. $T_p/T_t=10/8=1.25$.'
  - id: D
    text: '2.50'
    explanation: 'This would arise from using a round-trip propagation time of 20 μs. The problem asks for the one-way link propagation delay.'
---

## Separate the two physical processes

**Transmission delay** is the time to push every bit of a packet onto the link. **Propagation delay** is the time for a signal to travel from one end of the link to the other.

## Calculate propagation delay

$$T_p=\frac{\text{distance}}{\text{propagation speed}}=\frac{2\times10^3}{2\times10^8}=10^{-5}\text{ s}=10\ \mu\text{s}.$$

## Calculate transmission delay

The packet contains $1000\times8=8000$ bits. Network bandwidth uses decimal units here: $1\text{ Gbps}=10^9$ bits/s.

$$T_t=\frac{8000}{10^9}=8\times10^{-6}\text{ s}=8\ \mu\text{s}.$$

## Divide in the requested order

$$\frac{T_p}{T_t}=\frac{10}{8}=\boxed{1.25}.$$

The ratio has no units. Queueing delay, processing delay, acknowledgements, and round trips are not part of this calculation. Option **C** is correct.
