---
id: geo-pythag
title: The Pythagorean theorem and why it is true
prereqs: [geo-triangle, algebra:alg-root]
big: In a right triangle, the squares on the two short sides together have the same area as the square on the long side.
recap: For a right triangle with legs a and b and hypotenuse c: $a^2 + b^2 = c^2$. Add to find the long side. Subtract to find a leg.
check:
  q: A right triangle has legs 6 and 8. What is the hypotenuse?
  options: ["14", "10", "100", "48"]
  answer: 1
  why: 36 + 64 = 100, and the square root is 10. Adding the legs, 14, skips the squares.
---

## Squares on the sides

Build a square on each side of a right triangle. The two small squares have exactly the area of the big one:

$$a^2 + b^2 = c^2$$

## A proof by rearranging

Take a square of side $a + b$ with four copies of the triangle inside, one in each corner. The gap in the middle is a square of side $c$.

:::widget geo
title: Four triangles and a tilted square
view: -1 11 -0.5 8.5
s: a | Short side a | 1 | 7 | 0.5 | 3
let: b = 8 - a
pt: A = 1, 0 ; -
pt: B = 9, 0 ; -
pt: C = 9, 8 ; -
pt: D = 1, 8 ; -
pt: P = 1 + a, 0 ; -
pt: Q = 9, a ; -
pt: R = 9 - a, 8 ; -
pt: S = 1, 8 - a ; -
poly: P Q R S ; warm
seg: A B
seg: B C
seg: C D
seg: D A
seg: P Q ; sec
seg: Q R ; sec
seg: R S ; sec
seg: S P ; sec
read: a = {a}, b = {b}. Middle square: 64 − 4 × (ab ÷ 2) = {64 - 2 * a * b}, and a² + b² = <b>{a^2 + b^2}</b>
caption: The tilted square always has area a² + b².
:::

The big square is $(a + b)^2 = a^2 + 2ab + b^2$. It is also four triangles plus the middle: $2ab + c^2$. Remove $2ab$ from both: $a^2 + b^2 = c^2$.

## Triples

Some right triangles have whole-number sides: **3, 4, 5** and **5, 12, 13** and **8, 15, 17**. Multiples work too.

:::example
title: A 13 m wire runs from the top of a pole to a peg 5 m from its base. How tall is the pole?

1. The wire is the hypotenuse.
   why: It is across from the right angle at the base.
   uses: []

2. $h = \sqrt{13^2 - 5^2} = \sqrt{144} = 12$.
   why: Finding a leg, so subtract.
   uses: [algebra:alg-root]

3. The pole is **12 m**.
   why: Check: $25 + 144 = 169$.
   uses: []
:::

:::practice
q: Legs 9 and 12. Hypotenuse?
answer: $\sqrt{81 + 144} = \sqrt{225} =$ **15**.
:::

:::problems
q: Legs 5 and 12.
answer: **13**.

q: Hypotenuse 10, leg 6.
answer: **8**.

q: Legs 1 and 1.
answer: **$\sqrt{2}$**.

q: Legs 2 and 3.
answer: **$\sqrt{13}$**.

q: Hypotenuse 17, leg 15.
answer: **8**.

q: Hypotenuse 6, leg 3.
answer: $\sqrt{27} =$ **$3\sqrt{3}$**.

q: A 30 by 40 field. Walk the diagonal.
answer: **50**.

q: A 10 ft ladder, foot 6 ft from the wall. Height reached?
answer: **8 ft**.

q: Distance from (1, 2) to (4, 6).
answer: $\sqrt{9 + 16} =$ **5**.
:::
