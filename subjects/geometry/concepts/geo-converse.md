---
id: geo-converse
title: Turning a statement around
prereqs: [geo-ifthen]
big: Swapping the two halves of an if-then statement gives a new statement that may or may not be true.
recap: The converse of "if p, then q" is "if q, then p". The contrapositive is "if not q, then not p". The contrapositive is always true when the original is. The converse need not be.
check:
  q: What is the converse of "If you are in Paris, then you are in France"?
  options: ["If you are not in Paris, then you are not in France", "If you are not in France, then you are not in Paris", "If you are in France, then you are in Paris", "You are in Paris and in France"]
  answer: 2
  why: The converse swaps the halves. This one is false, since you could be in Lyon.
---

## Three relatives

Start with: **if** it is a dog, **then** it is an animal.

| Name | Form | Here | True? |
|---|---|---|---|
| original | $p \rightarrow q$ | dog, so animal | yes |
| converse | $q \rightarrow p$ | animal, so dog | **no** |
| inverse | not $p \rightarrow$ not $q$ | not a dog, so not an animal | **no** |
| contrapositive | not $q \rightarrow$ not $p$ | not an animal, so not a dog | yes |

The {{converse|converse}} swaps. The {{contrapositive|contrapositive}} swaps **and** denies.

## The mistake to avoid

Using the converse as if it were the original is the most common error in reasoning. "The ground is wet, so it rained." A hose also wets the ground.

## When both directions work

If a statement and its converse are both true, join them with **if and only if**. An angle is right **if and only if** it measures 90°. Good definitions work this way.

:::example
title: Test the converse of "If two angles are vertical angles, then they are equal."

1. Converse: if two angles are equal, then they are vertical angles.
   why: Swap the halves.
   uses: []

2. Take two 30° angles drawn on separate pages. They are equal but not vertical.
   why: Look for a counterexample.
   uses: [geo-guess]

3. The converse is **false**.
   why: The original stays true. The two are separate claims.
   uses: []
:::

:::practice
q: Write the contrapositive of "If it is a square, then it has four sides."
answer: **If it does not have four sides, then it is not a square.**
:::

:::problems
q: Write the converse of "If x = 5, then x² = 25."
answer: **If x² = 25, then x = 5.**

q: Is that converse true?
answer: **No.** x could be **−5**.

q: Write the inverse of "If it is snowing, then it is cold."
answer: **If it is not snowing, then it is not cold.**

q: Is the contrapositive of a true statement true?
answer: **Yes, always.**

q: Is the converse of "If a triangle has three equal sides, it has three equal angles" true?
answer: **Yes.** So they can be joined with "if and only if".

q: "If you have a ticket, you may enter. You entered. So you had a ticket." Is this safe?
answer: **No.** It uses the converse. Staff may enter without one.
:::
