---
id: geo-prismsurf
title: Surface area of boxes and cans
prereqs: [geo-solids, geo-circlearea]
big: Surface area is the total area of the outside, found by adding the areas of the net.
recap: Right prism: 2 × base area + perimeter × height. Cylinder: $2 \pi r^2 + 2 \pi r h$.
check:
  q: What is the surface area of a cube with edge 3?
  options: ["27", "9", "36", "54"]
  answer: 3
  why: Six faces of area 9 make 54. 27 is the volume.
---

## Wrapping paper

{{surface-area|Surface area}} is how much paper would cover a solid with no overlap.

For a right prism, unroll the sides into one long rectangle: its width is the perimeter $P$ of the base.

$$S = 2B + Ph$$

## A can

Two lids and a label. The label unrolls to a rectangle whose width is the circumference.

:::widget geo
title: Unroll the label
view: -1 21 -1 9
s: r | Radius | 0.5 | 2 | 0.5 | 1
s: h | Height | 1 | 4 | 0.5 | 3
pt: A = 0, 0 ; -
pt: B = 2 * pi * r, 0 ; -
pt: C = 2 * pi * r, h ; -
pt: D = 0, h ; -
pt: P = r, h + r ; -
pt: Q = r, -0.01 ; -
poly: A B C D ; warm
seg: A B
seg: B C
seg: C D
seg: D A
circle: P r
read: Lids 2 × {pi * r^2:2}, label {2 * pi * r:2} × {h} = {2 * pi * r * h:2}, total <b>{2 * pi * r^2 + 2 * pi * r * h:2}</b>
caption: One lid is shown. The label is as wide as the lid's rim.
:::

$$S = 2\pi r^2 + 2\pi r h$$

:::example
title: Find the surface area of a box 5 by 3 by 2.

1. Three kinds of face: 15, 10 and 6.
   why: Opposite faces match.
   uses: [geo-arearect]

2. $2 \times (15 + 10 + 6) =$ **62**.
   why: Two of each.
   uses: []
:::

:::practice
q: A cylinder has radius 3 and height 5. Surface area?
answer: $18\pi + 30\pi =$ **$48\pi$**.
:::

:::problems
q: Cube with edge 5.
answer: **150**.

q: Box 2 by 3 by 4.
answer: **52**.

q: Cylinder radius 1, height 1.
answer: **$4\pi$**.

q: Label only: radius 4, height 10.
answer: **$80\pi$**.

q: A triangular prism: base a 3, 4, 5 triangle, length 10.
answer: $2 \times 6 + 12 \times 10 =$ **132**.

q: A cube has surface area 96. Edge?
answer: **4**.

q: An open box (no lid) 4 by 4 by 2.
answer: $16 + 32 =$ **48**.
:::
