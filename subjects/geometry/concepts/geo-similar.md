---
id: geo-similar
title: Similar shapes
prereqs: [geo-dilate, algebra:alg-proportion]
big: Similar shapes have the same shape but may differ in size: equal angles and sides in the same ratio.
recap: Figures are similar (written ~) when their matching angles are equal and their matching sides are proportional. Use a proportion to find a missing side.
check:
  q: Two similar triangles have matching sides 4 and 10. Another side of the small one is 6. What matches it?
  options: ["12", "2.4", "15", "60"]
  answer: 2
  why: The scale factor is 10/4 = 2.5, and 6 × 2.5 = 15. Adding 6 to each side is the common mistake.
---

## Same shape

A figure is {{similar|similar}} to another if rigid motions and a dilation carry one onto the other. We write $\sim$.

Two facts follow:

- matching **angles are equal**
- matching **sides are proportional**

:::widget geo
title: Grow one rectangle
view: -1 17 -1 9
s: k | Scale factor | 0.5 | 2 | 0.25 | 1.5
pt: A = 0, 0 ; -
pt: B = 4, 0 ; -
pt: C = 4, 3 ; -
pt: D = 0, 3 ; -
pt: E = 7, 0 ; -
pt: F = 7 + 4 * k, 0 ; -
pt: G = 7 + 4 * k, 3 * k ; -
pt: H = 7, 3 * k ; -
poly: A B C D
poly: E F G H ; warm
seg: A B
seg: B C
seg: C D
seg: D A
seg: E F ; sec
seg: F G ; sec
seg: G H ; sec
seg: H E ; sec
read: Small: width ÷ height = 4 ÷ 3. Copy: {dist(E,F):2} ÷ {dist(F,G):2} = <b>{dist(E,F) / dist(F,G):2}</b>.
caption: The ratio inside the shape never changes.
:::

**Not every pair of rectangles is similar.** A 1 by 2 and a 2 by 3 have equal angles but different proportions. Adding the same amount to each side changes the shape.

:::example
title: Triangle ABC ~ triangle DEF. AB = 8, DE = 12 and BC = 10. Find EF.

1. $\dfrac{DE}{AB} = \dfrac{EF}{BC}$, so $\dfrac{12}{8} = \dfrac{EF}{10}$.
   why: Matching sides are proportional.
   uses: [algebra:alg-proportion]

2. **EF = 15**.
   why: $1.5 \times 10 = 15$.
   uses: []
:::

:::practice
q: Similar shapes have perimeters 20 and 50. What is the scale factor from small to big?
answer: $\dfrac{50}{20} =$ **2.5**.
:::

:::problems
q: Sides 3, 4, 5 are scaled by 3. New sides?
answer: **9, 12, 15**.

q: Solve $\dfrac{x}{6} = \dfrac{10}{4}$.
answer: $x =$ **15**.

q: Are all squares similar?
answer: **Yes.**

q: Are all rectangles similar?
answer: **No.**

q: Small sides 5 and 7. The big side matching 5 is 20. The other?
answer: $k = 4$: **28**.

q: Is every congruent pair also similar?
answer: **Yes**, with scale factor **1**.
:::
