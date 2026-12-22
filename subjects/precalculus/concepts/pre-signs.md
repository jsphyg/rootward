---
id: pre-signs
title: Signs in the four quadrants
prereqs: [pre-unit]
big: Where the point sits on the circle decides whether sine and cosine are positive or negative.
recap: Cosine is the across distance, so it is positive on the right and negative on the left. Sine is the up distance, so it is positive above and negative below. Tangent is sine divided by cosine, so it is positive when the two signs match.
check:
  q: The cosine of an angle is negative and its sine is positive. In which quadrant is it?
  options: ["II", "I", "III", "IV"]
  answer: 0
  why: Negative cosine means left. Positive sine means up. Up and to the left is Quadrant II.
---

## Left or right, up or down

You do not need a rule to remember here. You need the picture.

- **Cosine is across.** Right of center it is positive. Left of center it is negative.
- **Sine is up.** Above center it is positive. Below center it is negative.

:::widget circle
mode: signs
start: 120
caption: The lit quarter is where the point is now. Orange is the cosine and green is the sine.
:::

| Quadrant | Where | cos | sin | tan |
|---|---|---|---|---|
| I | right, up | + | + | + |
| II | left, up | − | + | − |
| III | left, down | − | − | + |
| IV | right, down | + | − | − |

*Notice: each quadrant after the first has exactly one positive entry.*

## And tangent?

Tangent is sine divided by cosine. When you divide two numbers with the same sign, the answer is positive. When the signs differ, it is negative. So tangent is positive in I and III, and negative in II and IV.

**A memory trick**, if you like them: going around from Quadrant I, the positive ones are **A**ll, **S**ine, **T**angent, **C**osine. People remember it as "All Students Take Calculus".

## Using signs as clues

Suppose someone tells you $\sin\theta = -0.4$. Then the point is below center, so $\theta$ is in Quadrant III or IV. If they add that $\cos\theta$ is positive, it must be IV.

One value never fixes the angle. **Two signs always fix the quadrant.**

## On the axes

At 0°, 90°, 180° and 270° the point sits on an axis. There, one of the two values is 0. Zero is neither positive nor negative, and those angles are in no quadrant.

:::example
title: $\cos\theta = -\tfrac{3}{5}$ and $\theta$ is in Quadrant III. Find $\sin\theta$ and $\tan\theta$.

1. The point is 0.6 to the left and some distance down. Its distance from the center is 1.
   why: Every point of the unit circle is 1 away from the center.
   uses: [pre-unit]

2. The down distance is $\sqrt{1 - 0.6^2} = \sqrt{0.64} = 0.8$.
   why: The across distance, the down distance and the radius make a right triangle.
   uses: []

3. In Quadrant III the point is below center, so $\sin\theta = -\dfrac{4}{5}$.
   why: The root gives only the size. The quadrant gives the sign.
   uses: []

4. $\tan\theta = \dfrac{-4/5}{-3/5} = \dfrac{4}{3}$.
   why: Two negatives divide to a positive. That matches the table for Quadrant III.
   uses: [pre-unit]
:::

:::practice
q: $\sin\theta < 0$ and $\tan\theta < 0$. Which quadrant is it?
answer: Sine is negative in III and IV. Tangent is negative in II and IV. Both together: **Quadrant IV**.
:::

:::problems
q: Is $\sin 130°$ positive or negative?
answer: Quadrant II, above center: **positive**.

q: Is $\cos 130°$ positive or negative?
answer: Quadrant II, on the left: **negative**.

q: Is $\tan 130°$ positive or negative?
answer: Positive divided by negative: **negative**.

q: Is $\tan 250°$ positive or negative?
answer: Quadrant III, both negative: **positive**.

q: Is $\cos\tfrac{11\pi}{6}$ positive or negative?
answer: That is 330°, Quadrant IV, on the right: **positive**.

q: Is $\sin(-40°)$ positive or negative?
answer: Clockwise 40° is below center: **negative**.

q: Is $\cos 3$ positive or negative? (That is 3 radians.)
answer: 3 radians is a little less than $\pi$, so it is in Quadrant II, on the left: **negative**.

q: $\cos\theta > 0$ and $\sin\theta < 0$. Which quadrant?
answer: Right and down: **IV**.

q: $\tan\theta > 0$ and $\cos\theta < 0$. Which quadrant?
answer: Tangent positive means I or III. On the left means **III**.

q: $\sin\theta = \tfrac{5}{13}$ and $\theta$ is in Quadrant II. Find $\cos\theta$.
answer: $\sqrt{1 - \tfrac{25}{169}} = \tfrac{12}{13}$, and it is on the left: **$-\tfrac{12}{13}$**.

q: $\cos\theta = 0.8$ and $\theta$ is in Quadrant IV. Find $\tan\theta$.
answer: $\sin\theta = -0.6$. $\tan\theta = \dfrac{-0.6}{0.8} =$ **$-0.75$**.

q: An angle has a cosine of 0. What can its sine be?
answer: The point is at the very top or the very bottom: **1 or $-1$**.
:::
