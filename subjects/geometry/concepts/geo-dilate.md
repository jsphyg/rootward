---
id: geo-dilate
title: Enlarging and shrinking
prereqs: [geo-rigid, algebra:alg-ratio]
big: A dilation stretches a shape from a center point, multiplying every length by the same number.
recap: A dilation with scale factor k multiplies every length by k and keeps every angle. k above 1 enlarges, between 0 and 1 shrinks. About the origin, (x, y) goes to (kx, ky).
check:
  q: A segment of length 6 is dilated by a scale factor of 3. What is its new length?
  options: ["18", "9", "2", "6"]
  answer: 0
  why: Every length is multiplied by the scale factor: 6 × 3 = 18.
---

## A photo, zoomed

Zoom a photo and faces stay faces. Every length grows by the same {{scale-factor|scale factor}} $k$. That move is a {{dilation|dilation}}.

:::widget geo
title: Stretch from a center
view: -1 15 -1 9
s: k | Scale factor | 0.5 | 2.5 | 0.25 | 2
pt: O = 0, 0 ; sw
pt: A = 2, 1 ; s
pt: B = 5, 1 ; s
pt: C = 3, 3 ; nw
pt: D = 2 * k, k ; -
pt: E = 5 * k, k ; -
pt: F = 3 * k, 3 * k ; -
ray: O D ; dim
ray: O E ; dim
ray: O F ; dim
poly: D E F ; warm
seg: D E ; sec
seg: E F ; sec
seg: F D ; sec
poly: A B C
seg: A B
seg: B C
seg: C A
read: AB = {dist(A,B)}, its image = {dist(D,E)}. Angle at A stays {angle(B,A,C):0}° and image {angle(E,D,F):0}°.
caption: Lengths scale by k. Angles do not change.
:::

About the origin: $(x, y) \to (kx, ky)$.

A dilation is **not** a rigid motion: it changes size.

:::example
title: Dilate the point (4, −2) about the origin by 1.5.

1. $(1.5 \times 4, 1.5 \times (-2))$.
   why: Multiply both numbers by k.
   uses: []

2. **(6, −3)**.
   why: The point moves farther out along the same ray.
   uses: []
:::

:::practice
q: A side of 8 becomes 2. What is the scale factor?
answer: $\dfrac{2}{8} =$ **$\tfrac{1}{4}$**.
:::

:::problems
q: Dilate (3, 5) by 2.
answer: **(6, 10)**.

q: Dilate (9, −12) by one third.
answer: **(3, −4)**.

q: A side 5 is dilated by 4.
answer: **20**.

q: A side 10 becomes 15. Scale factor?
answer: **1.5**.

q: An angle of 35° is dilated by 10. New angle?
answer: **35°**.

q: What happens when the scale factor is 1?
answer: **Nothing changes.**

q: A 4 by 6 photo is enlarged so the short side is 10. Long side?
answer: $k = 2.5$, so **15**.
:::
