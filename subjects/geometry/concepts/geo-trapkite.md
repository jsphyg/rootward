---
id: geo-trapkite
title: Trapezoids and kites
prereqs: [geo-rectrhomb, geo-isosceles]
big: A trapezoid has one pair of parallel sides, and a kite has two pairs of equal neighboring sides.
recap: Trapezoid: one pair of parallel sides (the bases). Its middle segment is the average of the bases. Kite: two pairs of equal sides side by side, with perpendicular diagonals.
check:
  q: A trapezoid has bases 8 and 14. How long is the segment joining the middles of its two other sides?
  options: ["22", "11", "6", "112"]
  answer: 1
  why: It is the average of the bases: (8 + 14) ÷ 2 = 11.
---

## Trapezoids

A {{trapezoid|trapezoid}} has a pair of parallel sides, called the *bases*. We use "exactly one pair" here. Some books say "at least one", which would include parallelograms.

The **midsegment** joins the middles of the other two sides. It is parallel to the bases, and its length is their average.

:::widget geo
title: Change the top base
view: -1 11 -1 6
s: a | Top base | 1 | 7 | 0.5 | 4
pt: A = 0, 0 ; sw
pt: B = 9, 0 ; se
pt: C = 4.5 + a / 2, 4 ; ne
pt: D = 4.5 - a / 2, 4 ; nw
pt: E = (4.5 - a / 2) / 2, 2 ; w
pt: F = (13.5 + a / 2) / 2, 2 ; e
poly: A B C D
seg: A B
seg: B C
seg: C D
seg: D A
seg: E F ; sec
read: Midsegment = (9 + {a}) ÷ 2 = <b>{dist(E,F):2}</b>
caption: The middle line is always halfway between the two bases in length.
:::

An **isosceles** trapezoid has equal legs. Its base angles are equal and its diagonals are equal.

## Kites

A {{kite|kite}} has two pairs of equal sides that touch. Its diagonals are perpendicular, and one diagonal cuts the other in half.

:::example
title: A trapezoid's midsegment is 10 and one base is 7. Find the other.

1. $\dfrac{7 + b}{2} = 10$.
   why: The midsegment is the average.
   uses: []

2. **b = 13**.
   why: $7 + b = 20$.
   uses: []
:::

:::practice
q: An isosceles trapezoid has a base angle of 70°. Find the angle at the other end of the same leg.
answer: The bases are parallel: **110°**.
:::

:::problems
q: Bases 5 and 9. Midsegment?
answer: **7**.

q: Midsegment 12, base 15. Other base?
answer: **9**.

q: Isosceles trapezoid diagonal is 10. The other?
answer: **10**.

q: A kite has sides 4 and 4, and 7 and 7. Perimeter?
answer: **22**.

q: At what angle do a kite's diagonals cross?
answer: **90°**.

q: Is a rhombus a kite?
answer: **Yes**, under the usual rule that all four sides may be equal.
:::
