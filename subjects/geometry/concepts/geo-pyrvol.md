---
id: geo-pyrvol
title: Volume of pyramids and cones
prereqs: [geo-prismvol]
big: A pyramid or cone holds one third as much as the prism or cylinder with the same base and height.
recap: Pyramid or cone: $V = \tfrac{1}{3} B h$, with h measured straight up.
check:
  q: A cone and a cylinder have the same base and height. The cylinder holds 30. How much does the cone hold?
  options: ["15", "30", "10", "90"]
  answer: 2
  why: A cone holds one third of the cylinder.
---

## Three fill one

Fill a cone with water and pour it into a can of the same width and height. It takes **three** pours.

$$V = \tfrac{1}{3}Bh$$

For a cube, you can see it: join the center to the six faces. That makes six equal pyramids, each with height half the edge $s$. Each has volume $\tfrac{s^3}{6} = \tfrac{1}{3} \times s^2 \times \tfrac{s}{2}$.

:::widget geo
title: Cone against cylinder
view: -6 6 -0.8 7.5
s: r | Radius | 1 | 4 | 0.5 | 3
s: h | Height | 2 | 6 | 0.5 | 5
pt: A = -r, 0 ; -
pt: B = r, 0 ; -
pt: C = r, h ; -
pt: D = -r, h ; -
pt: T = 0, h ; n
pt: M = 0, 0 ; -
poly: A B T ; warm
seg: A B
seg: B C ; dim
seg: C D ; dim
seg: D A ; dim
seg: A T ; sec
seg: T B ; sec
seg: M T ; dim
read: Cylinder {pi * r^2 * h:1}, cone <b>{pi * r^2 * h / 3:1}</b>
caption: This is a side view. The cone is a third of the can, not half as the flat picture suggests.
:::

:::example
title: A square pyramid has base side 6 and slant length 5 up the middle of a face. Find its volume.

1. The height, half the base (3) and the slant length make a right triangle.
   why: The height is not the slant.
   uses: []

2. $h = \sqrt{25 - 9} = 4$.
   why: Pythagorean theorem.
   uses: []

3. $\tfrac{1}{3} \times 36 \times 4 =$ **48**.
   why: A third of base times height.
   uses: [geo-prismvol]
:::

:::practice
q: A cone has radius 3 and height 7. Volume?
answer: $\tfrac{1}{3} \times 9\pi \times 7 =$ **$21\pi$**.
:::

:::problems
q: Pyramid base area 30, height 5.
answer: **50**.

q: Square pyramid side 3, height 4.
answer: **12**.

q: Cone radius 6, height 5.
answer: **$60\pi$**.

q: A pyramid of volume 40 has base area 24. Height?
answer: **5**.

q: A cone of volume $12\pi$ has radius 3. Height?
answer: **4**.

q: Cone diameter 10, height 12.
answer: **$100\pi$**.
:::
