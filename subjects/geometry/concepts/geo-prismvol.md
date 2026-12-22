---
id: geo-prismvol
title: Volume of prisms and cylinders
prereqs: [geo-solids, geo-circlearea]
big: Volume is the area of the base times the height: a stack of identical layers.
recap: Prism or cylinder: V = base area × height. Cylinder: $V = \pi r^2 h$.
check:
  q: A cylinder has radius 2 and height 10. What is its volume?
  options: ["$40\pi$", "$20\pi$", "$400\pi$", "$48\pi$"]
  answer: 0
  why: Base area 4π times height 10. 48π is the surface area.
---

## Layers

{{volume|Volume}} counts unit cubes. A box 4 by 3 has 12 cubes in the bottom layer. With 5 layers that is 60.

$$V = Bh$$

where $B$ is the area of the base. It works for any prism and for cylinders.

:::widget geo
title: Stack the layers
view: -1 11 -0.5 8
s: n | Number of layers | 1 | 6 | 1 | 3
pt: A = 1, 0 ; -
pt: B = 7, 0 ; -
pt: C = 7, n ; -
pt: D = 1, n ; -
pt: E = 3, n + 1.4 ; -
pt: F = 9, n + 1.4 ; -
pt: G = 9, 1.4 ; -
poly: A B C D
poly: D C F E ; warm
poly: B G F C
seg: A B
seg: B C
seg: C D
seg: D A
seg: D E
seg: E F
seg: F C
seg: B G
seg: G F
read: Each layer holds 12 cubes. {n:0} layers hold <b>{12 * n:0}</b>.
caption: The height counts layers of the same base.
:::

**Slanted stacks:** push a pile of coins sideways and its volume does not change. So a leaning prism uses the same rule, with the **perpendicular** height. This is Cavalieri's principle.

Volume is in **cubic** units. One liter is 1000 cubic centimeters.

:::example
title: A can has radius 4 cm and height 12 cm. How many milliliters does it hold?

1. $V = \pi \times 4^2 \times 12 = 192\pi$.
   why: Base area times height.
   uses: [geo-circlearea]

2. $192\pi \approx 603$ cubic cm.
   why: Multiply.
   uses: []

3. **About 603 mL.**
   why: One cubic cm is one mL.
   uses: []
:::

:::practice
q: A triangular prism has base area 6 and length 9. Volume?
answer: **54**.
:::

:::problems
q: Box 4 by 5 by 6.
answer: **120**.

q: Cube of edge 4.
answer: **64**.

q: Cylinder radius 3, height 2.
answer: **$18\pi$**.

q: Box of volume 90, base 3 by 5. Height?
answer: **6**.

q: A tank 50 by 20 by 30 cm. Liters?
answer: $30000 \div 1000 =$ **30**.

q: Cylinder volume $75\pi$, height 3. Radius?
answer: **5**.

q: Cubic feet in a cubic yard?
answer: **27**.
:::
