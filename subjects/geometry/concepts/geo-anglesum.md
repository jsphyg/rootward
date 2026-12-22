---
id: geo-anglesum
title: The angles of a triangle
prereqs: [geo-triangle, geo-parangles]
big: The three angles of any triangle add to 180°.
recap: The angles of a triangle always add to 180°. To find a missing one, subtract the other two from 180°.
check:
  q: Two angles of a triangle are 50° and 60°. What is the third?
  options: ["70°", "110°", "250°", "80°"]
  answer: 0
  why: 180 − 50 − 60 = 70. 110 is only the sum of the two you know.
---

## Tear off the corners

Cut a paper triangle. Tear off its corners and set them side by side. They make a straight line.

## Why it must be so

Draw a line through the top corner, parallel to the bottom side.

:::widget geo
title: The three angles land on one line
view: -1 11 -0.8 6
s: x | Top corner | 1 | 9 | 0.5 | 3.5
pt: A = 1, 1 ; sw
pt: B = 9, 1 ; se
pt: C = x, 4 ; n
pt: L = 0, 4 ; -
pt: R = 10, 4 ; -
poly: A B C
seg: A B
seg: B C
seg: C A
seg: L R ; sec
ang: C A B ; {angle(C,A,B):0}°
ang: A B C ; {angle(A,B,C):0}°
ang: B C A ; {angle(B,C,A):0}°
ang: L C A ; {angle(L,C,A):0}°
ang: B C R ; {angle(B,C,R):0}°
read: On the line at C: {angle(L,C,A):0}° + {angle(B,C,A):0}° + {angle(B,C,R):0}° = <b>180°</b>
caption: The outer angles at C copy the two bottom angles.
:::

The angle left of C equals angle A, and the angle right of C equals angle B. These are [[geo-parangles|alternate interior angles]]. The three angles at C make a straight line, so $A + B + C = 180°$.

(Displayed sizes are rounded, so they can look off by a degree.)

:::example
title: The angles of a triangle are x, 2x and 3x. Find them.

1. $x + 2x + 3x = 180$.
   why: The angle sum.
   uses: []

2. $6x = 180$, so $x = 30$.
   why: Combine and divide.
   uses: []

3. The angles are **30°, 60° and 90°**.
   why: Put x back in.
   uses: []
:::

:::practice
q: A right triangle has an angle of 28°. Find the third angle.
answer: $180 - 90 - 28 =$ **62°**.
:::

:::problems
q: Angles 40° and 75°. Find the third.
answer: $180 - 115 =$ **65°**.

q: Angles 100° and 30°. Find the third.
answer: **50°**.

q: Each angle of an equilateral triangle?
answer: $180 \div 3 =$ **60°**.

q: A right isosceles triangle. Find the small angles.
answer: $90 \div 2 =$ **45°**.

q: In a right triangle, what do the two small angles add to?
answer: **90°**.

q: Angles are x, x + 10 and x + 20. Find x.
answer: $3x + 30 = 180$, so $x =$ **50**.

q: Can a triangle have angles 90°, 60° and 40°?
answer: They add to **190°**, so no.

q: Angles 2x, 3x and 4x. Find the largest.
answer: $9x = 180$, $x = 20$, largest **80°**.
:::
