---
id: geo-polyangles
title: Angles of any polygon
prereqs: [geo-exterior]
big: A polygon with n sides has angles that add to (n − 2) × 180°.
recap: The inside angles of an n-sided polygon add to $(n-2) \times 180°$. The outside angles, one at each corner, add to 360°.
check:
  q: What do the inside angles of a hexagon add to?
  options: ["1080°", "360°", "720°", "540°"]
  answer: 2
  why: (6 − 2) × 180 = 720. 1080 multiplies 6 by 180 and 540 is for a pentagon.
---

## Cut it into triangles

A {{polygon|polygon}} is a closed shape with straight sides. From one corner, draw segments to all the others. An $n$-sided polygon splits into $n - 2$ triangles, each worth 180°.

$$\text{inside sum} = (n - 2) \times 180°$$

:::widget geo
title: More sides, bigger angles
view: -5 5 -3.6 3.6
s: n | Number of sides | 3 | 10 | 1 | 5
pt: O = 0, 0 ; -
ngon: O 3.2 n
read: {n:0} sides: {n - 2:0} triangles, sum <b>{(n - 2) * 180:0}°</b>. Regular: each angle {(n - 2) * 180 / n:1}°, each outside angle {360 / n:1}°.
caption: The corners get wider and the shape looks more like a circle.
:::

| Sides | Name | Sum |
|---|---|---|
| 3 | triangle | 180° |
| 4 | quadrilateral | 360° |
| 5 | pentagon | 540° |
| 6 | hexagon | 720° |
| 8 | octagon | 1080° |

## Outside angles

Walk around the shape. At each corner you turn by the outside angle. After one lap you have turned **360°**, however many sides there are.

:::example
title: Each inside angle of a regular polygon is 150°. How many sides?

1. Each outside angle is $180 - 150 = 30°$.
   why: Inside and outside make a line.
   uses: [geo-exterior]

2. $360 \div 30 = 12$.
   why: The outside angles add to 360°.
   uses: []

3. **12 sides.**
   why: Check: $10 \times 180 = 1800 = 12 \times 150$.
   uses: []
:::

:::practice
q: A pentagon has angles 100°, 110°, 120°, 90° and x. Find x.
answer: $540 - 420 =$ **120°**.
:::

:::problems
q: Sum for a quadrilateral?
answer: **360°**.

q: Sum for an octagon?
answer: **1080°**.

q: Each angle of a regular pentagon?
answer: **108°**.

q: Each angle of a regular hexagon?
answer: **120°**.

q: Each outside angle of a regular octagon?
answer: **45°**.

q: A regular shape has outside angles of 20°. Sides?
answer: **18**.

q: The inside angles add to 900°. Sides?
answer: $900 \div 180 = 5$, so $n =$ **7**.

q: A quadrilateral has angles 80°, 95°, 105°. The fourth?
answer: **80°**.
:::
