---
title: 'Two groups, one simpler expression'
subject: Digital Logic
topic: Karnaugh maps
difficulty: Foundation
type: MCQ
date: '2026-11-26'
source: 'Supplied English model paper · unofficial practice set'
sourceNumber: 8
prompt: 'What is the minimized sum-of-products (SOP) form of $f(A,B,C)=\sum m(1,2,3,5,7)$?'
hint: 'All four minterms with C = 1 are present. Which extra cell remains?'
answer: A
takeaway: 'Group the four cells where C = 1, then cover minterm 2 with minterm 3. Overlapping K-map groups are allowed.'
options:
  - id: A
    text: '$C+A\prime B$'
    explanation: 'Correct. C covers 1, 3, 5, 7; $A\prime B$ covers 2 and 3. Their union is exactly the specified minterm set.'
  - id: B
    text: '$C+AB\prime$'
    explanation: 'At minterm 4 (100), this expression is 1, but the required function is 0. It also misses minterm 2 (010).'
  - id: C
    text: '$B+A\prime C$'
    explanation: 'At minterm 6 (110), B makes the expression 1, but minterm 6 is not in the function. It also misses minterm 5 (101).'
  - id: D
    text: '$A\prime B+BC$'
    explanation: 'At minterm 1 (001), both terms are 0 even though the required output is 1. Minterm 5 is missed as well.'
---

## Place the minterms in Gray-code order

Use A as the row variable and BC as the column pair. Adjacent columns differ by exactly one bit:

| A / BC |   00   |     01     |     11     |     10     |
| :----: | :----: | :--------: | :--------: | :--------: |
| **0**  | 0 (m0) | **1 (m1)** | **1 (m3)** | **1 (m2)** |
| **1**  | 0 (m4) | **1 (m5)** | **1 (m7)** |   0 (m6)   |

## Make the largest valid groups

**Group of four: m1, m3, m5, m7.** A and B vary, while C remains 1. This group contributes **C**.

**Group of two: m2, m3.** A stays 0 and B stays 1, while C varies. This group contributes **$A\prime B$**.

Minterm 3 is in both groups. That overlap is valid and helps minimize the result.

$$\boxed{f=C+A\prime B}$$

## Check both coverage and minimality

The expression covers exactly 1, 2, 3, 5, and 7. Minterm 2 can pair only with minterm 3 among its adjacent 1-cells, so $A\prime B$ is essential. The remaining C = 1 cells can be covered by the single literal C. Option **A** is correct.
