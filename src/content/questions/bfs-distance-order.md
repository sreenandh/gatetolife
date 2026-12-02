---
title: 'What BFS visit order guarantees'
revision: 1
subject: Algorithms
topic: Graph traversal
difficulty: Foundation
type: MCQ
date: '2026-12-03'
source: 'Supplied GATE CSE revision notes · 1 Dec 2026 · question 03'
sourceNumber: 36
prompt: 'BFS starts at $r$ in an undirected, unweighted graph. If reachable vertex $u$ is visited before $v$, which statement must hold for shortest-path distances?'
hint: 'Vertices visited in the same BFS level have equal distances.'
answer: C
takeaway: 'BFS visits reachable vertices in nondecreasing distance, not necessarily strictly increasing distance.'
options:
  - id: A
    text: '$d(r,u)<d(r,v)$'
    explanation: 'Vertices on the same level may be visited in either order.'
  - id: B
    text: '$d(r,u)>d(r,v)$'
    explanation: 'BFS does not visit a greater-distance level before a smaller one.'
  - id: C
    text: '$d(r,u)\le d(r,v)$'
    explanation: 'Correct. BFS processes vertices in nondecreasing distance from the source.'
  - id: D
    text: 'None of the above'
    explanation: 'Option C always holds for reachable vertices.'
---

BFS uses a FIFO queue to explore the graph level by level. If both $u$ and $v$ are neighbours of $r$, they each have distance 1 even though one is visited first. So equality is possible, but a greater distance cannot come first.

## GATE trick

Think **queue and levels**. BFS finds shortest paths by edge count in an unweighted graph.
