---
id: geo-centers
title: The centers of a triangle
prereqs: [geo-perpbis, geo-bisect]
big: A triangle has several different centers, each where three special lines meet at one point.
recap: Medians meet at the centroid, the balance point. Perpendicular bisectors meet at the circumcenter, equally far from the corners. Angle bisectors meet at the incenter, equally far from the sides. Altitudes meet at the orthocenter.
check:
  q: Which center is the same distance from all three corners?
  options: ["Incenter", "Circumcenter", "Centroid", "Orthocenter"]
  answer: 1
  why: It lies on the perpendicular bisectors, whose points are equally far from the ends of each side.
---

## Four kinds of line

| Line | What it does | They meet at | Good for |
|---|---|---|---|
| {{median|median}} | corner to middle of the far side | centroid | balancing |
| {{altitude|altitude}} | corner to far side at 90° | orthocenter | heights |
| perpendicular bisector | cuts a side in half at 90° | circumcenter | circle through the corners |
| angle bisector | cuts a corner in half | incenter | circle touching the sides |

:::widget geo
title: The three medians
view: -1 11 -1 7
s: x | Top corner | 0 | 10 | 0.5 | 3
pt: A = 0, 0 ; sw
pt: B = 9, 0 ; se
pt: C = x, 6 ; n
pt: D = (9 + x) / 2, 3 ; e
pt: E = x / 2, 3 ; w
pt: F = 4.5, 0 ; s
pt: G = (9 + x) / 3, 2 ; ne
poly: A B C
seg: A B
seg: B C
seg: C A
seg: A D ; sec
seg: B E ; sec
seg: C F ; sec
read: CG = {dist(C,G):2} and GF = {dist(G,F):2}: the first is <b>twice</b> the second.
caption: All three medians pass through G however you move the corner.
:::

The centroid is **two thirds** of the way from each corner to the middle of the far side. A cardboard triangle balances there.

In an obtuse triangle, the circumcenter and orthocenter fall **outside**.

:::example
title: A median is 12 long. How far is the centroid from the corner and from the side?

1. From the corner: $\tfrac{2}{3} \times 12 = 8$.
   why: Two thirds of the way.
   uses: []

2. **8 from the corner and 4 from the side.**
   why: $12 - 8 = 4$.
   uses: []
:::

:::practice
q: Three towns want a tower equally far from each. Which center?
answer: The **circumcenter**.
:::

:::problems
q: A median is 18. Distance from corner to centroid?
answer: **12**.

q: The centroid is 5 from a side along a median. Length of the median?
answer: $3 \times 5 =$ **15**.

q: Which center is equally far from the sides?
answer: **Incenter.**

q: Which lines give the heights of a triangle?
answer: **Altitudes.**

q: Which center is the balance point?
answer: **Centroid.**

q: In an equilateral triangle, where are the four centers?
answer: All at **the same point**.
:::
