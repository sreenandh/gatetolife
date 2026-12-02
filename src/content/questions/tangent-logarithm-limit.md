---
title: 'A logarithm of a limit'
revision: 1
subject: Engineering Mathematics
topic: Limits
difficulty: Moderate
type: NAT
date: '2026-12-03'
source: 'Supplied GATE CSE revision notes · 1 Dec 2026 · question 04'
sourceNumber: 37
prompt: 'Let $p=\lim_{x\to 0^+}(1+\tan^2\sqrt{x})^{1/(2x)}$, where angles are in radians. Find $\ln p$.'
hint: 'Take logarithms and use $\tan t/t\to1$ and $\ln(1+u)/u\to1$.'
answer:
  min: 0.5
  max: 0.5
takeaway: 'Take the logarithm before evaluating an indeterminate power; check whether the question asks for the limit or its logarithm.'
---

Put $u=\tan^2\sqrt{x}$. Then

$$\ln p=\lim_{x\to0^+}\frac{\ln(1+u)}{2x}=\frac12\lim_{x\to0^+}\frac{\ln(1+u)}u\frac ux.$$

Both ratios tend to 1: $\ln(1+u)/u\to1$ and $u/x=(\tan\sqrt{x}/\sqrt{x})^2\to1$. Therefore **$\ln p=1/2$** and $p=e^{1/2}$.

## GATE trick

For powers approaching the form $1^\infty$, take logarithms first. Here the answer requested is $\ln p$, not $p$.
