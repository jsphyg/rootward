---
id: geo-rectrhomb
title: Rectangles, rhombuses and squares
prereqs: [geo-parallelogram]
big: Rectangles, rhombuses and squares are parallelograms with something extra.
recap: A rectangle has four right angles and equal diagonals. A rhombus has four equal sides and perpendicular diagonals. A square is both.
check:
  q: Which is always true of a rhombus?
  options: ["Its diagonals are equal", "It has four right angles", "Only one pair of sides is parallel", "Its diagonals are perpendicular"]
  answer: 3
  why: A rhombus has equal sides, which puts the diagonals at 90°. Equal diagonals belong to rectangles.
---

## The family

| Shape | Extra fact | Diagonals |
|---|---|---|
| {{rectangle|rectangle}} | four right angles | equal |
| {{rhombus|rhombus}} | four equal sides | perpendicular |
| square | both | equal and perpendicular |

All three keep everything a [[geo-parallelogram|parallelogram]] has.

:::widget geo
title: A rhombus with a hinge
view: -5 11 -1 6
s: t | Corner angle | 40 | 140 | 5 | 60 | °
pt: A = 0, 0 ; sw
pt: B = 5, 0 ; se
pt: D = 5 * cos(t), 5 * sin(t) ; nw
pt: C = 5 + 5 * cos(t), 5 * sin(t) ; ne
poly: A B C D
seg: A B
seg: B C
seg: C D
seg: D A
seg: A C ; sec
seg: B D ; sec
pt: M = (5 + 5 * cos(t)) / 2, 2.5 * sin(t) ; -
right: C M B
read: Diagonals {dist(A,C):2} and {dist(B,D):2}. Angle between them <b>{angle(C,M,B):0}°</b>.
caption: The diagonals stay at 90°, and are equal only when the shape is a square.
:::

A square is a rectangle and a rhombus. A rectangle need not be a square.

:::example
title: A rhombus has diagonals 16 and 12. Find its side.

1. The diagonals cut each other in half: 8 and 6.
   why: It is a parallelogram.
   uses: [geo-parallelogram]

2. They meet at 90°, so each side is a hypotenuse.
   why: A rhombus property.
   uses: []

3. The side is **10**.
   why: $\sqrt{64 + 36} = 10$.
   uses: []
:::

:::practice
q: A rectangle's diagonal is 13. How long is the other diagonal?
answer: **13**.
:::

:::problems
q: Is every square a rhombus?
answer: **Yes.**

q: Is every rhombus a square?
answer: **No.**

q: A rectangle is 3 by 4. Diagonal?
answer: **5**.

q: A rhombus has side 7. Perimeter?
answer: **28**.

q: Rectangle diagonals cross. One half is 6. Whole other diagonal?
answer: **12**.

q: A parallelogram has equal diagonals. What is it?
answer: A **rectangle**.

q: A carpenter finds both diagonals of a frame equal and opposite sides equal. What does that show?
answer: The corners are **90°**.
:::
