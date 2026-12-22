---
id: geo-areatri
title: Area of triangles and trapezoids
prereqs: [geo-arearect]
big: A triangle is half of a parallelogram, so its area is half of base times height.
recap: Triangle: ½ × base × height. Trapezoid: ½ × (b₁ + b₂) × height. The height is always at 90° to the base.
check:
  q: A triangle has base 10 and height 7. What is its area?
  options: ["70", "17", "35", "8.5"]
  answer: 2
  why: Half of 10 × 7 is 35. 70 is the parallelogram around it.
---

## Half of a parallelogram

Make a copy of a triangle, turn it half way and join them. You get a parallelogram. So

$$A = \tfrac{1}{2}bh$$

:::widget geo
title: Slide the top corner
view: -2 12 -1 6
s: x | Top corner | -1 | 11 | 0.5 | 3
pt: A = 0, 0 ; sw
pt: B = 7, 0 ; se
pt: C = x, 4 ; n
pt: F = x, 0 ; -
pt: L = -2, 4 ; -
pt: R = 12, 4 ; -
poly: A B C
seg: A B
seg: B C
seg: C A
seg: C F ; sec
seg: A F ; dim
seg: L R ; dim
read: Base 7, height 4, area <b>14</b>
caption: Sliding along the dashed line never changes the area.
:::

## Trapezoids

Two copies make a parallelogram with base $b_1 + b_2$:

$$A = \tfrac{1}{2}(b_1 + b_2)h$$

This is the [[geo-arearect|parallelogram rule]] again, using the average base.

:::example
title: A trapezoid has bases 6 and 10 and height 5. Find its area.

1. Average the bases: 8.
   why: Half of their sum.
   uses: []

2. $8 \times 5 =$ **40**.
   why: Average base times height.
   uses: [geo-arearect]
:::

:::practice
q: A right triangle has legs 9 and 4. Area?
answer: The legs are base and height: **18**.
:::

:::problems
q: Base 8, height 5.
answer: **20**.

q: Base 13, height 4.
answer: **26**.

q: Area 30, base 12. Height?
answer: **5**.

q: Trapezoid bases 3 and 9, height 4.
answer: **24**.

q: Trapezoid bases 5 and 7, height 10.
answer: **60**.

q: Right triangle with leg 6 and hypotenuse 10. Area?
answer: The other leg is 8: **24**.

q: Trapezoid area 50, height 5, one base 8. The other?
answer: $b_1 + b_2 = 20$: **12**.
:::
