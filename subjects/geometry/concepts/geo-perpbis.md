---
id: geo-perpbis
title: Points that are equally far
prereqs: [geo-cpctc, geo-perp]
big: The points equally far from the two ends of a segment form its perpendicular bisector.
recap: Every point on the perpendicular bisector of AB is the same distance from A and B. Every point on an angle bisector is the same distance from the two sides.
check:
  q: P is on the perpendicular bisector of AB and PA = 8. What is PB?
  options: ["4", "16", "It cannot be known", "8"]
  answer: 3
  why: Points on the perpendicular bisector are equally far from both ends.
---

## Where to put the well

Two houses share one well. Where can it go so that the walk is fair?

On the line that cuts the segment between them in half at 90°: the **perpendicular bisector**.

:::widget geo
title: Slide the well
view: -6 6 -3.5 5
s: y | Position on the line | -3 | 4.5 | 0.5 | 3
pt: A = -4, 0 ; sw
pt: B = 4, 0 ; se
pt: M = 0, 0 ; se
pt: T = 0, 5 ; -
pt: U = 0, -4 ; -
pt: P = 0, y ; ne
seg: A B
line: U T ; dim
seg: P A ; sec
seg: P B ; sec
tick: A M 1
tick: M B 1
read: PA = {dist(P,A):2} and PB = <b>{dist(P,B):2}</b>
caption: The two walks stay equal everywhere on the line.
:::

**Why:** triangles PMA and PMB share PM, have AM = BM, and both have a right angle at M. By SAS they are congruent, so PA = PB.

The reverse is true too: a point equally far from A and B lies on this line.

## The same for angles

A point on an angle bisector is equally far from the two sides, measuring perpendicularly.

:::example
title: P is on the perpendicular bisector of AB. PA = 3x + 1 and PB = x + 9. Find PA.

1. $3x + 1 = x + 9$.
   why: The distances are equal.
   uses: []

2. $x = 4$, so **PA = 13**.
   why: $3(4) + 1 = 13$.
   uses: []
:::

:::practice
q: P is on the bisector of an angle, 5 cm from one side. How far is it from the other?
answer: **5 cm**.
:::

:::problems
q: PA = 7 on the perpendicular bisector. PB?
answer: **7**.

q: AB = 20 and its bisector meets it at M. AM?
answer: **10**.

q: At what angle does a perpendicular bisector meet the segment?
answer: **90°**.

q: Q is 6 from A and 6 from B. Is Q on the perpendicular bisector of AB?
answer: **Yes.**

q: PA = 2x and PB = x + 5. Find x.
answer: $x =$ **5**.

q: How do you measure distance from a point to a side of an angle?
answer: Along the **perpendicular**.
:::
