---
id: geo-exterior
title: Exterior angles
prereqs: [geo-anglesum]
big: An exterior angle of a triangle equals the two inside angles it does not touch, added together.
recap: Extend one side of a triangle. The angle formed outside equals the sum of the two remote interior angles.
check:
  q: Two angles of a triangle are 40° and 65°. What is the exterior angle at the third corner?
  options: ["75°", "140°", "115°", "105°"]
  answer: 3
  why: It equals 40 + 65 = 105. 75° is the inside angle at that corner.
---

## Stretch one side

Extend a side past a corner. The angle between the extension and the next side is an {{exterior-angle|exterior angle}}.

:::widget geo
title: Outside angle against the two far angles
view: -1 12 -0.8 6
s: x | Top corner | 0 | 8 | 0.5 | 3
pt: A = 0, 0.5 ; sw
pt: B = 7, 0.5 ; s
pt: C = x, 4.5 ; n
pt: D = 11, 0.5 ; se
poly: A B C
seg: A D
seg: B C
seg: C A
ang: C A B ; {angle(C,A,B):0}°
ang: B C A ; {angle(B,C,A):0}°
ang: D B C ; {angle(D,B,C):0}°
read: Exterior {angle(D,B,C):0}° = far angle A + far angle C ({180 - angle(C,B,A):0}° in total).
caption: The angle outside at B always equals A plus C.
:::

## Why

Call the inside angle at B $b$. Then $A + C = 180 - b$ (angle sum), and the exterior angle is also $180 - b$ (angles on a line).

One exterior angle at each corner adds to **360°**. Walk around the triangle and you turn once.

:::example
title: An exterior angle is 130° and one far angle is 55°. Find the other far angle and the near inside angle.

1. $55 + x = 130$, so $x = 75°$.
   why: Exterior angle theorem.
   uses: []

2. The near angle is **50°**, and the far one is **75°**.
   why: $180 - 130 = 50$. Check: $55 + 75 + 50 = 180$.
   uses: [geo-anglesum]
:::

:::practice
q: An exterior angle is 90°. What can you say about the triangle?
answer: The inside angle is 90°, so it is a **right triangle**.
:::

:::problems
q: Far angles 30° and 80°. Exterior angle?
answer: **110°**.

q: Exterior 120°, one far angle 50°. Other far angle?
answer: **70°**.

q: Inside angle 72°. Exterior angle beside it?
answer: $180 - 72 =$ **108°**.

q: Each exterior angle of an equilateral triangle?
answer: **120°**.

q: Far angles x and x, exterior 100°. Find x.
answer: $2x = 100$, $x =$ **50°**.

q: Far angles x and 2x, exterior 96°. Find x.
answer: $3x = 96$, $x =$ **32°**.

q: Two exterior angles are 140° and 130°. Find the third.
answer: $360 - 270 =$ **90°**.
:::
