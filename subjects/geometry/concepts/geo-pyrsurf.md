---
id: geo-pyrsurf
title: Surface area of pyramids and cones
prereqs: [geo-pyrvol, geo-pythag, geo-prismsurf]
big: Add the base to the slanted sides, which are measured along the slant height.
recap: Regular pyramid: $B + \tfrac{1}{2} P l$. Cone: $\pi r^2 + \pi r l$. The slant height l satisfies $l^2 = h^2 + r^2$ for a cone.
check:
  q: A cone has radius 3 and height 4. What is its slant height?
  options: ["7", "4", "5", "$\sqrt{7}$"]
  answer: 2
  why: The radius, height and slant make a right triangle: 9 + 16 = 25.
---

## Two heights

The **height** goes straight up inside. The {{slant-height|slant height}} $l$ runs down the outside face. Surface area uses the slant. Volume uses the height.

:::widget geo
title: Height and slant height
view: -6 6 -0.8 7.5
s: r | Radius | 1 | 4 | 0.5 | 3
s: h | Height | 2 | 6 | 0.5 | 4
pt: A = -r, 0 ; -
pt: B = r, 0 ; -
pt: T = 0, h ; n
pt: M = 0, 0 ; s
poly: A B T
seg: A B
seg: A T
seg: T B ; sec
seg: M T ; dim
right: T M B
read: l = √({r}² + {h}²) = {dist(T,B):2}. Total surface <b>{pi * r^2 + pi * r * dist(T,B):1}</b>
caption: The orange slant is always longer than the height.
:::

- **Regular pyramid:** $S = B + \tfrac{1}{2}Pl$ (base plus triangles)
- **Cone:** $S = \pi r^2 + \pi r l$

The cone's side unrolls into a slice of a circle of radius $l$, with arc $2\pi r$. Its area is $\tfrac{1}{2} \times 2\pi r \times l$.

:::example
title: A square pyramid has side 10 and height 12. Find the surface area.

1. $l = \sqrt{12^2 + 5^2} = 13$.
   why: Half the side is 5.
   uses: [geo-pythag]

2. Triangles: $\tfrac{1}{2} \times 40 \times 13 = 260$.
   why: Perimeter 40.
   uses: []

3. **S = 360.**
   why: Add the base, 100.
   uses: []
:::

:::practice
q: A cone has radius 5 and slant 8. Surface area?
answer: $25\pi + 40\pi =$ **$65\pi$**.
:::

:::problems
q: Cone radius 6, height 8. Slant?
answer: **10**.

q: Its curved area?
answer: **$60\pi$**.

q: Its total area?
answer: **$96\pi$**.

q: Square pyramid side 4, slant 5.
answer: $16 + 40 =$ **56**.

q: Square pyramid side 6, height 4. Total?
answer: Slant 5: $36 + 60 =$ **96**.

q: A paper cone cup, radius 3, slant 7. Paper used (no lid)?
answer: **$21\pi$**.
:::
