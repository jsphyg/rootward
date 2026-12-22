---
id: geo-regular
title: Area of regular polygons
prereqs: [geo-areatri, geo-polyangles]
big: Cut a regular polygon into equal triangles from its center and add them up.
recap: $A = \tfrac{1}{2} a P$, where a is the apothem (center to the middle of a side) and P is the perimeter.
check:
  q: A regular hexagon has perimeter 36 and apothem $3\sqrt{3}$. What is its area?
  options: ["$54\sqrt{3}$", "$108\sqrt{3}$", "$18\sqrt{3}$", "$36\sqrt{3}$"]
  answer: 0
  why: Half of 36 × 3√3 = 54√3.
---

## Slices from the center

Join the center of a [[geo-symmetry|regular polygon]] to every corner. You get equal triangles. Each has the side as base and the {{apothem|apothem}} as height.

$$A = \tfrac{1}{2} a P$$

:::widget geo
title: Add more sides
view: -5 5 -3.6 3.6
s: n | Number of sides | 3 | 12 | 1 | 6
pt: O = 0, 0 ; -
circle: O 3 ; dim
ngon: O 3 n
read: Apothem {3 * cos(180 / n):3}, perimeter {2 * 3 * n * sin(180 / n):2}, area <b>{0.5 * 3 * cos(180 / n) * 2 * 3 * n * sin(180 / n):2}</b> (circle: {9 * pi:2})
caption: With more sides the shape fills the circle.
:::

As $n$ grows, the apothem becomes the radius and the perimeter becomes the circumference. That is where the [[geo-circlearea|circle area]] comes from.

:::example
title: Find the area of a regular hexagon with side 4.

1. It is six equilateral triangles of side 4.
   why: Each center angle is 60°.
   uses: [geo-polyangles]

2. The height of each is $2\sqrt{3}$.
   why: A 30-60-90 triangle.
   uses: []

3. $6 \times \tfrac{1}{2} \times 4 \times 2\sqrt{3} =$ **$24\sqrt{3}$**.
   why: Add the six triangles.
   uses: [geo-areatri]
:::

:::practice
q: Perimeter 40, apothem 5.5. Area?
answer: $\tfrac{1}{2} \times 5.5 \times 40 =$ **110**.
:::

:::problems
q: Apothem 4, perimeter 30.
answer: **60**.

q: A regular pentagon, side 6, apothem 4.13.
answer: $\tfrac{1}{2} \times 4.13 \times 30 =$ **61.95**.

q: A square of side 10. Apothem?
answer: **5**.

q: Check that square's area with the rule.
answer: $\tfrac{1}{2} \times 5 \times 40 =$ **100**.

q: Center angle of a regular octagon?
answer: **45°**.

q: Area 120, perimeter 48. Apothem?
answer: **5**.
:::
