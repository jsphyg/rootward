---
id: geo-special
title: Two triangles to remember
prereqs: [geo-pythag, geo-isosceles, algebra:alg-simpleroot]
big: The 45-45-90 and 30-60-90 triangles have side ratios you can use without any trigonometry.
recap: 45-45-90: sides x, x, x√2. 30-60-90: sides x (across 30°), x√3 (across 60°), 2x (hypotenuse).
check:
  q: In a 30-60-90 triangle the short side is 5. What is the hypotenuse?
  options: ["$5\sqrt{3}$", "$5\sqrt{2}$", "15", "10"]
  answer: 3
  why: The hypotenuse is twice the side across from 30°.
---

## Half a square

Cut a square along its diagonal. You get angles 45°, 45°, 90°. With legs $x$: $\sqrt{x^2 + x^2} = x\sqrt{2}$.

## Half an equilateral triangle

Cut an equilateral triangle of side $2x$ down the middle. The angles are 30°, 60°, 90°. The short side is $x$, the hypotenuse $2x$, and the third side $\sqrt{4x^2 - x^2} = x\sqrt{3}$.

:::widget geo
title: Grow both triangles
view: -1 15 -1 7
s: x | The size x | 1 | 3.5 | 0.5 | 2
pt: A = 0, 0 ; -
pt: B = x, 0 ; -
pt: C = 0, x ; -
pt: D = 8, 0 ; -
pt: E = 8 + x, 0 ; -
pt: F = 8, x * sqrt(3) ; -
poly: A B C
poly: D E F ; warm
seg: A B
seg: B C ; sec
seg: C A
seg: D E
seg: E F ; sec
seg: F D
right: C A B
right: F D E
ang: A B C ; 45°
ang: D E F ; 60°
read: Left: {x}, {x}, <b>{x * sqrt(2):2}</b>. Right: {x}, {x * sqrt(3):2}, <b>{2 * x}</b>.
caption: The shapes keep their angles, so the ratios never change.
:::

| Angles | Across from them |
|---|---|
| 45°, 45°, 90° | $x$, $x$, $x\sqrt{2}$ |
| 30°, 60°, 90° | $x$, $x\sqrt{3}$, $2x$ |

The smallest side is always across from the smallest angle.

:::example
title: An equilateral triangle has side 8. Find its height.

1. The height splits it into two 30-60-90 triangles.
   why: It meets the middle of the base at 90°.
   uses: [geo-isosceles]

2. The short side is 4.
   why: Half of 8.
   uses: []

3. The height is **$4\sqrt{3}$**, about 6.93.
   why: The side across from 60° is $x\sqrt{3}$.
   uses: []
:::

:::practice
q: A square has side 7. Find its diagonal.
answer: **$7\sqrt{2}$**.
:::

:::problems
q: 45-45-90 with leg 3. Hypotenuse?
answer: **$3\sqrt{2}$**.

q: 45-45-90 with hypotenuse $10\sqrt{2}$. Leg?
answer: **10**.

q: 45-45-90 with hypotenuse 8. Leg?
answer: $\dfrac{8}{\sqrt{2}} =$ **$4\sqrt{2}$**.

q: 30-60-90, short side 6. Other leg?
answer: **$6\sqrt{3}$**.

q: 30-60-90, hypotenuse 14. Short side?
answer: **7**.

q: 30-60-90, longer leg 9. Short side?
answer: $\dfrac{9}{\sqrt{3}} =$ **$3\sqrt{3}$**.

q: Equilateral side 10. Height?
answer: **$5\sqrt{3}$**.

q: A square's diagonal is 6. Area?
answer: Side $3\sqrt{2}$, area **18**.
:::
