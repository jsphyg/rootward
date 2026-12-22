---
id: pre-component
title: Splitting a vector into parts
prereqs: [pre-vector, pre-exact]
big: Cosine gives the across part of an arrow, and sine gives the up part.
recap: A vector with length $r$ at angle $\theta$ from the positive x-axis has parts $\langle r\cos\theta, r\sin\theta \rangle$. The signs come out right by themselves if you measure the angle all the way from the positive x-axis.
check:
  q: A vector has length 10 and direction 150°. What is its across part?
  options: ["$5\sqrt{3}$", "$-5\sqrt{3}$", "5", "$-5$"]
  answer: 1
  why: 10 cos 150° = 10 × (−√3/2) = −5√3. It points left, so it is negative. The 5 is the up part, 10 sin 150°.
---

## Pulling a sled

You pull a sled with a rope. You pull with 100 newtons, and the rope slants up at 30°. How much of your pull moves the sled *forward*?

Not all of it. Some of it lifts. The rope's pull is a slanted arrow. Split it into a level piece and an upright piece.

- Forward: $100\cos 30° \approx 86.6$
- Up: $100\sin 30° = 50$

The two pieces are called the {{component|components}} of the pull. Together they do exactly what the single slanted pull does.

## The rule

The arrow is the radius of a circle. Its tip is at angle $\theta$ on a circle of radius $r$. You know that point from the unit circle: it is $r$ times $(\cos\theta, \sin\theta)$.

$$\mathbf{v} = \langle r\cos\theta,\ r\sin\theta \rangle$$

:::widget vec
mode: parts
caption: Set the direction past 90° and watch the orange part turn around. The signs take care of themselves.
:::

## Measure the angle from the right place

The rule works with the angle from the **positive x-axis**, counterclockwise. Real problems often give the angle in another way.

- **"30° below the level, pointing right"** is $-30°$, or 330°.
- **"20° north of west"** starts at west, which is 180°, and turns 20° toward north. That is 160°.
- **A compass bearing** is measured *clockwise from north*. A bearing of 60° is $90° - 60° = 30°$ in our system.

**Draw the arrow first.** Then read the angle from the x-axis. A sketch prevents almost every mistake here.

## Why split at all?

Adding slanted arrows is hard. Adding parts is easy. So the usual plan is: split each arrow, add the parts, then put the answer back together.

It also separates questions. A ball flying through the air moves sideways and up at the same time, and gravity affects only the up part. You can study each on its own.

:::example
title: A plane flies at 400 km/h on a bearing of 120° (that is, 120° clockwise from north). How fast is it moving east, and how fast south?

1. From the positive x-axis (east), the angle is $90° - 120° = -30°$.
   why: Our angles start at east and go counterclockwise. Bearings start at north and go clockwise.
   uses: []

2. East: $400\cos(-30°) = 400 \times \dfrac{\sqrt{3}}{2} \approx 346$.
   why: The across part uses cosine.
   uses: [pre-exact]

3. North: $400\sin(-30°) = 400 \times \left(-\dfrac{1}{2}\right) = -200$.
   why: The up part uses sine. A negative north is a south.
   uses: [pre-exact]

4. It moves **about 346 km/h east and 200 km/h south**.
   why: A bearing of 120° is between east (90°) and south (180°). It fits.
   uses: [pre-vector]
:::

:::practice
q: Find the parts of a vector with length 8 and direction 45°.
answer: $8 \times \tfrac{\sqrt{2}}{2} = 4\sqrt{2}$ for both: **$\langle 4\sqrt{2}, 4\sqrt{2} \rangle$**.
:::

:::problems
q: Length 6, direction 0°. Find the parts.
answer: Straight right: **$\langle 6, 0 \rangle$**.

q: Length 6, direction 90°. Find the parts.
answer: Straight up: **$\langle 0, 6 \rangle$**.

q: Length 10, direction 60°. Find the parts exactly.
answer: **$\langle 5, 5\sqrt{3} \rangle$**

q: Length 12, direction 210°. Find the parts exactly.
answer: $12 \times \left(-\tfrac{\sqrt{3}}{2}\right)$ and $12 \times \left(-\tfrac{1}{2}\right)$: **$\langle -6\sqrt{3}, -6 \rangle$**.

q: Length 20, direction 135°. Find the parts exactly.
answer: **$\langle -10\sqrt{2}, 10\sqrt{2} \rangle$**

q: Length 5, direction 37°. Find the parts to two places.
answer: $5\cos 37° \approx 3.99$ and $5\sin 37° \approx 3.01$: **about $\langle 3.99, 3.01 \rangle$**.

q: What angle from the positive x-axis is "25° north of west"?
answer: West is 180°. Turn back 25° toward north: **155°**.

q: What angle from the positive x-axis is a bearing of 200°?
answer: $90 - 200 = -110$, which is the same as **250°**.

q: You push a lawnmower with 60 newtons along a handle that points 40° below the level. How much of the push is forward?
answer: $60\cos 40° \approx$ **46 newtons**.

q: How much of that push presses the mower into the ground?
answer: $60\sin 40° \approx$ **39 newtons**.

q: A ball is kicked at 25 meters per second, 35° above the level. How fast is it moving upward at first?
answer: $25\sin 35° \approx$ **14.3 meters per second**.

q: At what angle is the across part of an arrow exactly half of its length? Give the angle between 0° and 90°.
answer: $\cos\theta = \tfrac{1}{2}$: **60°**.
:::
