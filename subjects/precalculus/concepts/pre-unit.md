---
id: pre-unit
title: The unit circle
prereqs: [pre-ratios, pre-position]
big: On a circle of radius 1, the point at angle θ has cosine as its x and sine as its y.
recap: The unit circle has radius 1 and its center at the origin. Turn by $\theta$ from the right-hand side and you reach the point $(\cos\theta, \sin\theta)$. Cosine is how far across. Sine is how far up. This gives every angle a sine and a cosine, not only sharp ones.
check:
  q: What are $\cos 180°$ and $\sin 180°$?
  options: ["0 and $-1$", "1 and 0", "0 and 1", "$-1$ and 0"]
  answer: 3
  why: A half turn lands on the far left of the circle, at (−1, 0). Across comes first, so the cosine is −1 and the sine is 0.
---

## Triangles run out of room

In a right triangle, both of the other angles are sharp. So "opposite over hypotenuse" makes no sense for 120°. No right triangle has a 120° angle.

But wheels turn past 90°. So do planets, clock hands and engines. We need sine and cosine for *any* angle. The trick is to move the triangle into a circle.

## The circle of radius 1

Draw a circle with radius 1 around the origin. This is the {{unit-circle|unit circle}}. Turn by a sharp angle $\theta$ from the right-hand side. Mark the point you reach, and drop a line straight down to the x-axis.

You have a right triangle, and its hypotenuse is the radius, 1. So

- $\cos\theta = \dfrac{\text{adjacent}}{1}$, which is just the distance **across**.
- $\sin\theta = \dfrac{\text{opposite}}{1}$, which is just the distance **up**.

The point is $(\cos\theta, \sin\theta)$.

Now the clever part. That sentence never needed the triangle. Every angle, however big, lands on *some* point of the circle. So we use the point as the new meaning:

$$\text{the point at angle } \theta \text{ is } (\cos\theta, \sin\theta)$$

For sharp angles it agrees with the old meaning. For all other angles it carries on.

:::widget circle
mode: point
start: 30
caption: Orange is the cosine, across. Green is the sine, up. Go past 90° and watch the orange line switch to the left side.
:::

## Four easy points

You can read these straight off the circle, with nothing to work out.

| angle | point | cos | sin |
|---|---|---|---|
| 0° | $(1, 0)$ | 1 | 0 |
| 90° | $(0, 1)$ | 0 | 1 |
| 180° | $(-1, 0)$ | $-1$ | 0 |
| 270° | $(0, -1)$ | 0 | $-1$ |

*Notice: the order is alphabetical. Cosine comes before sine, as x comes before y.*

## What you can see at once

- Sine and cosine are never more than 1 or less than $-1$. The circle does not reach any farther.
- They can be negative. Left of center, the cosine is negative. Below center, the sine is.
- One full turn brings you back to the same point. So $\sin(\theta + 360°) = \sin\theta$, and the same for cosine.

## Circles of other sizes

On a circle of radius $r$, everything is $r$ times as big. The point at angle $\theta$ is $(r\cos\theta, r\sin\theta)$.

:::example
title: A Ferris wheel has a radius of 20 meters, and its center is 23 meters above the ground. You are at an angle of 150° from the right-hand side. How high are you?

1. Measured from the center, your height is $20\sin 150°$.
   why: On a circle of radius 20, the up distance is 20 times the sine.
   uses: []

2. The point at 150° on the unit circle is as high as the point at 30°.
   why: They are mirror images, left and right. Both are 30° away from the level line.
   uses: [pre-position]

3. So $\sin 150° = \sin 30° = 0.5$, and the height above the center is 10 meters.
   why: 0.5 of the radius.
   uses: [pre-ratios]

4. Your height is $23 + 10 = 33$, so **33 meters** above the ground.
   why: Add the height of the center.
   uses: []
:::

:::practice
q: Use the circle to find $\cos 270°$ and $\sin 270°$.
answer: Three quarters of a turn lands at the bottom, $(0, -1)$. **$\cos 270° = 0$ and $\sin 270° = -1$**.
:::

:::problems
q: What is $\sin 90°$?
answer: The top of the circle is $(0, 1)$: **1**.

q: What is $\cos 0°$?
answer: The start is $(1, 0)$: **1**.

q: What is $\cos\tfrac{\pi}{2}$?
answer: A quarter turn, $(0, 1)$: **0**.

q: What is $\sin\pi$?
answer: A half turn, $(-1, 0)$: **0**.

q: What is $\cos 360°$?
answer: A full turn is the same as no turn: **1**.

q: What is $\sin 450°$?
answer: $450 - 360 = 90$. The same as $\sin 90°$: **1**.

q: What is $\cos(-90°)$?
answer: A quarter turn clockwise lands at $(0, -1)$: **0**.

q: The point at some angle is $(0.6, 0.8)$. What are the cosine and the sine?
answer: **cos is 0.6 and sin is 0.8**

q: Is $\cos 100°$ positive or negative?
answer: 100° is just past the top, on the left side: **negative**.

q: Is $\sin 200°$ positive or negative?
answer: 200° is below the center: **negative**.

q: A circle has radius 5. Find the point at 180°.
answer: **$(-5, 0)$**

q: Between 0° and 360°, for which angles is $\sin\theta = 0$? Count 0° but not 360°.
answer: The point must be on the x-axis: **0° and 180°**.

q: Can $\cos\theta = 1.5$ for any angle at all?
answer: **No.** The circle reaches only 1 unit across.
:::
