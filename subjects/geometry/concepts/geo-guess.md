---
id: geo-guess
title: Guesses and counterexamples
prereqs: []
big: A pattern can suggest that something is true, but one exception is enough to show that it is false.
recap: A conjecture is a guess based on examples. Examples never prove it. One counterexample, a case where it fails, disproves it.
check:
  q: "Every prime number is odd." Which number is a counterexample?
  options: ["2", "3", "9", "4"]
  answer: 0
  why: 2 is prime and it is even, so the statement is false. 9 and 4 are not prime, so they say nothing about primes.
---

## Guessing from a pattern

$1 + 3 = 4$. $3 + 5 = 8$. $7 + 9 = 16$. It looks like two odd numbers always add to an even number.

That guess is called a {{conjecture|conjecture}}. Making guesses from examples is called *inductive reasoning*.

## Why examples are not enough

A thousand examples do not prove a statement. The next case might break it.

A single case that breaks it is a {{counterexample|counterexample}}. It settles the matter: the statement is **false**.

## A pattern that fails

Put points on a circle and join every pair. Count the pieces inside.

| Points | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Most pieces | 1 | 2 | 4 | 8 | 16 | 31 |

The count doubles four times, then gives 31, not 32.

*Notice: five good examples in a row, and the guess was still wrong.*

## So how do we know anything?

We argue from facts already accepted, one step at a time. That is a **proof**, and the next pages build up to it.

:::example
title: Is it true that the square of a number is always bigger than the number?

1. Try 3: the square is 9, which is bigger.
   why: One good case proves nothing, but it shows what to check.
   uses: []

2. Try one half: $\left(\tfrac{1}{2}\right)^2 = \tfrac{1}{4}$, which is smaller.
   why: Try numbers of other kinds: fractions, zero, negatives.
   uses: []

3. The statement is **false**.
   why: One counterexample is enough.
   uses: []
:::

:::practice
q: Give a counterexample: "All four-sided shapes are squares."
answer: **A rectangle that is 2 by 5.** It has four sides and is not a square.
:::

:::problems
q: What is the next number: 2, 6, 18, 54?
answer: Each is 3 times the one before: **162**.

q: Give a counterexample: "The sum of two primes is even."
answer: $2 + 3 =$ **5**, which is odd.

q: Give a counterexample: "If a number ends in 3, it is prime."
answer: **33**, since $33 = 3 \times 11$.

q: Does checking 100 cases prove a statement about all whole numbers?
answer: **No.** A later case could fail.

q: How many counterexamples disprove a statement?
answer: **One.**

q: Give a counterexample: "Two angles that add to 180° are never equal."
answer: **90° and 90°.**
:::
