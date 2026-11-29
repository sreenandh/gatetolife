---
title: 'When there is no correct numeric output'
subject: C Programming
topic: Expression evaluation
difficulty: Moderate
type: MCQ
date: '2026-11-26'
source: 'Supplied English model paper · unofficial practice set'
sourceNumber: 10
prompt: |
  In a C program, after declaring `int a = 5;`, what is the result of executing the following statement?

  ```c
  printf("%d", a++ * ++a);
  ```
hint: 'Operator precedence tells you how to group an expression. Does multiplication sequence the evaluation of its two operands?'
answer: D
takeaway: 'Two unsequenced modifications of the same scalar object cause undefined behaviour in C. Precedence and associativity do not establish evaluation order.'
options:
  - id: A
    text: '30'
    explanation: 'No particular numeric result is guaranteed. This expression modifies a twice without sequencing those modifications.'
  - id: B
    text: '35'
    explanation: 'A hand simulation that evaluates the entire left operand before the right might suggest 35. C does not provide the sequencing needed to make that reasoning valid here.'
  - id: C
    text: '36'
    explanation: 'A different hand simulation might suggest 36, but selecting an evaluation order cannot repair undefined behaviour. Compiler output is not a language guarantee.'
  - id: D
    text: 'Undefined behavior'
    explanation: 'Correct. Both a++ and ++a modify the same scalar object, and the multiplication operator does not sequence those modifications relative to one another.'
---

## Identify the side effects

`a++` increments a and yields the old value. `++a` increments a and yields the new value. In the product, **both operands modify the same variable**.

```c
int a = 5;
printf("%d", a++ * ++a);  // Undefined behaviour
```

The `*` operator does not sequence one operand before the other. The two modifications are therefore **unsequenced relative to each other**, which causes undefined behaviour in C.

## Why precedence does not rescue it

Precedence determines how the expression is parsed: the increments belong to the multiplication’s operands. It does not tell the machine to finish one operand’s side effects before evaluating the other.

The sequencing before the call to `printf` is also too late: the conflict is already inside the evaluation of its argument.

## Write an explicitly sequenced version

If the intended calculation is “take 5, increment a, then increment it again and multiply,” separate the operations into full expressions:

```c
int a = 5;
int left = a++;   // left = 5, a = 6
int right = ++a;  // right = 7, a = 7
printf("%d", left * right); // Defined: prints 35
```

This rewritten program is different from the original. It demonstrates how to express an intention safely; it does not assign a result to the undefined expression.

The governing rule appears in C’s expression-evaluation rules; see [SEI CERT EXP30-C](https://github.com/cmu-sei/secure-coding-standards/blob/main/content/4.sei-cert-c-coding-standard/03.rules/09.expressions-exp/02.exp30-c.md), which cites the C standard. The answer is **D**.
