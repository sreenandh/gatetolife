---
title: 'Two-way switches behave like XNOR'
revision: 1
subject: Digital Logic
topic: Boolean functions
difficulty: Foundation
type: MCQ
date: '2026-12-01'
source: 'Supplied GATE CSE 2027 revision notes · 30 Nov 2026 · source question 10 · unofficial practice material'
sourceNumber: 33
prompt: 'Each two-way switch connects terminal a to b in ON state 1 and to c in OFF state 0. In the usual two-way circuit, the b terminals of switches S1 and S2 are joined, as are their c terminals. Which expression is true exactly when the bulb lights?'
hint: 'The circuit closes when both switches select the same connecting wire: both b or both c.'
answer: C
takeaway: 'GATE trick: XOR is 1 for different inputs; XNOR is 1 for equal inputs. Two-way switches light the bulb when the switch states match.'
options:
  - id: A
    text: 'S1·S2′'
    explanation: 'This is true only for S1 = 1 and S2 = 0, one of the cases where the bulb is off.'
  - id: B
    text: 'S1 + S2'
    explanation: 'OR is true for 01, 10, and 11, but the bulb is on only for 00 and 11.'
  - id: C
    text: '(S1 ⊕ S2)′'
    explanation: 'Correct. This is XNOR, which is true when both switch values are equal.'
  - id: D
    text: 'S1 ⊕ S2'
    explanation: 'XOR is true when the switch values differ, exactly when the circuit is open here.'
---

## Build the truth table

The two joined traveler wires create a closed path only when both switches choose the same one.

| S1 | S2 | Bulb |
| --- | --- | --- |
| 0 | 0 | On: both choose c |
| 0 | 1 | Off |
| 1 | 0 | Off |
| 1 | 1 | On: both choose b |

The output is 1 when S1 and S2 are equal. That is XNOR:

Y = (S1 ⊕ S2)′ = S1·S2 + S1′·S2′.

So **C is correct**.

## GATE trick

XOR = different inputs give 1. XNOR = equal inputs give 1. For this circuit, both switches OFF or both switches ON lights the bulb.

