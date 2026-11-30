---
title: 'Count the DFS edge types'
revision: 1
subject: Algorithms
topic: Depth-first search
difficulty: Moderate
type: MCQ
date: '2026-11-30'
source: 'Supplied GATE CSE 2027 revision notes · source question 04 · unofficial practice material'
sourceNumber: 14
prompt: 'In the directed graph with edges a→b, b→e, e→c, c→b, d→a, and d→b, run DFS by always choosing the alphabetically earliest vertex when there is a choice. Let T, B, and C count tree, back, and cross edges. Which is correct?'
hint: 'Finish the DFS tree rooted at a before starting d. A link to an active ancestor is a back edge.'
answer: D
takeaway: 'A tree edge discovers a vertex, a back edge reaches an active ancestor, and a cross edge joins already-finished DFS work.'
options:
  - id: A
    text: 'B = 1, C = 1, T = 4'
    explanation: 'There are indeed one back edge, but only three tree edges and two cross edges.'
  - id: B
    text: 'B = 0, C = 3, T = 4'
    explanation: 'The edge c→b goes to active ancestor b, so it is a back edge. It is not a cross edge.'
  - id: C
    text: 'B = 2, C = 1, T = 3'
    explanation: 'Only c→b points to an active ancestor. After the first tree finishes, both outgoing edges from d are cross edges.'
  - id: D
    text: 'B = 1, C = 2, T = 3'
    explanation: 'Correct. The first DFS tree has three discovery edges; c→b is back; and d→a plus d→b are cross edges.'
---

## Follow the discovery order

DFS begins at a:

1. a→b, b→e, and e→c each discover a new vertex. These are **three tree edges**.
2. From c, the edge c→b points to b, which is still active on the recursion stack. This is **one back edge**.
3. That DFS tree finishes. The remaining unvisited vertex is d.
4. Its edges d→a and d→b point into the already-finished first tree. They are **two cross edges**.

So T = 3, B = 1, and C = 2. **D is correct**.

