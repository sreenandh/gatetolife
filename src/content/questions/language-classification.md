---
title: 'Context-free does not mean deterministic'
subject: Theory of Computation
topic: Context-free languages
difficulty: Challenging
type: MCQ
date: '2026-11-26'
source: 'Supplied English model paper · unofficial practice set'
sourceNumber: 5
prompt: 'Which is the most accurate statement about the language $L=\{a^n b^n c^m\mid n\geq1,m\geq1\}\cup\{a^n b^m c^m\mid n\geq1,m\geq1\}$?'
hint: 'Each branch is context-free. The union is the classical language with either equal a/b counts or equal b/c counts.'
answer: C
takeaway: 'CFLs are closed under union; DCFLs are not. This specific union is inherently ambiguous, and every DCFL has an unambiguous grammar.'
options:
  - id: A
    text: '$L$ is a regular language.'
    explanation: 'False. The inherent-ambiguity theorem rules out regularity too, since every regular language admits an unambiguous grammar. A direct nonregularity argument is also given below.'
  - id: B
    text: '$L$ is a deterministic context-free language (DCFL).'
    explanation: 'False. Every DCFL has an unambiguous context-free grammar. This classical language is inherently ambiguous, so it cannot be a DCFL.'
  - id: C
    text: '$L$ is a context-free language (CFL), but not a DCFL.'
    explanation: 'Correct. A grammar establishes that it is context-free; the known inherent-ambiguity result establishes that it is not deterministic context-free.'
  - id: D
    text: '$L$ is not a context-free language.'
    explanation: 'False. Both branches are CFLs, and CFLs are closed under union. The non-context-free intersection of the branches does not make their union non-context-free.'
---

## First prove that it is context-free

Write $L=L_1\cup L_2$, where $L_1$ checks equality of the numbers of a’s and b’s, and $L_2$ checks equality of the numbers of b’s and c’s. The following grammar generates the union:

$$\begin{aligned}S&\to XC\mid AY\\X&\to aXb\mid ab\\C&\to cC\mid c\\A&\to aA\mid a\\Y&\to bYc\mid bc\end{aligned}$$

The first branch generates $a^n b^n c^m$; the second generates $a^n b^m c^m$, with all exponents positive. Therefore **$L$ is a CFL**.

## Why “not DCFL” needs a stronger fact

The language $\{a^i b^j c^k\mid i=j\text{ or }j=k,\ i,j,k\geq1\}$ is a classical **inherently ambiguous** CFL: no unambiguous context-free grammar generates it. Every DCFL, however, has an unambiguous context-free grammar. Consequently this language is **not a DCFL**.

This step uses a known theorem about this language, not a complete proof of that theorem. See Elaine Rich’s _Automata, Computability and Complexity_, example “An Inherently Ambiguous Language,” in the [university-hosted textbook](https://www.rose-hulman.edu/class/cs/csse474/textbook/WholeBook.pdf).

## An illustration is not a proof

The word $a^n b^n c^n$ can be produced through either branch of the displayed grammar. This demonstrates that **this grammar is ambiguous**. It does not, by itself, prove that every possible grammar for the language is ambiguous. Confusing those statements is the trap in the original explanation.

## An independent check that it is not regular

Intersect $L$ with the regular language $a^+b^+c$. The result is the union of $\{a^n b^n c\mid n\geq1\}$ and $\{a^n bc\mid n\geq1\}$. Removing the second, regular language leaves $\{a^n b^n c\mid n\geq2\}$, which is not regular. If $L$ were regular, closure under intersection and difference would make that remaining language regular—a contradiction.

So the correct classification is **CFL, but not DCFL: option C**.
