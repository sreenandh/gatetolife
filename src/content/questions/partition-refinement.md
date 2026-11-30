---
title: 'Refinement makes a diamond'
revision: 1
subject: Discrete Mathematics
topic: Partitions and partial orders
difficulty: Moderate
type: MCQ
date: '2026-11-30'
source: 'Supplied GATE CSE 2027 revision notes · source question 03 · unofficial practice material'
sourceNumber: 13
prompt: 'Let S = {a, b, c, d}. Its partitions are π₁ = {{a,b,c,d}}, π₂ = {{a,b},{c,d}}, π₃ = {{a,b,c},{d}}, and π₄ = {{a},{b},{c},{d}}. Define πᵢ ρ πⱼ when πᵢ refines πⱼ. Which shape describes the Hasse diagram?'
hint: 'A finer partition has more groups. Check whether π₂ and π₃ can refine each other before drawing the diagram.'
answer: C
takeaway: 'In the refinement order, splitting blocks moves downward. Incomparable intermediate partitions create a diamond.'
options:
  - id: A
    text: 'A vertical chain with π₁ above π₂ above π₃ above π₄.'
    explanation: 'π₂ and π₃ are not comparable, so they cannot lie one above the other in a chain.'
  - id: B
    text: 'A triangle-like diagram.'
    explanation: 'The order has two incomparable middle partitions, not one triangular chain of cover relations.'
  - id: C
    text: 'A diamond: π₁ at the top, π₂ and π₃ as incomparable middle nodes, and π₄ at the bottom.'
    explanation: 'Correct. Both π₂ and π₃ refine π₁, and π₄ refines both π₂ and π₃.'
  - id: D
    text: 'Three branches rising from π₄.'
    explanation: 'Only π₂ and π₃ sit immediately above π₄; π₁ is coarser and sits above them.'
---

## Compare blocks, not their names

A partition **refines** another partition when it only splits existing blocks; it never mixes elements from different old blocks.

- π₂ and π₃ both split the single block in π₁, so both refine π₁.
- π₄ splits every element into its own block, so it refines both π₂ and π₃.
- π₂ and π₃ are incomparable: the block {c,d} in π₂ crosses the blocks {a,b,c} and {d} in π₃.

That puts π₁ at the top, π₂ and π₃ in the middle, and π₄ at the bottom: a **diamond**. Hence **C is correct**.

