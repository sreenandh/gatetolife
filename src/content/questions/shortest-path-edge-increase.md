---
title: 'Add one to every edge weight'
subject: Algorithms
topic: Shortest paths
difficulty: Moderate
type: MCQ
date: '2026-12-04'
source: 'Supplied GATE CSE revision notes · 3–4 Dec 2026 · question 05'
sourceNumber: 48
prompt: 'If every edge weight in a graph is increased by 1, must a shortest path from $s$ to $t$ remain shortest?'
hint: 'Two paths with different numbers of edges gain different total weights.'
answer: B
takeaway: 'Adding a constant per edge changes the weight of a path with $k$ edges by $k$ times that constant.'
options:
  - id: A
    text: 'Yes'
    explanation: 'Equal increases per edge do not imply equal increases per path.'
  - id: B
    text: 'No'
    explanation: 'Correct. A previously cheaper path can have enough extra edges that it becomes more expensive.'
---

Suppose there are two routes from $s$ to $t$. A route with three edges of weight 1 costs 3. The direct edge costs 4. After adding 1 to every edge, the three-edge route costs 6 and the direct edge costs 5. The shortest path changes.

## GATE trick

Write the new path cost as $W+kc$, where $W$ is the original cost, $k$ the edge count, and $c$ the amount added per edge. Positive scaling instead multiplies all path costs by the same factor and preserves their ordering.
