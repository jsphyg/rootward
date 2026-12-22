---
id: geo-rigid
title: Slides, flips and turns
prereqs: [geo-congruent, algebra:alg-axes]
big: Sliding, flipping and turning move a shape without changing its size or shape.
recap: A translation slides, a reflection flips over a line, and a rotation turns around a point. All three keep lengths and angles. On a grid: reflecting over the y-axis changes the sign of x.
check:
  q: What is the image of (3, 2) reflected over the y-axis?
  options: ["(3, −2)", "(−3, 2)", "(−3, −2)", "(2, 3)"]
  answer: 1
  why: The point jumps to the other side of the up-down axis, so x changes sign and y stays.
---

## Three moves

A move of the whole plane is a {{transformation|transformation}}. The result is the *image*. Three kinds keep everything the same size. They are called **rigid motions**.

| Move | What it does | On a grid |
|---|---|---|
| {{translation|translation}} | slides | $(x, y) \to (x + a, y + b)$ |
| {{reflection|reflection}} | flips over a line | over the x-axis $(x, -y)$; over the y-axis $(-x, y)$ |
| {{rotation|rotation}} | turns around a point | 90° left about the origin $(-y, x)$; 180° $(-x, -y)$ |

:::widget geo
title: Turn a flag around the origin
view: -8 8 -5.5 5.5
s: t | Turn | 0 | 360 | 15 | 90 | °
pt: O = 0, 0 ; sw
pt: A = 2, 1 ; -
pt: B = 5, 1 ; -
pt: C = 5, 3 ; -
pt: D = 2 * cos(t) - sin(t), 2 * sin(t) + cos(t) ; -
pt: E = 5 * cos(t) - sin(t), 5 * sin(t) + cos(t) ; -
pt: F = 5 * cos(t) - 3 * sin(t), 5 * sin(t) + 3 * cos(t) ; -
pt: W = -8, 0 ; -
pt: X = 8, 0 ; -
pt: Y = 0, -5.5 ; -
pt: Z = 0, 5.5 ; -
seg: W X ; dim
seg: Y Z ; dim
poly: A B C
seg: A B
seg: B C
seg: C A
poly: D E F ; warm
seg: D E ; sec
seg: E F ; sec
seg: F D ; sec
read: The corner (5, 1) lands at ({Ex:1}, {Ey:1}). Its distance from O stays {dist(O,E):2}.
caption: Every point travels on a circle around O.
:::

**Congruent**, said precisely: two figures are congruent if rigid motions carry one onto the other.

:::example
title: Slide (1, 4) by 3 right and 5 down, then flip it over the x-axis.

1. Slide: $(1 + 3, 4 - 5) = (4, -1)$.
   why: Right adds to x, down takes from y.
   uses: [algebra:alg-axes]

2. Flip: **(4, 1)**.
   why: A flip over the x-axis changes the sign of y.
   uses: []
:::

:::practice
q: Turn (2, 5) by 180° about the origin.
answer: Both signs change: **(−2, −5)**.
:::

:::problems
q: Translate (0, 0) by 4 right and 2 up.
answer: **(4, 2)**.

q: Reflect (5, −3) over the x-axis.
answer: **(5, 3)**.

q: Reflect (−2, 6) over the y-axis.
answer: **(2, 6)**.

q: Rotate (3, 1) by 90° left about the origin.
answer: $(-y, x) =$ **(−1, 3)**.

q: Rotate (−4, 2) by 180°.
answer: **(4, −2)**.

q: Do rigid motions change area?
answer: **No.**

q: Which move slides (1, 1) to (6, 1)?
answer: A **translation** of **5** to the right.
:::
