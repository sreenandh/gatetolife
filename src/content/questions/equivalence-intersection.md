---
title: 'What survives the intersection?'
revision: 1
subject: Discrete Mathematics
topic: Relations
difficulty: Moderate
type: MCQ
date: '2026-11-30'
source: 'Supplied GATE CSE 2027 revision notes · source question 10 · unofficial practice material'
sourceNumber: 20
prompt: 'Let R and S be any two equivalence relations on a nonempty set A. Which statement is true?'
hint: 'Check reflexivity, symmetry, and transitivity separately for intersection and union.'
answer: C
takeaway: 'The intersection of equivalence relations is always an equivalence relation. Their union may fail transitivity.'
options:
  - id: A
    text: 'R ∪ S and R ∩ S are both equivalence relations.'
    explanation: 'Intersection is always an equivalence relation, but union can fail transitivity.'
  - id: B
    text: 'R ∪ S is an equivalence relation.'
    explanation: 'Union preserves reflexivity and symmetry, but it does not always preserve transitivity.'
  - id: C
    text: 'R ∩ S is an equivalence relation.'
    explanation: 'Correct. Any pair retained in the intersection satisfies the three equivalence properties in both relations.'
  - id: D
    text: 'Neither R ∪ S nor R ∩ S is an equivalence relation.'
    explanation: 'Intersection always is an equivalence relation, so this cannot be true.'
---

## Check the three properties

An equivalence relation must be:

1. **Reflexive**
2. **Symmetric**
3. **Transitive**

Every pair in R ∩ S is in both R and S. Since both relations have all three properties, their intersection keeps all three too.

Union is the dangerous one. For example, on {a,b,c}, let one relation group a with b and another group b with c. Their union can relate a to b and b to c without relating a to c. Transitivity fails.

So **R ∩ S is always an equivalence relation**, making **C correct**.

