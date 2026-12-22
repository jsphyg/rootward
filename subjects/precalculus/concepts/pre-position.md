---
id: pre-position
title: Angles past a full turn
prereqs: [pre-convert]
big: An angle can be bigger than a full turn or negative, and many angles point in the same direction.
recap: Angles start at the positive x-axis. Counterclockwise turns are positive and clockwise turns are negative. Adding or taking away a full turn, 360° or $2\pi$, ends in the same place. Angles that end in the same place are called coterminal.
check:
  q: Which angle ends in the same place as 400°?
  options: ["220°", "40°", "−40°", "140°"]
  answer: 1
  why: Take away one full turn: 400 − 360 = 40. −40° is the mirror image, a clockwise turn. Taking away 180 gives 220, but that is only half a turn, so it points the opposite way.
---

## Spinning past the start

A figure skater spins two and a half times. She has turned 900°. She ends up facing backwards, just as if she had turned only 180°.

So an angle can say more than a direction. It says how much turning happened.

## The agreed starting place

To compare angles, everyone draws them the same way. This is called {{standard-position|standard position}}.

- The corner is at the origin.
- The first arm, the *initial side*, lies along the positive x-axis, pointing right.
- The other arm, the {{terminal-side|terminal side}}, is where you stop.
- **Counterclockwise is positive. Clockwise is negative.**

So 90° points straight up. And $-90°$ points straight down.

:::widget circle
mode: turn
start: 405
step: 45
caption: The orange spiral shows the whole turn. Slide past 360°, then below zero, and watch where the arm ends up.
:::

## Same place, different angles

30°, 390° and $-330°$ all end in the same place. They are {{coterminal|coterminal}}. They differ by full turns.

$$\theta + 360°k \qquad \text{or in radians} \qquad \theta + 2\pi k$$

Here $k$ is any whole number, positive or negative.

**Why it matters.** The sine and cosine depend only on where you *end*. So 390° has the same sine as 30°. That is the reason waves repeat.

## Bringing an angle home

To find the match between 0° and 360°, add or take away 360° until you land there.

- $1000° - 360° - 360° = 280°$.
- $-100° + 360° = 260°$.

In radians, do the same with $2\pi$. Write $2\pi$ with the same bottom number first. For $\dfrac{17\pi}{6}$, use $2\pi = \dfrac{12\pi}{6}$:

$$\frac{17\pi}{6} - \frac{12\pi}{6} = \frac{5\pi}{6}$$

## The four quadrants

The two axes cut the plane into four parts, numbered counterclockwise from the top right. A quarter of a turn takes you through each.

| Quadrant | Degrees | Radians |
|---|---|---|
| I | 0° to 90° | 0 to $\tfrac{\pi}{2}$ |
| II | 90° to 180° | $\tfrac{\pi}{2}$ to $\pi$ |
| III | 180° to 270° | $\pi$ to $\tfrac{3\pi}{2}$ |
| IV | 270° to 360° | $\tfrac{3\pi}{2}$ to $2\pi$ |

:::example
title: In which quadrant does $-\tfrac{11\pi}{4}$ end?

1. A full turn is $2\pi = \dfrac{8\pi}{4}$.
   why: Give it the same bottom number as the angle.
   uses: [pre-convert]

2. $-\dfrac{11\pi}{4} + \dfrac{8\pi}{4} = -\dfrac{3\pi}{4}$. Still negative, so add again.
   why: Keep adding full turns until the angle is between 0 and $2\pi$.
   uses: []

3. $-\dfrac{3\pi}{4} + \dfrac{8\pi}{4} = \dfrac{5\pi}{4}$.
   why: Now it is in the first turn.
   uses: []

4. $\dfrac{5\pi}{4} = 225°$, which is in **Quadrant III**.
   why: 225° is between 180° and 270°.
   uses: [pre-convert]
:::

:::practice
q: Find the angle between 0° and 360° that is coterminal with $-75°$.
answer: $-75 + 360 =$ **285°**.
:::

:::problems
q: In which quadrant is 200°?
answer: Between 180° and 270°: **Quadrant III**.

q: In which quadrant is $\tfrac{2\pi}{3}$?
answer: That is 120°: **Quadrant II**.

q: In which quadrant is $-30°$?
answer: Clockwise 30° from the right: **Quadrant IV**.

q: Find the angle from 0° to 360° coterminal with 500°.
answer: $500 - 360 =$ **140°**.

q: Find the angle from 0° to 360° coterminal with $-200°$.
answer: $-200 + 360 =$ **160°**.

q: Find the angle from 0° to 360° coterminal with 1,170°.
answer: $1170 - 3 \times 360 =$ **90°**.

q: Find the angle from 0 to $2\pi$ coterminal with $\tfrac{7\pi}{3}$.
answer: $\tfrac{7\pi}{3} - \tfrac{6\pi}{3} =$ **$\tfrac{\pi}{3}$**.

q: Find the angle from 0 to $2\pi$ coterminal with $-\tfrac{\pi}{4}$.
answer: $-\tfrac{\pi}{4} + \tfrac{8\pi}{4} =$ **$\tfrac{7\pi}{4}$**.

q: Name one positive and one negative angle coterminal with 50°.
answer: For example **410°** and **$-310°$**.

q: Are 75° and $-285°$ coterminal?
answer: $75 - (-285) = 360$, one full turn apart. **Yes.**

q: Are $\tfrac{\pi}{2}$ and $\tfrac{3\pi}{2}$ coterminal?
answer: They are $\pi$ apart, only half a turn. **No.** They point opposite ways.

q: A wheel turns 5.25 times counterclockwise. Which way does a mark that began on the right point now?
answer: Whole turns do not matter. A quarter turn is left: **straight up**.
:::
