---
id: geo-scale
title: Double the size, eight times the volume
prereqs: [geo-similar, geo-prismvol]
big: Scaling by k multiplies lengths by k, areas by k² and volumes by k³.
recap: Similar solids with scale factor k: lengths × k, areas × k², volumes × k³.
check:
  q: A box is scaled by 3 in every direction. How many times larger is its volume?
  options: ["3", "9", "81", "27"]
  answer: 3
  why: Volume scales by k³ = 27. 9 is how the surface area grows.
---

## Three kinds of growth

Double every edge of a cube. An edge doubles. A face grows 4 times. The volume grows 8 times.

| Measure | Multiply by |
|---|---|
| length, perimeter | $k$ |
| area | $k^2$ |
| volume | $k^3$ |

:::widget geo
title: Grow a square
view: -1 15 -1 10
s: k | Scale factor | 1 | 4 | 1 | 2
pt: A = 0, 0 ; -
pt: B = 2, 0 ; -
pt: C = 2, 2 ; -
pt: D = 0, 2 ; -
pt: E = 5, 0 ; -
pt: F = 5 + 2 * k, 0 ; -
pt: G = 5 + 2 * k, 2 * k ; -
pt: H = 5, 2 * k ; -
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
read: Side × {k}, area × <b>{k^2}</b>. A cube on these sides: volume × <b>{k^3}</b>.
caption: The big square holds k times k small ones.
:::

This is why large animals need thick legs. Weight grows with volume, but the strength of a leg grows only with its cross section.

:::example
title: Two similar cans have heights 10 and 15 cm. The small one holds 400 mL. How much does the big one hold?

1. $k = 1.5$.
   why: Ratio of the heights.
   uses: [geo-similar]

2. $400 \times 1.5^3 = 400 \times 3.375$.
   why: Volume uses the cube.
   uses: []

3. **1350 mL.**
   why: Multiply.
   uses: []
:::

:::practice
q: A map is scaled by 2. How does the area of a park on it change?
answer: **4** times.
:::

:::problems
q: Lengths × 5. Area ×?
answer: **25**.

q: Lengths × 2. Volume ×?
answer: **8**.

q: Area × 49. Lengths ×?
answer: **7**.

q: Volume × 64. Lengths ×?
answer: **4**.

q: Similar triangles with sides 3 and 6. The small area is 5. The big?
answer: **20**.

q: A model car is 1/10 size. Its paint area compared with the real car?
answer: **$\tfrac{1}{100}$**.
:::
