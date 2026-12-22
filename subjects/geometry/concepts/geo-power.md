---
id: geo-power
title: Lengths made by crossing lines
prereqs: [geo-inscribed, geo-simtests]
big: When two lines through a point cross a circle, the products of the two distances from the point are equal.
recap: Chords crossing inside: $a \times b = c \times d$. From outside: outer part × whole is the same for each secant, and equals tangent².
check:
  q: Two chords cross. One is split into 3 and 8. The other has a piece of 4. How long is its other piece?
  options: ["7", "6", "12", "1.5"]
  answer: 1
  why: 3 × 8 = 4 × x, so x = 6. Making the sums equal gives 7, which is wrong.
---

## Products, not sums

Two chords cross. The pieces satisfy

$$a \times b = c \times d$$

**Why:** join the ends. The two triangles have equal vertical angles and equal inscribed angles, so they are [[geo-simtests|similar]].

:::widget geo
title: Turn one chord
view: -6 6 -4.2 4.2
s: t | Slant of the second chord | 30 | 150 | 10 | 70 | °
pt: P = 1.2, 0 ; se
let: q = -1.2 * cos(t)
let: w = sqrt(q^2 + 3.6^2 - 1.44)
pt: O = 0, 0 ; -
pt: A = -3.6, 0 ; w
pt: B = 3.6, 0 ; e
pt: C = 1.2 + (q + w) * cos(t), (q + w) * sin(t) ; n
pt: D = 1.2 + (q - w) * cos(t), (q - w) * sin(t) ; s
circle: O 3.6 ; dim
seg: A B
seg: C D ; sec
read: PA × PB = {dist(P,A):1} × {dist(P,B):1} = {dist(P,A) * dist(P,B):2}, PC × PD = <b>{dist(P,C) * dist(P,D):2}</b>
caption: Every chord through P gives the same product.
:::

## From outside

- two secants: $\text{outer}_1 \times \text{whole}_1 = \text{outer}_2 \times \text{whole}_2$
- tangent and secant: $t^2 = \text{outer} \times \text{whole}$

:::example
title: From P, a tangent is 6 and a secant has an outer part of 4. Find the inner part.

1. $6^2 = 4 \times \text{whole}$, so the whole is 9.
   why: The tangent rule.
   uses: [geo-tangent]

2. The inner part is **5**.
   why: $9 - 4 = 5$.
   uses: []
:::

:::practice
q: Chords cross: pieces 6 and 6, and 4 and x.
answer: $36 = 4x$, **x = 9**.
:::

:::problems
q: Pieces 2 and 9, and 3 and x.
answer: **6**.

q: Pieces 5 and x, and 10 and 4.
answer: **8**.

q: Secant outer 3, whole 12. Another has outer 4. Its whole?
answer: **9**.

q: Tangent 8, secant outer 4. Whole?
answer: **16**.

q: Secant outer 2, whole 18. Tangent?
answer: **6**.
:::
