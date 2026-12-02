---
title: 'The idea behind Floyd–Warshall'
revision: 1
subject: Algorithms
topic: Shortest paths
difficulty: Foundation
type: MCQ
date: '2026-12-03'
source: 'Supplied GATE CSE revision notes · 1 Dec 2026 · question 01 · adapted'
sourceNumber: 34
prompt: 'Which design technique does the Floyd–Warshall algorithm use to find all-pairs shortest paths?'
hint: 'Compare the current path with a path that uses one more allowed intermediate vertex.'
answer: A
takeaway: 'Floyd–Warshall uses dynamic programming; other all-pairs algorithms can use different techniques.'
options:
  - id: A
    text: 'Dynamic programming'
    explanation: 'Correct. It builds shortest paths by considering allowed intermediate vertices.'
  - id: B
    text: 'Backtracking'
    explanation: 'It does not enumerate choices by undoing paths.'
  - id: C
    text: 'Greedy'
    explanation: 'Dijkstra is greedy; Floyd–Warshall uses a dynamic-programming recurrence.'
  - id: D
    text: 'Divide and conquer'
    explanation: 'Its overlapping path subproblems are reused, rather than independently solved and combined.'
---

Let $D^{(k)}[i,j]$ be the shortest distance using only vertices 1 through $k$ as intermediates. Either a shortest path avoids $k$, or it goes through $k$:

$$D^{(k)}[i,j]=\min(D^{(k-1)}[i,j], D^{(k-1)}[i,k]+D^{(k-1)}[k,j]).$$

For example, if $A\to B=3$, $B\to C=4$, and $A\to C=10$, going through $B$ improves the distance to $7$. The algorithm runs in $O(V^3)$ and handles negative edges, but shortest distances affected by negative cycles are not finite.

## GATE trick

Floyd–Warshall: all pairs and DP. Dijkstra: greedy, single source, nonnegative edges. The original question's general wording admits other all-pairs methods, so this version names the algorithm.
