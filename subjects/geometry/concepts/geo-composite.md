---
id: geo-composite
title: Shapes made of shapes
prereqs: [geo-areatri, geo-circlearea]
big: Split a complicated shape into simple ones, then add, or subtract the holes.
recap: Area of a combined shape: add the pieces. Shaded area: the whole minus the unshaded part.
check:
  q: A 10 by 10 square has a circle of radius 5 cut out. What area is left?
  options: ["$100 - 10\pi$", "$100 - 25\pi$", "$25\pi$", "$100 + 25\pi$"]
  answer: 1
  why: Take the circle's area, 25π, from the square's 100.
---

## Two moves

- **Add:** cut the shape into rectangles, triangles and circle parts.
- **Subtract:** take a big simple shape and remove what is missing.

:::widget geo
title: A window: rectangle plus half circle
view: -5 11 -1 8
s: w | Width | 2 | 6 | 0.5 | 4
s: h | Straight height | 1 | 4 | 0.5 | 3
pt: A = 0, 0 ; -
pt: B = w, 0 ; -
pt: C = w, h ; -
pt: D = 0, h ; -
pt: M = w / 2, h ; -
poly: A B C D
sector: M w/2 0 180
seg: A B
seg: B C
seg: D A
seg: D C ; dim
read: {w} × {h} + half of π × {w / 2}² = <b>{w * h + pi * (w / 2)^2 / 2:2}</b>
caption: The dashed line is where the two simple shapes join. It is not part of the edge.
:::

**Perimeter is different.** Count only the outside edge. A line used to split the shape is not on it.

:::example
title: A running field is a 100 by 60 rectangle with a half circle of diameter 60 on each short end. Find its area.

1. Rectangle: $100 \times 60 = 6000$.
   why: The middle part.
   uses: []

2. Two half circles make one circle of radius 30: $900\pi$.
   why: Put them together.
   uses: [geo-circlearea]

3. **$6000 + 900\pi$, about 8827.**
   why: Add.
   uses: []
:::

:::practice
q: An L shape is a 6 by 6 square with a 2 by 3 corner removed. Area?
answer: $36 - 6 =$ **30**.
:::

:::problems
q: A 4 by 5 rectangle with a triangle of base 4, height 3 on top.
answer: $20 + 6 =$ **26**.

q: A 20 by 10 lawn with a 4 by 4 shed. Grass area?
answer: **184**.

q: A half circle of radius 4.
answer: **$8\pi$**.

q: A frame: outer 10 by 8, inner 8 by 6.
answer: $80 - 48 =$ **32**.

q: A square of side 4 with a quarter circle of radius 4 removed.
answer: **$16 - 4\pi$**.

q: Paint covers 10 square meters a liter. A 5 by 3 wall with a 2 by 1 window needs?
answer: $13 \div 10 =$ **1.3 liters**.
:::
