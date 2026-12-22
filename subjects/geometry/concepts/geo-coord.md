---
id: geo-coord
title: Proofs on a grid
prereqs: [geo-parallelogram, algebra:alg-distance, algebra:alg-parallel]
big: Put a shape on a coordinate grid, and slopes, distances and midpoints can prove facts about it.
recap: Equal slopes mean parallel. Slopes that multiply to −1 mean perpendicular. The distance formula shows equal sides. Matching midpoints show diagonals bisect each other.
check:
  q: Two sides of a shape have slopes 2 and −1/2. What does that show?
  options: ["They are parallel", "They are perpendicular", "They are equal in length", "They do not meet"]
  answer: 1
  why: The slopes multiply to −1, which means a right angle. Parallel lines have the same slope.
---

## Turn pictures into numbers

| To show | Compute |
|---|---|
| sides are parallel | slopes match |
| sides are perpendicular | slopes multiply to −1 |
| sides are equal | distances match |
| a segment is bisected | midpoints match |

(A vertical line has no slope. It is perpendicular to a flat line.)

:::widget geo
title: Drag one corner of a shape
view: -1 11 -1 7
s: x | x of corner C | 6 | 10 | 0.5 | 8
pt: A = 1, 1 ; sw
pt: B = 6, 2 ; se
pt: C = x, 6 ; ne
pt: D = 3, 5 ; nw
poly: A B C D
seg: A B
seg: B C
seg: C D
seg: D A
read: Slope AB = {(By - Ay) / (Bx - Ax):2}, slope DC = {(Cy - Dy) / (Cx - Dx):2}. AB = {dist(A,B):2}, DC = <b>{dist(D,C):2}</b>
caption: At x = 8 one pair is both parallel and equal, so it is a parallelogram.
:::

## Choose easy coordinates

For a general proof, put a corner at $(0, 0)$ and a side on the x-axis. A rectangle becomes $(0,0), (a,0), (a,b), (0,b)$. Its diagonals both have length $\sqrt{a^2 + b^2}$. So **every** rectangle has equal diagonals.

:::example
title: Is A(0,0), B(4,0), C(5,3), D(1,3) a parallelogram?

1. Slope AB = 0 and slope DC = 0.
   why: Check one pair of sides.
   uses: [algebra:alg-parallel]

2. Slope AD = 3 and slope BC = 3.
   why: Check the other pair.
   uses: [algebra:alg-parallel]

3. **Yes, it is a parallelogram.**
   why: Both pairs are parallel.
   uses: [geo-parallelogram]
:::

:::practice
q: Find the midpoint of (2, 1) and (8, 7).
answer: **(5, 4)**.
:::

:::problems
q: Slope from (1, 2) to (3, 8)?
answer: **3**.

q: Distance from (0, 0) to (6, 8)?
answer: **10**.

q: A line has slope 4. Slope of a perpendicular line?
answer: **$-\tfrac{1}{4}$**.

q: Diagonals of (0,0), (6,0), (6,4), (0,4): each midpoint?
answer: Both are **(3, 2)**.

q: Sides from (0,0) to (3,4) and from (0,0) to (5,0). Equal?
answer: Both are **5**.

q: Is the triangle (0,0), (4,0), (0,3) right?
answer: The sides along the axes meet at **90°**.
:::
