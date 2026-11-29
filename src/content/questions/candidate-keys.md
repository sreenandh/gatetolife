---
title: 'Find every key, not just the obvious ones'
subject: Databases
topic: Functional dependencies
difficulty: Moderate
type: MCQ
date: '2026-11-26'
source: 'Supplied English model paper · unofficial practice set'
sourceNumber: 6
prompt: 'In a relation $R(A,B,C,D,E)$, the functional dependencies are $A\to BC$, $CD\to E$, $B\to D$, and $E\to A$. How many candidate keys does this relation have?'
hint: 'Start with the closures of A and E. Then consider keys that contain neither A nor E.'
answer: C
takeaway: 'A candidate key is a minimal superkey. Show both full closure and minimality, then check whether other combinations can exist.'
options:
  - id: A
    text: '2'
    explanation: 'This counts only the singleton keys A and E, missing the composite keys BC and CD.'
  - id: B
    text: '3'
    explanation: 'There are two singleton keys and two composite keys. In particular, BC gets D via B, and CD then gets E.'
  - id: C
    text: '4'
    explanation: 'Correct. The candidate keys are $\{A\}$, $\{E\}$, $\{B,C\}$, and $\{C,D\}$.'
  - id: D
    text: '5'
    explanation: 'Larger sets such as BCD are superkeys, but are not minimal because they contain BC or CD. They must not be counted as candidate keys.'
---

## Compute the closures

The closure $X^+$ contains everything functionally determined by $X$.

| Starting attributes | How the closure grows                    | Full closure? |
| ------------------- | ---------------------------------------- | ------------- |
| A                   | $A\to BC$, then $B\to D$, then $CD\to E$ | ABCDE         |
| E                   | $E\to A$, then follow the A chain        | ABCDE         |
| BC                  | $B\to D$, then $CD\to E$, then $E\to A$  | ABCDE         |
| CD                  | $CD\to E$, then $E\to A$, then $A\to BC$ | ABCDE         |

## Check minimality

A and E are singleton keys. For the composite keys:

$$B^+=\{B,D\},\qquad C^+=\{C\},\qquad D^+=\{D\}.$$

Neither component alone determines the whole relation. Thus BC and CD are minimal superkeys too.

## Prove that nothing was missed

A candidate key containing A or E cannot contain anything else: A and E alone already suffice.

A key containing neither must be a subset of $\{B,C,D\}$. Such a key **must include C**. Without C, B and D cannot trigger $CD\to E$ or obtain A. Alongside C, it must have B or D to reach E. The minimal possibilities are exactly BC and CD.

Therefore there are **four candidate keys**, so **C is correct**.
