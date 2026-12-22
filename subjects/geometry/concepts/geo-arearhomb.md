---
id: geo-arearhomb
title: Area of kites and rhombuses
prereqs: [geo-areatri, geo-rectrhomb]
big: When the diagonals are perpendicular, the area is half their product.
recap: Rhombus or kite: $A = \tfrac{1}{2} d_1 d_2$.
check:
  q: A rhombus has diagonals 10 and 6. What is its area?
  options: ["60", "16", "30", "34"]
  answer: 2
  why: Half of 10 × 6. 60 is the rectangle that boxes it in.
---

## Box it in

Draw a rectangle around a kite, with sides parallel to the diagonals. The kite fills exactly half.

$$A = \tfrac{1}{2} d_1 d_2$$

:::widget geo
title: Move the crossing point
view: -6 6 -4 4
s: y | Where the diagonals cross | -2 | 2 | 0.5 | 1
pt: A = 0, 3 ; -
pt: B = 4, y ; -
pt: C = 0, -3 ; -
pt: D = -4, y ; -
pt: E = -4, 3 ; -
pt: F = 4, 3 ; -
pt: G = 4, -3 ; -
pt: H = -4, -3 ; -
seg: E F ; dim
seg: F G ; dim
seg: G H ; dim
seg: H E ; dim
poly: A B C D
seg: A B
seg: B C
seg: C D
seg: D A
seg: A C ; sec
seg: B D ; sec
read: Box 8 × 6 = 48, shape = <b>24</b>
caption: Every inside piece has a matching piece outside.
:::

It works for **any** four-sided shape whose diagonals cross at 90°, squares included.

:::example
title: A square has a diagonal of 10. Find its area.

1. Both diagonals are 10 and they are perpendicular.
   why: A square is a rhombus and a rectangle.
   uses: [geo-rectrhomb]

2. $\tfrac{1}{2} \times 10 \times 10 =$ **50**.
   why: Half the product.
   uses: []
:::

:::practice
q: A kite has area 42 and one diagonal 12. The other?
answer: $84 \div 12 =$ **7**.
:::

:::problems
q: Diagonals 8 and 5.
answer: **20**.

q: Diagonals 14 and 9.
answer: **63**.

q: Rhombus area 36, diagonal 6. Other?
answer: **12**.

q: Rhombus side 5, one diagonal 6. Area?
answer: The other diagonal is 8: **24**.

q: Square with diagonal 6. Area?
answer: **18**.
:::
