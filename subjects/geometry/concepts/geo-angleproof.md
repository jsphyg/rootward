---
id: geo-angleproof
title: Proofs about angles
prereqs: [geo-proof, geo-pairs]
big: Facts about angle pairs can be proved, not only measured, and then used in later proofs.
recap: Vertical angles are equal. Two angles that are each supplementary to the same angle are equal to each other. The same holds for complements.
check:
  q: Angles A and B are both supplementary to angle C. What can you say?
  options: ["Angle A plus angle B is 180°", "Angle A equals angle B", "Angle A equals angle C", "Angle B is 90°"]
  answer: 1
  why: Each of A and B is 180° minus C, so they are equal.
---

## The vertical angles theorem, proved

Lines cross and make angles 1, 2 and 3 going around. Angles 1 and 3 are across from each other.

**Prove:** $\angle 1 = \angle 3$.

| Statement | Reason |
|---|---|
| $\angle 1 + \angle 2 = 180°$ | they form a straight line |
| $\angle 3 + \angle 2 = 180°$ | they form a straight line |
| $\angle 1 + \angle 2 = \angle 3 + \angle 2$ | substitution |
| $\angle 1 = \angle 3$ | subtraction property |

:::widget geo
title: The three angles in the proof
view: -5 5 -3.2 3.2
s: t | Tilt | 20 | 160 | 5 | 60 | °
pt: O = 0, 0 ; -
pt: A = 3, 0 ; -
pt: B = -3, 0 ; -
pt: C = 3 * cos(t), 3 * sin(t) ; -
pt: D = -3 * cos(t), -3 * sin(t) ; -
line: A B
line: C D
ang: A O C ; 1
ang: C O B ; 2
ang: B O D ; 3
read: ∠1 = {t:0}°, ∠2 = {180 - t:0}°, ∠3 = <b>{t:0}°</b>
caption: The proof works at every tilt, so you never have to measure again.
:::

A measurement checks one picture. The proof covers them all.

## Same supplement

If $\angle A$ and $\angle B$ are each supplementary to $\angle C$, then $\angle A = \angle B$. Each equals $180° - \angle C$.

:::example
title: Given two lines that cross with one right angle, prove all four angles are right.

1. $\angle 1 = 90°$. *Given.*
   why: Start with the given.
   uses: []

2. $\angle 2 = 180° - 90° = 90°$. *Angles on a line.*
   why: Angle 2 is next to angle 1.
   uses: [geo-pairs]

3. $\angle 3 = \angle 1$ and $\angle 4 = \angle 2$, so **all four are 90°**. *Vertical angles.*
   why: The theorem just proved.
   uses: [geo-angleproof]
:::

:::practice
q: Angles P and Q are both complementary to 25°. Find each.
answer: Both are $90 - 25 =$ **65°**.
:::

:::problems
q: Angles 1 and 2 form a line. Angle 1 is 72°. Find angle 2.
answer: $180 - 72 =$ **108°**.

q: What reason says vertical angles are equal?
answer: **The vertical angles theorem.**

q: A and B are complements of the same angle, and A = 34°. Find B.
answer: **34°**.

q: Angle 1 = 6x and its vertical angle is 2x + 48. Find angle 1.
answer: $4x = 48$, so $x = 12$ and angle 1 is **72°**.

q: Why is it not enough to measure the angles with a protractor?
answer: It checks **one picture only**, and measuring is never exact.

q: Two equal angles form a straight line. Prove each is 90°.
answer: $x + x = 180°$ (angles on a line), so $x =$ **90°** (division).
:::
