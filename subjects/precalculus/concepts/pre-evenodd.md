---
id: pre-evenodd
title: Even and odd functions
prereqs: [algebra:alg-shift]
big: Some graphs are their own mirror image, and you can test for it by putting in $-x$.
recap: A function is even if $f(-x) = f(x)$. Its graph is a mirror image across the y-axis, like $x^2$. A function is odd if $f(-x) = -f(x)$. Its graph looks the same after a half turn around the origin, like $x^3$. Many functions are neither.
check:
  q: Which function is odd?
  options: ["$f(x) = x^3 + 1$", "$f(x) = x^3 - x$", "$f(x) = x^2 - x$", "$f(x) = x^4$"]
  answer: 1
  why: Put in $-x$: $(-x)^3 - (-x) = -x^3 + x$, which is the opposite of $x^3 - x$. So it is odd. The $+ 1$ in $x^3 + 1$ spoils the balance. $x^2 - x$ mixes the two types. $x^4$ is even.
---

## Two kinds of balance

Look at the outputs of $x^2$ and $x^3$ on both sides of zero.

| $x$ | $-2$ | $-1$ | 0 | 1 | 2 |
|---|---|---|---|---|---|
| $x^2$ | 4 | 1 | 0 | 1 | 4 |
| $x^3$ | $-8$ | $-1$ | 0 | 1 | 8 |

*Notice: for $x^2$, opposite inputs give the same output. For $x^3$, opposite inputs give opposite outputs.*

- If $f(-x) = f(x)$ for every $x$, the function is {{even-fn|even}}.
- If $f(-x) = -f(x)$ for every $x$, the function is {{odd-fn|odd}}.

**Where the names come from.** Powers of $x$ with even exponents, like $x^2$ and $x^4$, are even. Powers with odd exponents, like $x$, $x^3$ and $x^5$, are odd. A minus sign multiplied by itself an even number of times disappears. An odd number of times, it stays.

## What it looks like

:::widget graph
title: Opposite inputs
x: -3 3
y: -6 6
fn: x^2 / 2 ; cv
fn: x^3 / 3 ; sec
s: a | Input a | 0 | 2.5 | 0.1 | 2
dot: a, a^2 / 2
dot: 0 - a, a^2 / 2
dot: a, a^3 / 3
dot: 0 - a, 0 - a^3 / 3
read: Teal, even: both outputs are {a^2 / 2}. Orange, odd: {a^3 / 3} and {0 - a^3 / 3}.
caption: The teal curve is ½x². Fold it along the y-axis and the halves match. The orange curve is ⅓x³. Give it a half turn around the middle and it lands on itself.
:::

- **Even:** fold the paper along the y-axis. The two halves match.
- **Odd:** turn the paper upside down. The graph looks the same.

An odd function that is defined at 0 has to pass through the origin. At $x = 0$ the rule says $f(0) = -f(0)$, and only 0 equals its own opposite.

## How to test

1. Write $f(-x)$. Put brackets around the $-x$.
2. Simplify.
3. Compare. Same as $f(x)$? Even. Every sign flipped? Odd. Anything else? Neither.

Most functions are neither. $x^2 + x$ has one part of each kind, so the parts pull in different directions.

## Why it helps

If you know a function is even or odd, you know half of it for free. Sine turns out to be odd and cosine turns out to be even. That saves work on nearly every page about waves.

:::example
title: Is $f(x) = \dfrac{x}{x^2 + 1}$ even, odd or neither?

1. Put in $-x$: $f(-x) = \dfrac{(-x)}{(-x)^2 + 1}$.
   why: Replace every $x$, and keep the brackets.
   uses: [algebra:alg-shift]

2. Simplify: $\dfrac{-x}{x^2 + 1}$.
   why: Squaring removes the minus sign on the bottom. The one on top stays.
   uses: []

3. That is $-\dfrac{x}{x^2 + 1} = -f(x)$, so **the function is odd**.
   why: The output flipped its sign and nothing else changed.
   uses: []
:::

:::practice
q: Is $f(x) = 3x^4 - 2x^2 + 5$ even, odd or neither?
answer: $f(-x) = 3x^4 - 2x^2 + 5$, the same as before. **Even.** The 5 counts as $5x^0$, and 0 is an even exponent.
:::

:::problems
q: Is $f(x) = x^6$ even, odd or neither?
answer: $(-x)^6 = x^6$. **Even.**

q: Is $f(x) = 4x$ even, odd or neither?
answer: $4(-x) = -4x$. **Odd.**

q: Is $f(x) = 4x + 1$ even, odd or neither?
answer: $f(-x) = -4x + 1$. That is not $4x + 1$, and it is not $-4x - 1$. **Neither.**

q: Is $f(x) = |x|$ even, odd or neither?
answer: $|-x| = |x|$. **Even.**

q: Is $f(x) = \dfrac{1}{x}$ even, odd or neither?
answer: $\dfrac{1}{-x} = -\dfrac{1}{x}$. **Odd.**

q: Is $f(x) = x^5 - 2x^3$ even, odd or neither?
answer: $f(-x) = -x^5 + 2x^3 = -f(x)$. **Odd.**

q: Is $f(x) = 2^x$ even, odd or neither?
answer: $f(1) = 2$ and $f(-1) = \tfrac{1}{2}$. They are not equal and not opposite. **Neither.**

q: $f$ is even and $f(3) = 8$. What is $f(-3)$?
answer: Same output: **8**.

q: $g$ is odd and $g(3) = 8$. What is $g(-3)$?
answer: Opposite output: **$-8$**.

q: $g$ is odd and defined everywhere. What is $g(0)$?
answer: **0**. The rule gives $g(0) = -g(0)$.

q: $f$ and $g$ are both odd. Is their product even, odd or neither?
answer: $f(-x)g(-x) = (-f(x))(-g(x)) = f(x)g(x)$. **Even.** The two minus signs cancel.

q: The point $(2, -7)$ is on the graph of an odd function. Name another point that must be on it.
answer: **$(-2, 7)$**. Flip both signs.
:::
