---
id: geo-ifthen
title: If-then statements
prereqs: [geo-guess]
big: An if-then statement promises that whenever the first part happens, the second part happens too.
recap: In "if p, then q", p is the hypothesis and q is the conclusion. The statement is false only when p happens and q does not.
check:
  q: "If a shape is a square, then it has four sides." What is the conclusion?
  options: ["A shape is a square", "The whole sentence", "It has four sides", "Squares are shapes"]
  answer: 2
  why: The part after "then" is the conclusion. The part after "if" is the hypothesis.
---

## The two halves

**If** it is raining, **then** the ground is wet.

- After "if" is the {{hypothesis|hypothesis}}: it is raining.
- After "then" is the {{conclusion|conclusion}}: the ground is wet.

We write this $p \rightarrow q$.

## When is it false?

Only one way: the "if" part happens and the "then" part does not. That is exactly a [[geo-guess|counterexample]].

A dry day does not break the promise. The statement said nothing about dry days.

## Rewriting sentences

"All squares are rectangles" hides an if-then: **if** a shape is a square, **then** it is a rectangle.

## Chaining

If $p \rightarrow q$ and $q \rightarrow r$, then $p \rightarrow r$. Proofs are long chains like this.

:::example
title: Rewrite "Right angles measure 90°" as an if-then statement, and name the parts.

1. **If an angle is a right angle, then it measures 90°.**
   why: Put the thing you start with after "if".
   uses: []

2. Hypothesis: the angle is right. Conclusion: it measures 90°.
   why: Read the two halves off the new sentence.
   uses: []
:::

:::practice
q: Join these: "If it is a square, it is a rectangle." "If it is a rectangle, it has four right angles."
answer: **If it is a square, then it has four right angles.**
:::

:::problems
q: Name the hypothesis: "If x = 3, then x + 2 = 5."
answer: **x = 3.**

q: Rewrite: "Every even number can be divided by 2."
answer: **If a number is even, then it can be divided by 2.**

q: Rewrite: "Vertical angles are equal."
answer: **If two angles are vertical angles, then they are equal.**

q: True or false: "If a number is divisible by 4, then it is even."
answer: **True.** 4 is even, so any multiple of it is.

q: True or false: "If a number is even, then it is divisible by 4."
answer: **False.** 6 is a counterexample.

q: When is "if p, then q" false?
answer: **When p is true and q is false.**
:::
