---
id: geo-parallelogram
title: Parallelograms
prereqs: [geo-cpctc]
big: A parallelogram has two pairs of parallel sides, which forces equal opposite sides, equal opposite angles and diagonals that cut each other in half.
recap: Parallelogram: opposite sides parallel and equal, opposite angles equal, neighbor angles add to 180°, diagonals bisect each other.
check:
  q: One angle of a parallelogram is 65°. What is the angle next to it?
  options: ["115°", "65°", "25°", "295°"]
  answer: 0
  why: Neighbor angles are same-side interior angles on parallel lines, so they add to 180°.
---

## Lean a rectangle

A {{parallelogram|parallelogram}} is a four-sided shape with both pairs of opposite sides parallel.

:::widget geo
title: Lean it over
view: -5 11 -1 5.5
s: t | Corner angle | 40 | 140 | 5 | 65 | °
pt: A = 0, 0 ; sw
pt: B = 6, 0 ; se
pt: D = 4 * cos(t), 4 * sin(t) ; nw
pt: C = 6 + 4 * cos(t), 4 * sin(t) ; ne
poly: A B C D
seg: A B
seg: B C
seg: C D
seg: D A
seg: A C ; sec
seg: B D ; sec
pt: M = (6 + 4 * cos(t)) / 2, 2 * sin(t) ; n
ang: B A D ; {t:0}°
ang: A B C ; {180 - t:0}°
read: AM = {dist(A,M):2}, MC = {dist(M,C):2}, BM = {dist(B,M):2}, MD = {dist(M,D):2}
caption: The diagonals always cut each other exactly in half.
:::

## The proof in one line

Draw diagonal AC. The parallel sides give equal alternate interior angles at both ends, and AC is shared. So triangle ABC ≅ triangle CDA by [[geo-asa|ASA]]. Matching parts give $AB = CD$, $BC = DA$ and angle B = angle D.

## Proving something is one

Any one of these is enough: both pairs of opposite sides parallel; both pairs equal; one pair **both** parallel and equal; diagonals that bisect each other.

:::example
title: Opposite angles of a parallelogram are 3x + 10 and 5x − 30. Find all four angles.

1. $3x + 10 = 5x - 30$, so $x = 20$.
   why: Opposite angles are equal.
   uses: []

2. Those angles are $70°$.
   why: $3(20) + 10 = 70$.
   uses: []

3. The angles are **70°, 110°, 70°, 110°**.
   why: Neighbors add to 180°.
   uses: [geo-parangles]
:::

:::practice
q: Sides of a parallelogram are 8 and 5. Find the perimeter.
answer: $2(8 + 5) =$ **26**.
:::

:::problems
q: An angle is 120°. The opposite angle?
answer: **120°**.

q: An angle is 90°. The others?
answer: All **90°**.

q: One side is 11. The opposite side?
answer: **11**.

q: A diagonal is 14. Each half?
answer: **7**.

q: Perimeter 40, one side 12. The neighbor side?
answer: **8**.

q: Neighbor angles x and 2x. Find them.
answer: **60° and 120°**.

q: One pair of sides is parallel and the other pair equal. Must it be a parallelogram?
answer: **No.** An isosceles trapezoid does that.
:::
