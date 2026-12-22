---
id: geo-altitude
title: The height to the long side
prereqs: [geo-simtests, geo-pythag]
big: The height drawn to the hypotenuse makes two small right triangles that look like the big one.
recap: With the altitude h splitting the hypotenuse into pieces p and q: $h^2 = pq$. Each leg squared equals its nearby piece times the whole hypotenuse.
check:
  q: The altitude splits a hypotenuse into pieces 4 and 9. How long is the altitude?
  options: ["6", "13", "36", "6.5"]
  answer: 0
  why: h² = 4 × 9 = 36, so h = 6. 6.5 is the ordinary average, which is not the rule.
---

## Three similar triangles

Drop a height from the right angle to the hypotenuse. Each small triangle shares an angle with the big one and has a right angle, so by AA all three are similar.

:::widget geo
title: Move the foot of the height
view: -1 11 -1 7
s: p | Left piece p | 1 | 9 | 0.5 | 3
let: h = sqrt(p * (10 - p))
pt: A = 0, 0 ; sw
pt: B = 10, 0 ; se
pt: D = p, 0 ; s
pt: C = p, h ; n
poly: A D C
poly: D B C ; warm
seg: A B
seg: B C
seg: C A
seg: C D ; sec
right: A C B
right: C D B
read: p × q = {p} × {10 - p} = {p * (10 - p):2}, and h² = <b>{h^2:2}</b>
caption: The height is tallest when the two pieces are equal.
:::

## The rules

- $h^2 = p \times q$
- $a^2 = q \times c$ and $b^2 = p \times c$, where each leg goes with the piece it touches.

The number $\sqrt{pq}$ is the {{geometric-mean|geometric mean}} of $p$ and $q$.

Adding the two leg rules gives $a^2 + b^2 = c(p + q) = c^2$, another proof of the Pythagorean theorem.

:::example
title: The pieces are 2 and 6. Find the height and the shorter leg.

1. $h^2 = 2 \times 6 = 12$, so $h = 2\sqrt{3}$.
   why: The height rule.
   uses: []

2. The shorter leg touches the piece 2: $\text{leg}^2 = 2 \times 8 = 16$.
   why: The whole hypotenuse is 8.
   uses: []

3. Height **$2\sqrt{3}$**, leg **4**.
   why: Take the roots.
   uses: []
:::

:::practice
q: Pieces 9 and 16. Height?
answer: $\sqrt{144} =$ **12**.
:::

:::problems
q: Pieces 1 and 4. Height?
answer: **2**.

q: Pieces 2 and 8. Height?
answer: **4**.

q: Pieces 9 and 16. The leg next to 9?
answer: $\sqrt{9 \times 25} =$ **15**.

q: Height 6, one piece 3. The other?
answer: $36 \div 3 =$ **12**.

q: Geometric mean of 5 and 20?
answer: **10**.

q: Hypotenuse 10, leg 6. The piece next to it?
answer: $36 \div 10 =$ **3.6**.
:::
