---
title: 'A DFS leaf and its neighbours'
revision: 1
subject: Algorithms
topic: Depth-first search
difficulty: Challenging
type: MCQ
date: '2026-12-03'
source: 'Supplied GATE CSE revision notes · 1 Dec 2026 · question 08'
sourceNumber: 41
prompt: 'Let $T$ be a DFS tree of a simple undirected graph $G$. Vertices $u$ and $v$ are leaves of $T$, each with degree at least 2 in $G$. Which statement must hold?'
hint: 'Every non-tree edge in undirected DFS connects a vertex to an ancestor.'
answer: D
takeaway: 'A DFS leaf of degree at least two lies on a cycle containing all its neighbours.'
options:
  - id: A
    text: 'There is a vertex adjacent to both $u$ and $v$.'
    explanation: 'The leaves can belong to separate branches without a shared neighbour.'
  - id: B
    text: 'Some vertex can be removed to disconnect $u$ and $v$.'
    explanation: 'A biconnected graph can have DFS leaves with no such separating vertex.'
  - id: C
    text: 'There is a cycle containing both $u$ and $v$.'
    explanation: 'Two separate cycles joined by a bridge can contain the two leaves separately.'
  - id: D
    text: 'There is a cycle containing $u$ and every neighbour of $u$.'
    explanation: 'Correct. All neighbours lie on the ancestor path; use the edge to the highest one to close a cycle.'
---

A DFS leaf has no tree children. In an undirected DFS, every other edge joins an ancestor and a descendant, so every neighbour of $u$ is an ancestor on its tree path. Choose the highest such neighbour $w$. The tree path from $w$ down to $u$, together with edge $uw$, forms a cycle containing every neighbour of $u$. The degree condition ensures that $w$ is not just its parent.

## GATE trick

Undirected DFS has tree and back edges, but no cross edges. Here the second leaf $v$ is unnecessary for proving D.
