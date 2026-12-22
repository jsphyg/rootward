---
id: geo-circleeq
title: A circle on a grid
prereqs: [geo-circle, algebra:alg-circle]
big: The equation of a circle is the distance formula saying that every point is one radius from the center.
recap: $(x - h)^2 + (y - k)^2 = r^2$ has center (h, k) and radius r.
check:
  q: What are the center and radius of $(x - 2)^2 + (y + 3)^2 = 16$?
  options: ["Center (−2, 3), radius 4", "Center (2, −3), radius 16", "Center (2, 3), radius 4", "Center (2, −3), radius 4"]
  answer: 3
  why: The signs flip inside the brackets, and 16 is the radius squared.
---

## Distance, written as an equation

A point $(x, y)$ is on the circle when its distance from $(h, k)$ is $r$. Square the distance formula:

$$(x - h)^2 + (y - k)^2 = r^2$$

:::widget geo
title: Move and resize
view: -8 8 -5.5 5.5
s: h | h | -4 | 4 | 1 | 2
s: k | k | -2 | 2 | 1 | 1
s: r | Radius | 1 | 3 | 0.5 | 2
pt: W = -8, 0 ; -
pt: X = 8, 0 ; -
pt: Y = 0, -5.5 ; -
pt: Z = 0, 5.5 ; -
seg: W X ; dim
seg: Y Z ; dim
pt: C = h, k ; s
circle: C r
pt: P = h + r, k ; e
seg: C P ; sec
read: (x − ({h}))² + (y − ({k}))² = <b>{r^2:2}</b>
caption: h and k move the circle. r changes its size.
:::

## Is a point on it?

Plug it in. Less than $r^2$ means inside. More means outside.

:::example
title: Write the circle centered at (1, 2) that passes through (4, 6).

1. $r^2 = (4 - 1)^2 + (6 - 2)^2 = 25$.
   why: The radius is the distance to the point.
   uses: [algebra:alg-circle]

2. **$(x - 1)^2 + (y - 2)^2 = 25$**.
   why: Put in the center.
   uses: []
:::

:::practice
q: Radius of $x^2 + y^2 = 49$?
answer: **7**.
:::

:::problems
q: Center of $(x - 5)^2 + (y - 1)^2 = 4$?
answer: **(5, 1)**.

q: Radius of the same circle?
answer: **2**.

q: Center of $(x + 4)^2 + y^2 = 9$?
answer: **(−4, 0)**.

q: Is (3, 4) on $x^2 + y^2 = 25$?
answer: $9 + 16 = 25$: **yes**.

q: Is (2, 2) inside $x^2 + y^2 = 9$?
answer: $8 < 9$: **inside**.

q: Circle centered at the origin with radius 6?
answer: **$x^2 + y^2 = 36$**.
:::
