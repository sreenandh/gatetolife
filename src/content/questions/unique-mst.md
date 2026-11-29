---
title: 'One graph. One minimum spanning tree?'
subject: Algorithms
topic: Minimum spanning trees
difficulty: Foundation
type: MCQ
date: '2026-11-26'
source: 'Supplied English model paper · unofficial practice set'
sourceNumber: 1
prompt: 'Which of the following statements about finding a minimum spanning tree (MST) is correct? Assume that $G$ is a connected, undirected graph and that all its edges have distinct weights.'
hint: 'Imagine two different minimum spanning trees. Consider the lightest edge that belongs to exactly one of them.'
answer: A
takeaway: 'Distinct edge weights guarantee a unique MST. The converse is false: repeated weights do not necessarily imply multiple MSTs.'
options:
  - id: A
    text: 'The graph has exactly one minimum spanning tree.'
    explanation: 'Correct. Distinct weights make the lightest edge across every cut unique, and the exchange argument rules out two different minimum spanning trees.'
  - id: B
    text: 'The graph may have more than one minimum spanning tree.'
    explanation: 'Not under the distinct-weight assumption. Equal edge weights can allow multiple MSTs, but they do not force them.'
  - id: C
    text: 'Prim’s and Kruskal’s algorithms produce different MSTs.'
    explanation: 'Both are correct MST algorithms. Because this graph has a unique MST, they return the same edge set, although they can select those edges in different orders.'
  - id: D
    text: 'The edge with the greatest weight is always part of the MST.'
    explanation: 'A triangle with edge weights 1, 2, and 3 is a counterexample: its MST uses 1 and 2. A largest edge can be necessary if it is a bridge, so neither “always included” nor “always excluded” is generally true.'
---

## Start with what an MST does

A spanning tree connects all vertices without a cycle. An **MST** is a spanning tree whose total edge weight is as small as possible. “Minimum” does not automatically mean “unique”; the distinct-weight condition is what matters here.

## Why there can only be one

Suppose two different MSTs, $T_1$ and $T_2$, exist. Pick the **lightest edge in their symmetric difference**—an edge present in one tree but not the other. Call it $e$, and assume it belongs to $T_1$.

1. Add $e$ to $T_2$. Adding one edge to a tree creates exactly one cycle.
2. That cycle contains an edge $f$ belonging to $T_2$ but not $T_1$. Otherwise, $T_1$ itself would contain the whole cycle.
3. Since $e$ is the lightest differing edge and every weight is distinct, $w(e) < w(f)$.
4. Replace $f$ with $e$ in $T_2$. The result is a spanning tree with a **smaller total weight**.

That contradicts the assumption that $T_2$ was minimum. Therefore the MST is unique, and **A is correct**.

## A useful exam distinction

“Distinct weights” is a **sufficient**, not necessary, condition for uniqueness. A graph that is already a tree has only one spanning tree, even when all its edge weights are equal.
