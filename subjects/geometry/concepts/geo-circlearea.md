---
id: geo-circlearea
title: Area of circles and slices
prereqs: [geo-circumference, geo-arearect]
big: A circle's area is π times the radius squared.
recap: Circle: $A = \pi r^2$. Sector: (angle ÷ 360) × πr².
check:
  q: A circle has a diameter of 12. What is its area?
  options: ["$144\pi$", "$12\pi$", "$24\pi$", "$36\pi$"]
  answer: 3
  why: The radius is 6, and π × 6² = 36π. 144π forgets to halve the diameter.
---

## Cut and restack

Slice a circle like a pizza and lay the slices alternately point up and point down. The result is nearly a parallelogram.

- its height is the radius $r$
- its base is half the rim, $\pi r$

So $A = \pi r \times r = \pi r^2$. Thinner slices make the fit better.

:::widget geo
title: Area and slices
view: -6 6 -4.2 4.2
s: r | Radius | 1 | 3.8 | 0.5 | 3
s: t | Slice angle | 30 | 360 | 30 | 90 | °
pt: O = 0, 0 ; -
circle: O r
sector: O r 0 t
read: Whole circle {pi * r^2:2}, slice <b>{pi * r^2 * t / 360:2}</b>
caption: Doubling the radius makes four times the area.
:::

A {{sector|sector}} takes the same fraction of the area as its angle takes of 360°.

:::example
title: Is one 16 inch pizza more than two 10 inch pizzas?

1. One big: $\pi \times 8^2 = 64\pi$.
   why: Radius is half of 16.
   uses: [geo-circumference]

2. Two small: $2 \times \pi \times 5^2 = 50\pi$.
   why: Radius 5 each.
   uses: []

3. **Yes, the single large one is bigger.**
   why: $64\pi > 50\pi$.
   uses: []
:::

:::practice
q: Radius 6, sector of 60°. Area?
answer: $\tfrac{1}{6} \times 36\pi =$ **$6\pi$**.
:::

:::problems
q: Radius 3.
answer: **$9\pi$**.

q: Radius 10, using 3.14.
answer: **314**.

q: Diameter 8.
answer: **$16\pi$**.

q: Area $49\pi$. Radius?
answer: **7**.

q: Radius 4, sector of 90°.
answer: **$4\pi$**.

q: Ring between radii 3 and 5.
answer: **$16\pi$**.

q: Triple the radius. The area grows by?
answer: **9** times.
:::
