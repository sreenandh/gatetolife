---
title: 'Four balls, three boxes, no empty space'
subject: Discrete Mathematics
topic: Counting and inclusion–exclusion
difficulty: Moderate
type: MCQ
date: '2026-11-26'
source: 'Supplied English model paper · unofficial practice set'
sourceNumber: 9
prompt: 'In how many ways can four distinct balls be placed into three distinct boxes such that no box is left empty?'
hint: 'Every valid arrangement has occupancy 2–1–1. Choose the box with two balls, the pair of balls, and the placement of the remaining two.'
answer: B
takeaway: 'For distinct objects and distinct boxes, count onto assignments. Inclusion–exclusion removes arrangements with empty boxes.'
options:
  - id: A
    text: '24'
    explanation: 'Simply using $4!$ treats the problem like a permutation. It does not correctly represent assigning balls to labelled boxes with possible shared occupancy.'
  - id: B
    text: '36'
    explanation: 'Correct. $3\binom42\cdot2!=36$, or use inclusion–exclusion: $3^4-3\cdot2^4+3=36$.'
  - id: C
    text: '64'
    explanation: '$4^3=64$ reverses the roles of balls and boxes. Each of four balls chooses one of three boxes, not vice versa.'
  - id: D
    text: '81'
    explanation: '$3^4=81$ counts every assignment, including those with one or two empty boxes.'
---

## Method 1: use the only possible occupancy

Four balls in three nonempty boxes must have counts **2, 1, 1**.

1. Choose which of the three boxes gets two balls: **3 choices**.
2. Choose those two balls from four distinct balls: $\binom42=6$ choices.
3. Place the two remaining balls into the two remaining boxes: $2!=2$ choices.

$$3\times6\times2=\boxed{36}.$$

No arrangement is counted twice because it has exactly one box containing two balls.

## Method 2: inclusion–exclusion

Without restrictions, each ball chooses one of three boxes: $3^4=81$ assignments.

- Choose one box to be empty and place all balls in the other two: subtract $\binom31 2^4=48$.
- Assignments with two empty boxes were subtracted twice. Add them back once: $\binom32 1^4=3$.

$$81-48+3=\boxed{36}.$$

Equivalently, the count is $3!S(4,3)$, using Stirling numbers of the second kind. Be careful: if the balls or boxes were indistinguishable, this would be a different counting problem.
