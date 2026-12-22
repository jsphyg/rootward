---
id: geo-deduct
title: Definitions, postulates and theorems
prereqs: [geo-converse]
big: Geometry starts from a few agreed facts and builds everything else from them by logic.
recap: A definition says what a word means. A postulate is accepted without proof. A theorem is proved from definitions, postulates and earlier theorems.
check:
  q: What is a theorem?
  options: ["A statement that has been proved", "A statement accepted without proof", "The meaning of a word", "A guess from examples"]
  answer: 0
  why: A theorem has a proof behind it. A postulate is accepted, a definition names, and a guess from examples is a conjecture.
---

## Where do you start?

To prove a fact you use earlier facts. Those need earlier ones. It has to stop somewhere.

| Kind | What it is | Example |
|---|---|---|
| definition | what a word means | a midpoint cuts a segment in half |
| {{postulate|postulate}} | accepted without proof | one line passes through two points |
| {{theorem|theorem}} | proved | vertical angles are equal |

## Reasoning downward

*Deductive reasoning* goes from general facts to a particular case, and it is certain.

- All right angles measure 90°.
- Angle A is a right angle.
- So angle A measures 90°.

Compare this with guessing from examples, which goes the other way and is never certain.

## Facts from algebra you may use

| Property | Meaning |
|---|---|
| addition and subtraction | do the same to both sides |
| substitution | swap in something equal |
| transitive | if a = b and b = c, then a = c |
| reflexive | a = a: anything equals itself |

The {{reflexive|reflexive}} property looks silly. It matters when two triangles share a side.

:::example
title: Given that angle A equals angle B, and angle B equals 55°, what is angle A?

1. $\angle A = \angle B$ and $\angle B = 55°$.
   why: These are the facts you were given.
   uses: []

2. So **angle A is 55°**.
   why: The transitive property.
   uses: []
:::

:::practice
q: "Every square is a rectangle. ABCD is a square." What follows?
answer: **ABCD is a rectangle.**
:::

:::problems
q: Which is accepted without proof, a postulate or a theorem?
answer: **A postulate.**

q: Name the property: if x + 4 = 9, then x = 5.
answer: **Subtraction property.**

q: Name the property: AB = AB.
answer: **Reflexive property.**

q: Name the property: if AB = CD and CD = EF, then AB = EF.
answer: **Transitive property.**

q: Is "all the swans I saw were white, so all swans are white" deductive?
answer: **No.** It guesses from examples.

q: "A bisector cuts an angle in half." Definition or theorem?
answer: **Definition.** It says what the word means.
:::
