---
id: geo-proof
title: Writing your first proof
prereqs: [geo-deduct, algebra:alg-twostep]
big: A proof is a chain of statements from what you are given to what you want, with a reason for every link.
recap: Write what is given and what to prove. Then list statements in order, each with its reason: a given fact, a definition, a postulate, a property or a theorem.
check:
  q: In a proof, what may be used as a reason for the first step?
  options: ["The thing you are trying to prove", "How the drawing looks", "A hunch from examples", "A fact that was given"]
  answer: 3
  why: You may start only from what is given or already known. Using the goal as a reason goes in a circle.
---

## The shape of a proof

A proof answers "how do you know?" at every step. A common layout has two columns.

**Given:** $3x + 5 = 20$. **Prove:** $x = 5$.

| Statement | Reason |
|---|---|
| $3x + 5 = 20$ | given |
| $3x = 15$ | subtraction property |
| $x = 5$ | division property |

You have solved equations like this before. A proof writes down why each move is allowed.

## A recipe

1. Write what you are **given**.
2. Write what you must **prove**.
3. Mark the drawing.
4. Work from both ends: what follows from the given, and what would give the goal?
5. Write the chain in order.

## Two things that do not count

- "It looks that way in the picture."
- The statement you are trying to prove.

A proof can also be written as sentences. The columns are only a tidy way to check that no reason is missing.

:::example
title: Given that M is the midpoint of AB and MB = 6, prove that AM = 6.

1. M is the midpoint of AB. *Reason: given.*
   why: Start from what you know.
   uses: []

2. AM = MB. *Reason: definition of midpoint.*
   why: The definition turns the word into an equation.
   uses: [geo-deduct]

3. MB = 6, so **AM = 6**. *Reason: given, then substitution.*
   why: Swap an equal value in.
   uses: []
:::

:::practice
q: Give the reason: "Ray BD bisects angle ABC, so angle ABD = angle DBC."
answer: **Definition of angle bisector.**
:::

:::problems
q: Give the reason: 2x = 14, so x = 7.
answer: **Division property.**

q: Give the reason: angle 1 and angle 2 are vertical, so they are equal.
answer: **Vertical angles theorem.**

q: Give the reason: angle A is right, so it is 90°.
answer: **Definition of right angle.**

q: B is between A and C. Give the reason: AB + BC = AC.
answer: **Segment addition**: the pieces make the whole.

q: In 4x − 1 = 11, what is x?
answer: Add 1, then divide by 4: **3**.

q: What are the two columns of a two-column proof?
answer: **Statements and reasons.**
:::
