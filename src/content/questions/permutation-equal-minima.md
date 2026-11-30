---
title: 'When two permuted sets share a minimum'
revision: 1
subject: Discrete Mathematics
topic: Counting and permutations
difficulty: Challenging
type: MCQ
date: '2026-11-30'
source: 'Supplied GATE CSE 2027 revision notes · source question 08 · unofficial practice material'
sourceNumber: 18
prompt: 'Let N = {1,2,…,n}, and let nonempty A,B ⊆ N. How many of the n! permutations π of N satisfy min(π(A)) = min(π(B))? Here π(S) applies the same permutation to every member of S.'
hint: 'Look only at the element of A ∪ B that receives the smallest image under π. When does it belong to both sets?'
answer: C
takeaway: 'The shared minimum must come from A ∩ B. Its probability is |A ∩ B| / |A ∪ B|, then multiply by n!.'
options:
  - id: A
    text: '(n − |A ∪ B|) |A| |B|'
    explanation: 'This expression does not count the required permutations. It ignores the probability that the smallest image in the union comes from a common element.'
  - id: B
    text: '(|A|² + |B|²)n²'
    explanation: 'The count must be based on all n! permutations, not a polynomial in n of this form.'
  - id: C
    text: 'n! × |A ∩ B| / |A ∪ B|'
    explanation: 'Correct. The minimum image among elements of A ∪ B is equally likely to belong to any member of that union; it must belong to A ∩ B.'
  - id: D
    text: '|A ∩ B|² × C(n, |A ∪ B|)'
    explanation: 'Choosing a subset does not account for all orderings of the permutation, so this is not the desired count.'
---

## Focus on the smallest image in the union

Under a random permutation, one element of A ∪ B receives the smallest image. Each member of A ∪ B is equally likely to be that element.

For the minima of π(A) and π(B) to be equal, that smallest image must come from an element belonging to **both** sets. There are |A ∩ B| suitable elements among |A ∪ B| possible elements.

So the fraction of valid permutations is:

|A ∩ B| / |A ∪ B|.

There are n! total permutations, hence the number of valid ones is:

n! × |A ∩ B| / |A ∪ B|.

Therefore **C is correct**.

