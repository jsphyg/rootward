---
id: pre-polgraph
title: Polar graphs
prereqs: [pre-polconv]
big: To graph a polar equation, swing around the circle and let the formula tell you how far out to go.
recap: Make a table of angles and distances. At each angle, go out by $r$, or backwards if $r$ is negative. Join the points in order. $r = a\cos\theta$ and $r = a\sin\theta$ are circles through the origin with diameter $|a|$.
check:
  q: What is the graph of $r = 4\cos\theta$?
  options: ["A circle of radius 4 around the origin", "A circle with diameter 4, touching the origin", "A wave with amplitude 4", "A straight line"]
  answer: 1
  why: At 0° it is 4 out, and at 90° it is back at the origin. It makes a circle from (0, 0) to (4, 0). A circle around the origin would need the same r at every angle.
---

## A graph that spins

On an ordinary graph, you walk along the x-axis and the formula says how *high* to go. On a polar graph, you turn around on the spot, and the formula says how *far out* to go.

Think of a lighthouse beam sweeping around. At each angle, put a mark on the beam at distance $r$.

:::widget polar
mode: curve
kind: circle
caption: The formula is r = 4 cos θ. Sweep slowly. Past 90° the distance is negative, so the mark is drawn behind you.
:::

## By hand

Take $r = 4\cos\theta$.

| $\theta$ | 0° | 30° | 45° | 60° | 90° | 120° | 180° |
|---|---|---|---|---|---|---|---|
| $r$ | 4 | 3.46 | 2.83 | 2 | 0 | $-2$ | $-4$ |

*Notice: at 120° you face up and left, but walk 2 backwards, so you land down and right.*

By 180° you have drawn the whole circle. From 180° to 360° you draw the same circle again. That often happens in polar graphs.

## Circles through the origin

- $r = a\cos\theta$: a circle of diameter $|a|$ sitting on the **x-axis**, touching the origin.
- $r = a\sin\theta$: the same, sitting on the **y-axis**.

**Why a circle?** Change it to x and y. $r = 4\cos\theta$ became $(x - 2)^2 + y^2 = 4$ in the last lesson.

## Spirals

Let $r$ grow with the angle: $r = \theta$, with $\theta$ in radians. Each turn takes you $2\pi$ farther out. You get a spiral, like a coil of rope.

:::widget polar
mode: curve
kind: spiral
caption: The formula is r = θ/3. The gap between one turn and the next is always the same.
:::

## Symmetry saves work

- If replacing $\theta$ by $-\theta$ changes nothing, the top and bottom halves match. Anything built from $\cos\theta$ alone is like this.
- If replacing $\theta$ by $180° - \theta$ changes nothing, the left and right halves match. Anything built from $\sin\theta$ alone is like this.

So you may need to plot only half.

:::example
title: Sketch $r = 6\sin\theta$ from a short table, and find its top point in x and y.

1. At 0°, $r = 0$. At 30°, $r = 3$. At 90°, $r = 6$. At 150°, $r = 3$. At 180°, $r = 0$.
   why: These easy angles show the shape.
   uses: []

2. The points leave the origin, rise to 6 straight up, and come back.
   why: Join them in order of the angle.
   uses: [pre-polconv]

3. It is a circle of diameter 6 sitting on the origin.
   why: It has the form $r = a\sin\theta$.
   uses: []

4. The top is the polar point $(6, 90°)$, which is **$(0, 6)$** in x and y.
   why: $6\cos 90° = 0$ and $6\sin 90° = 6$.
   uses: [pre-polconv]
:::

:::practice
q: Where is the graph of $r = 2 + \sin\theta$ farthest from the origin?
answer: The sine is biggest at 90°. There $r = 3$, straight up, at **$(0, 3)$**.
:::

:::problems
q: For $r = 5\sin\theta$, find $r$ at 90°.
answer: **5**

q: For $r = 5\sin\theta$, find $r$ at 270°.
answer: $5 \times (-1) =$ **$-5$**. That is the same place as the point at 90°.

q: For $r = 3 - 2\cos\theta$, find $r$ at 0° and at 180°.
answer: **1 and 5**

q: What is the shape of $r = 9$?
answer: **A circle of radius 9 around the origin**

q: What is the diameter of the circle $r = 10\cos\theta$?
answer: **10**

q: Where is its center, in x and y?
answer: Halfway along the diameter: **$(5, 0)$**.

q: Where is the center of $r = -8\sin\theta$?
answer: The minus sign puts it below: **$(0, -4)$**.

q: At which angles from 0° to 360° does $r = 1 + \cos\theta$ reach the origin?
answer: $\cos\theta = -1$: **180°**.

q: At which angles from 0° to 360° does $r = 1 - 2\sin\theta$ reach the origin?
answer: $\sin\theta = \tfrac{1}{2}$: **30° and 150°**.

q: Is $r = 2 + 3\cos\theta$ symmetric top to bottom?
answer: Cosine is the same at $-\theta$. **Yes.**

q: On the spiral $r = \theta$, how far out are you after 3 full turns?
answer: $\theta = 6\pi$, so $r =$ **$6\pi$**, about 18.8.

q: A camera on a pole films a round track. In polar form, with the camera at the origin and at the center of the track, what is the equation of a track of radius 50?
answer: **$r = 50$**
:::
