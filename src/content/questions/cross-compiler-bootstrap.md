---
title: 'Cross-compiling a compiler'
subject: Compiler Design
topic: Bootstrapping
difficulty: Foundation
type: MCQ
date: '2026-12-04'
source: 'Supplied GATE CSE revision notes · 3–4 Dec 2026 · question 03'
sourceNumber: 46
prompt: 'True or false: a cross compiler can be used when bootstrapping a compiler on a new platform.'
hint: 'Compare where the build tool runs with where the generated executable will run.'
answer: A
takeaway: 'A cross compiler runs on one platform and produces code for another. It can help build the first compiler for the target platform.'
options:
  - id: A
    text: 'True'
    explanation: 'Correct. A working machine can cross-compile a compiler executable for the new platform.'
  - id: B
    text: 'False'
    explanation: 'A bootstrap can use existing tools, including a cross compiler. Cross-compiling is useful when the target lacks a native compiler.'
---

Suppose you have an x86 machine and want a compiler executable that runs on ARM. A cross compiler running on x86 can compile the new compiler's source into an ARM executable. Once it runs on ARM, that executable can take part in subsequent builds there. A bootstrap performed entirely on one platform need not involve cross-compiling.

## GATE trick

First identify the platform on which the compiler runs and the one for which it generates code. Different platforms indicate cross-compilation.
