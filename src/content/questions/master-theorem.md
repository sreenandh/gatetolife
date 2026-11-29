---
title: 'The extra logarithm in a recurrence'
subject: Algorithms
topic: Recurrence relations
difficulty: Moderate
type: MCQ
date: '2026-11-26'
source: 'Supplied English model paper · unofficial practice set'
sourceNumber: 2
prompt: 'What is the asymptotic time complexity of the recurrence $T(n) = 2T(n/2) + n\log n$?'
hint: 'The total work at level $i$ is $n(\log_2 n-i)$. Add this across all levels.'
answer: B
takeaway: 'When $f(n)=\Theta(n^{\log_b a}\log^k n)$ with $k\geq0$, the balanced Master-theorem case adds one logarithm.'
options:
  - id: A
    text: '$\Theta(n\log n)$'
    explanation: 'This is the result for $2T(n/2)+\Theta(n)$. Here the extra $\log n$ in the nonrecursive work adds another logarithmic factor.'
  - id: B
    text: '$\Theta(n\log^2 n)$'
    explanation: 'Correct. The recurrence is the balanced polylogarithmic case of the Master theorem, with $k=1$.'
  - id: C
    text: '$\Theta(n^2)$'
    explanation: 'The recursion does not create quadratic total work. The branching factor is 2 and the input halves, giving $n^{\log_2 2}=n$ as the critical term.'
  - id: D
    text: '$\Theta(n^2\log n)$'
    explanation: 'This includes an unsupported quadratic factor. A recursion-tree sum gives $n$ times an arithmetic series of logarithmic length.'
---

## Apply the Master theorem

Compare with $T(n)=aT(n/b)+f(n)$:

$$a=2,\qquad b=2,\qquad n^{\log_b a}=n.$$

Here $f(n)=n\log n=\Theta(n^{\log_b a}\log^1 n)$. The balanced, polylogarithmic case gives

$$\boxed{T(n)=\Theta(n\log^{1+1}n)=\Theta(n\log^2 n).}$$

## See where the second logarithm comes from

Assume $n=2^h$ and a constant base-case cost. At depth $i$, there are $2^i$ subproblems of size $n/2^i$. Their combined nonrecursive work is

$$2^i\frac{n}{2^i}\log_2\frac{n}{2^i}=n(h-i).$$

The levels contribute $nh,n(h-1),\ldots,n$. Summing them:

$$n\sum_{j=1}^{h}j=n\frac{h(h+1)}2=\Theta(nh^2).$$

The leaves add only $\Theta(n)$. With $h=\log_2 n$, the total is **$\Theta(n\log^2 n)$**, option B. Changing the logarithm’s base only changes a constant factor.
