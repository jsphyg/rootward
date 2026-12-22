---
id: geo-isosceles
title: Isosceles triangles
prereqs: [geo-anglesum]
big: If two sides of a triangle are equal, the angles across from them are equal too.
recap: In an isosceles triangle the two base angles, across from the equal sides, are equal. The reverse also holds: equal angles mean equal sides.
check:
  q: An isosceles triangle has a top angle of 40° between the equal sides. What is each base angle?
  options: ["40°", "70°", "140°", "50°"]
  answer: 1
  why: The other 140° is shared equally, giving 70° each.
---

## Two equal sides, two equal angles

The two equal sides are the *legs*. The third is the *base*. The angles at the ends of the base are the **base angles**.

:::widget geo
title: Change the height
view: -5 5 -1 6
s: h | Height | 1 | 5 | 0.5 | 3
pt: A = -3, 0 ; sw
pt: B = 3, 0 ; se
pt: C = 0, h ; n
pt: M = 0, 0 ; s
poly: A B C
seg: A B
seg: B C
seg: C A
tick: A C 1
tick: B C 1
seg: C M ; dim
ang: C A B ; {angle(C,A,B):0}°
ang: A B C ; {angle(A,B,C):0}°
ang: B C A ; {angle(B,C,A):0}°
caption: The two bottom angles stay equal at every height.
:::

## Why

Fold the triangle down the dotted line from the top. The two halves cover each other. So the base angles match. A formal proof uses the [[geo-sss|congruence tests]] in the next unit.

The fold line cuts the top angle in half, cuts the base in half, and meets the base at 90°.

**Backwards:** two equal angles mean the sides across from them are equal.

:::example
title: In triangle ABC, AC = BC and angle A = 68°. Find angle C.

1. Angle B = 68°.
   why: Base angles are equal.
   uses: []

2. Angle C = $180 - 136 =$ **44°**.
   why: The angle sum.
   uses: [geo-anglesum]
:::

:::practice
q: A base angle is 35°. Find the top angle.
answer: $180 - 70 =$ **110°**.
:::

:::problems
q: Top angle 100°. Base angle?
answer: **40°**.

q: Base angle 80°. Top angle?
answer: **20°**.

q: Top angle 90°. Base angles?
answer: **45°**.

q: A triangle has two 60° angles. What is it?
answer: The third is 60° too: **equilateral**.

q: Angles A and B are both 50°, and AC = 12. Find BC.
answer: Equal angles, equal sides: **12**.

q: Legs are 3x − 1 and x + 9. Find x.
answer: $2x = 10$, $x =$ **5**.

q: Base angles are 2x + 4 and 4x − 20. Find one.
answer: $x = 12$, so each is **28°**.
:::
