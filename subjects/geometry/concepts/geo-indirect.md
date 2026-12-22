---
id: geo-indirect
title: Measuring things you cannot reach
prereqs: [geo-simtests]
big: Similar triangles let you find a huge height or distance from small ones you can measure.
recap: Set up two similar triangles, one you can measure and one containing the unknown. Match sides in a proportion. Sun shadows at the same moment give similar triangles.
check:
  q: A 2 m stick casts a 3 m shadow. A tree casts a 12 m shadow at the same time. How tall is the tree?
  options: ["18 m", "11 m", "6 m", "8 m"]
  answer: 3
  why: Height to shadow is 2 to 3 for both, so the tree is 12 × 2/3 = 8 m.
---

## Shadows

The sun's rays arrive parallel. So a stick and a tree, with their shadows, make similar right triangles.

:::widget geo
title: Stick and tree
view: -1 17 -1 10
s: s | Shadow of a 2 m stick | 1.5 | 4 | 0.5 | 3
let: h = 12 * 2 / s
pt: A = 0, 0 ; -
pt: B = s, 0 ; -
pt: C = 0, 2 ; -
pt: D = 4.5, 0 ; -
pt: E = 16.5, 0 ; -
pt: F = 4.5, min(h, 16) ; -
poly: A B C
poly: D E F ; warm
seg: A B
seg: A C ; cv
seg: C B ; dim
seg: D E
seg: D F ; sec
seg: F E ; dim
right: C A B
right: F D E
read: Tree = 12 × 2 ÷ {s} = <b>{h:1} m</b>
caption: A short stick shadow means a high sun, so the same 12 m shadow comes from a taller tree.
:::

## A mirror works too

Lay a mirror on the ground and step back until you see the treetop. Light bounces off at the same angle it arrives, giving two similar triangles.

:::example
title: A mirror lies 20 m from a building. You stand 2 m from the mirror, eyes 1.6 m high, and see the roof. How tall is the building?

1. The two triangles are similar by AA.
   why: Right angles, and equal bounce angles.
   uses: [geo-simtests]

2. $\dfrac{h}{20} = \dfrac{1.6}{2}$.
   why: Height over ground distance matches.
   uses: []

3. **h = 16 m**.
   why: $0.8 \times 20 = 16$.
   uses: []
:::

:::practice
q: A 6 ft person casts a 4 ft shadow. A pole casts a 30 ft shadow. How tall is the pole?
answer: $30 \times \dfrac{6}{4} =$ **45 ft**.
:::

:::problems
q: A 1 m stick, shadow 2 m. Building shadow 40 m. Height?
answer: **20 m**.

q: A 3 m post, shadow 2 m. Tower shadow 18 m. Height?
answer: **27 m**.

q: A 15 m tree, shadow 10 m. Shadow of a 1.5 m child?
answer: **1 m**.

q: A map uses 1 cm for 5 km. Two towns are 7 cm apart. Real distance?
answer: **35 km**.

q: Mirror 10 m from a wall, you 2 m from it, eyes at 1.5 m. Wall height?
answer: **7.5 m**.

q: Why must the shadows be measured at the same time?
answer: The **sun angle** must be the same.
:::
