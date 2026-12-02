---
title: 'Find strongly connected components'
revision: 1
subject: Algorithms
topic: Strongly connected components
difficulty: Moderate
type: MCQ
date: '2026-12-03'
source: 'Supplied GATE CSE revision notes · 1 Dec 2026 · question 10 · graph expressed as an edge list'
sourceNumber: 43
prompt: 'A directed graph has edges $P\to Q$, $P\to R$, $Q\to R$, $Q\to V$, $Q\to T$, $V\to T$, $R\to T$, $R\to S$, $T\to S$, $T\to U$, $S\to P$, and $S\to U$. Which is its strongly connected component decomposition?'
hint: 'Find the two cycles sharing vertices, then check whether $U$ can return.'
answer: B
takeaway: 'An SCC is maximal: its vertices must all be mutually reachable.'
options:
  - id: A
    text: '$\{P,Q,R,S\},\{T\},\{U\},\{V\}$'
    explanation: '$T$ and $V$ lie on the same directed cycle as $P$, $Q$, and $S$.'
  - id: B
    text: '$\{P,Q,R,S,T,V\},\{U\}$'
    explanation: 'Correct. The two cycles share vertices, while $U$ has no outgoing edge.'
  - id: C
    text: '$\{P,Q,S,T,V\},\{R\},\{U\}$'
    explanation: '$R$ lies on the cycle $P\to R\to S\to P$, so it joins the larger SCC.'
  - id: D
    text: '$\{P,Q,R,S,T,U,V\}$'
    explanation: '$U$ cannot reach any other vertex, so it is a separate singleton SCC.'
---

The cycle $P\to Q\to V\to T\to S\to P$ makes those five vertices mutually reachable. The cycle $P\to R\to S\to P$ shares vertices with it, so $R$ joins the same SCC. Vertex $U$ has no outgoing edges and is a singleton SCC.

The graph in the source is written as an edge list here so every direction is available in the question.

## GATE trick

Look for mutual reachability, then check maximality. A vertex with no outgoing edges is a singleton SCC.
