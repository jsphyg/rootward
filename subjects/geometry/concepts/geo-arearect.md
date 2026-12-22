---
id: geo-arearect
title: Area of rectangles and parallelograms
prereqs: [geo-segments]
big: Area counts the unit squares that fit inside a shape.
recap: Rectangle: width × height. Parallelogram: base × height, where the height is measured at 90° to the base, not along the slant.
check:
  q: A parallelogram has base 10, slanted side 6 and height 4. What is its area?
  options: ["40", "60", "32", "20"]
  answer: 0
  why: Area is base times the perpendicular height, 10 × 4. The slanted side is not the height.
---

## Counting squares

A {{area|area}} of 1 square meter is a square 1 m on each side. A 5 by 3 floor holds 3 rows of 5 squares:

$$A = \text{width} \times \text{height}$$

## Leaning it over

Cut a triangle off one end of a parallelogram and move it to the other end. You get a rectangle.

:::widget geo
title: Lean the shape
view: -1 13 -1 6
s: x | How far it leans | 0 | 5 | 0.5 | 2
pt: A = 0, 0 ; -
pt: B = 6, 0 ; -
pt: C = 6 + x, 4 ; -
pt: D = x, 4 ; -
pt: F = x, 0 ; -
poly: A B C D
seg: A B ; cv
seg: B C
seg: C D
seg: D A
seg: D F ; sec
right: D F B
read: Slant side {dist(A,D):2}, height 4, area 6 × 4 = <b>24</b>
caption: Leaning makes the slanted sides longer but leaves the area alone.
:::

$$A = bh$$

Area is in **square** units. Length is not.

:::example
title: A square meter is how many square centimeters?

1. A meter is 100 cm on each side.
   why: Convert the lengths first.
   uses: [geo-segments]

2. $100 \times 100 =$ **10,000**.
   why: Not 100: both directions are converted.
   uses: []
:::

:::practice
q: A rectangle has area 48 and width 6. Height?
answer: $48 \div 6 =$ **8**.
:::

:::problems
q: 7 by 9 rectangle.
answer: **63**.

q: Square of side 11.
answer: **121**.

q: Parallelogram base 12, height 5.
answer: **60**.

q: Square with area 64. Side?
answer: **8**.

q: A 12 ft by 15 ft room. Area?
answer: **180 sq ft**.

q: How many square feet in a square yard?
answer: **9**.

q: Rectangle perimeter 20, width 3. Area?
answer: Height 7, area **21**.
:::
