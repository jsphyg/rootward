---
id: geo-inequality
title: Which three lengths make a triangle
prereqs: [geo-triangle, algebra:alg-ineq]
big: Three lengths make a triangle only if the two shorter ones together are longer than the longest.
recap: Any two sides of a triangle add to more than the third. The longest side is across from the biggest angle.
check:
  q: Which three lengths can make a triangle?
  options: ["2, 3, 6", "5, 6, 10", "4, 4, 8", "1, 2, 4"]
  answer: 1
  why: 5 + 6 = 11 is more than 10. For 4, 4, 8 the two short sides only reach, so they lie flat.
---

## Try to close it

Lay down the longest side. Swing the other two from its ends. If they are too short, they never meet.

:::widget geo
title: Can the two sides meet?
view: -1 11 -1 6
s: a | Left side | 1 | 7 | 0.5 | 3
s: b | Right side | 1 | 7 | 0.5 | 4
pt: A = 1, 0.5 ; sw
pt: B = 9, 0.5 ; se
circle: A a ; dim
circle: B b ; dim
seg: A B
read: {a} + {b} = <b>{a + b}</b> against the bottom side 8. They must add to more than 8.
caption: The circles show how far each side can reach. A triangle exists where they cross.
:::

This is the {{triangle-inequality|triangle inequality}}: each pair of sides adds to more than the third. The straight road is always shortest.

## The range for a third side

With sides 5 and 8, the third side is more than $8 - 5$ and less than $8 + 5$: between 3 and 13.

## Sides and angles

The biggest angle faces the longest side. The smallest faces the shortest.

:::example
title: Two sides are 7 and 10. What can the third side x be?

1. $x < 7 + 10 = 17$.
   why: The other two must reach farther than x.
   uses: [algebra:alg-ineq]

2. $x + 7 > 10$, so $x > 3$.
   why: x plus the shorter side must beat the longer.
   uses: [algebra:alg-ineq]

3. **3 < x < 17.**
   why: Both must hold.
   uses: []
:::

:::practice
q: Angles of triangle ABC are A = 80°, B = 60°, C = 40°. Which side is longest?
answer: The side across from A: **BC**.
:::

:::problems
q: Can 3, 4, 5 make a triangle?
answer: $3 + 4 > 5$: **yes**.

q: Can 2, 2, 5 make a triangle?
answer: $2 + 2 = 4$: **no**.

q: Sides 4 and 9. The third is less than what?
answer: **13**.

q: Sides 4 and 9. The third is more than what?
answer: **5**.

q: Sides 6 and 6. What can the third be?
answer: More than **0** and less than **12**.

q: Sides 5, 7, 9. Which angle is biggest?
answer: The one across from the side **9**.

q: In a right triangle, which side is longest?
answer: The one across from the **90°** angle.
:::
