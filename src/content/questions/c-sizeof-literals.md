---
title: 'What sizeof reports for C literals'
subject: C Programming
topic: Types and literals
difficulty: Moderate
type: MCQ
date: '2026-12-04'
source: 'Supplied GATE CSE revision notes · 3–4 Dec 2026 · question 06'
sourceNumber: 49
prompt: |
  In C99 or later, assume sizeof(double) is 8, sizeof(int) is 4, and 90000 has type int. What does this code print?

  ~~~c
  printf("%zu\t", sizeof(6.5));
  printf("%zu\t", sizeof(90000));
  printf("%zu", sizeof('A'));
  ~~~
hint: 'Work out the type of each literal first. An ordinary character constant has type int in C.'
answer: B
takeaway: 'In C, an ordinary character constant has type int, while a variable declared as char has size 1 byte.'
options:
  - id: A
    text: '8, 4, 2'
    explanation: 'The third size is 4 because the ordinary character constant has the given int size.'
  - id: B
    text: '8, 4, 4'
    explanation: 'Correct. The literal types are double, int, and int, respectively.'
  - id: C
    text: '8, 4, 3'
    explanation: 'The number of characters in the source spelling does not affect sizeof.'
  - id: D
    text: 'None of the above'
    explanation: 'The three numbers in option B are printed with tabs between them.'
---

| Expression | Type in this question | Size in bytes |
| --- | --- | --- |
| 6.5 | double | 8 |
| 90000 | int, as specified | 4 |
| 'A' | int | 4 |

The output is **8, 4, 4** with tabs between the numbers. The conversion specifier %zu prints the size_t value returned by sizeof.

## GATE trick

An unsuffixed floating constant such as 6.5 is double. With an f suffix it is float. In C, sizeof applied to an ordinary character constant gives sizeof(int), while sizeof applied to a char variable gives 1.
