---
id: geo-sphere
title: Spheres
prereqs: [geo-pyrvol]
big: A sphere's volume and surface area depend only on its radius.
recap: $V = \tfrac{4}{3}\pi r^3$ and $S = 4\pi r^2$.
check:
  q: What is the volume of a sphere with radius 3?
  options: ["$36\pi$", "$27\pi$", "$12\pi$", "$108\pi$"]
  answer: 0
  why: (4/3) × π × 27 = 36π.
---

## A perfectly round solid

A {{sphere|sphere}} is every point in space at one distance from a center.

$$V = \tfrac{4}{3}\pi r^3 \qquad S = 4\pi r^2$$

The surface is exactly four circles of the same radius. The volume is two thirds of the can that just fits around it, a fact Archimedes was proud enough of to want on his tomb.

:::widget geo
title: A ball in its can
view: -6 6 -4.5 4.5
s: r | Radius | 1 | 4 | 0.5 | 3
pt: O = 0, 0 ; -
pt: A = -r, -r ; -
pt: B = r, -r ; -
pt: C = r, r ; -
pt: D = -r, r ; -
pt: P = r, 0 ; -
circle: O r
seg: A B ; dim
seg: B C ; dim
seg: C D ; dim
seg: D A ; dim
seg: O P ; sec
read: Ball {4 * pi * r^3 / 3:1}, can {2 * pi * r^3:1}, ball ÷ can = <b>{(4 * pi * r^3 / 3) / (2 * pi * r^3):3}</b>
caption: The ratio is two thirds at every size.
:::

**Why the volume follows from the surface:** cut the ball into many tiny pyramids with tips at the center. Their bases cover the surface and their heights are $r$, so $V = \tfrac{1}{3} S r$.

:::example
title: A basketball has a diameter of 24 cm. How much leather covers it?

1. The radius is 12.
   why: Half the diameter.
   uses: [geo-solids]

2. $4\pi \times 144 = 576\pi$.
   why: Surface formula.
   uses: []

3. **About 1810 square cm.**
   why: Multiply.
   uses: []
:::

:::practice
q: A hemisphere (half ball) has radius 6. Volume?
answer: Half of $288\pi$: **$144\pi$**.
:::

:::problems
q: Surface area, radius 2.
answer: **$16\pi$**.

q: Volume, radius 6.
answer: **$288\pi$**.

q: Surface area, radius 5.
answer: **$100\pi$**.

q: Surface area $64\pi$. Radius?
answer: **4**.

q: Double the radius. Surface area grows by?
answer: **4** times.

q: Whole surface of a solid half ball of radius 3, including the flat face?
answer: $18\pi + 9\pi =$ **$27\pi$**.
:::
