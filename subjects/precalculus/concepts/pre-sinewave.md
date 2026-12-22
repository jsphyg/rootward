---
id: pre-sinewave
title: The sine wave
prereqs: [pre-unit]
big: Plot the height of a point going around a circle, and you get a wave.
recap: The graph of $y = \sin x$ starts at 0, climbs to 1 at $\tfrac{\pi}{2}$, comes back to 0 at $\pi$, drops to $-1$ at $\tfrac{3\pi}{2}$ and returns to 0 at $2\pi$. Then it repeats. The input $x$ is an angle in radians.
check:
  q: Where does $y = \sin x$ reach its highest value between 0 and $2\pi$?
  options: ["At $x = \pi$", "At $x = \tfrac{\pi}{2}$", "At $x = 0$", "At $x = 1$"]
  answer: 1
  why: The point is highest at the top of the circle, a quarter turn from the start. At 0 and at $\pi$ the height is 0. The number 1 is the height it reaches, not where it happens.
---

## A light on a wheel

Put a small light on the edge of a wheel. Turn the wheel at a steady speed in the dark. From the front you see the light go around. From the *side* you see it go only up and down: fast through the middle, slow at the top and the bottom.

Now write down its height at each moment and draw a graph. You get the sine wave.

:::widget unroll
mode: sin
caption: The orange height on the circle and the orange height on the wave are always the same. Go past one full turn and the wave starts again.
:::

## Five points are enough

You already know the height at each quarter turn.

| $x$ | 0 | $\tfrac{\pi}{2}$ | $\pi$ | $\tfrac{3\pi}{2}$ | $2\pi$ |
|---|---|---|---|---|---|
| $\sin x$ | 0 | 1 | 0 | $-1$ | 0 |

*Notice the rhythm: middle, top, middle, bottom, middle.*

Mark these five points and join them with a smooth curve. Make it round at the top and bottom, not pointed. It is steepest where it crosses the middle.

## The words for a wave

- One full repeat is a {{cycle|cycle}}.
- The length of one cycle along the x-axis is the {{period|period}}. For $\sin x$ it is $2\pi$, about 6.28.
- The outputs run from $-1$ to 1. That is the range.
- You can put in any number at all. The wave goes on forever both ways.

**Why does it repeat every $2\pi$?** Because after one full turn, the point is back at the same place on the circle.

## What the x-axis means now

On the circle, the angle was something you *turned*. On this graph, the angle is a distance along the x-axis. That feels odd at first. Think of unrolling the edge of the circle and laying it flat.

So $x = 2$ means "an angle of 2 radians". No degree signs appear. In graphs of waves, always use radians.

## Its symmetry

The wave to the left of 0 is the wave on the right, turned upside down. That is, $\sin(-x) = -\sin x$. Turning clockwise takes you below center by the same amount. So sine is an [[pre-evenodd|odd function]].

:::example
title: Without a calculator, sketch $y = \sin x$ from 0 to $2\pi$, and use the sketch to say how many answers $\sin x = 0.5$ has there.

1. Plot the five key points: $(0, 0)$, $(\tfrac{\pi}{2}, 1)$, $(\pi, 0)$, $(\tfrac{3\pi}{2}, -1)$, $(2\pi, 0)$.
   why: They come straight from the four easy points of the circle.
   uses: [pre-unit]

2. Join them smoothly.
   why: The height changes gradually as the point moves around.
   uses: []

3. Draw a level line at height 0.5. It crosses the first hump twice: once going up, once going down.
   why: Each crossing is an $x$ whose sine is 0.5.
   uses: []

4. The second half of the wave is below the axis, so there are no more. **There are two answers.**
   why: They are $\tfrac{\pi}{6}$ and $\tfrac{5\pi}{6}$, the two points of the circle at height one half.
   uses: [pre-unit]
:::

:::practice
q: Where, from 0 to $2\pi$, is $\sin x$ negative?
answer: Where the point is below center, in the second half of the turn: **between $\pi$ and $2\pi$**.
:::

:::problems
q: What is the height of the sine wave at $x = \tfrac{3\pi}{2}$?
answer: The bottom of the circle: **$-1$**.

q: Where does the wave cross the x-axis from 0 to $2\pi$, counting both ends?
answer: **0, $\pi$ and $2\pi$**

q: What is the period of $\sin x$?
answer: **$2\pi$**

q: What is the biggest value of $\sin x$? The smallest?
answer: **1 and $-1$**

q: On which stretch from 0 to $2\pi$ is the wave falling?
answer: From the top to the bottom: **from $\tfrac{\pi}{2}$ to $\tfrac{3\pi}{2}$**.

q: What is $\sin\left(\tfrac{\pi}{2} + 2\pi\right)$?
answer: One full turn changes nothing: **1**.

q: $\sin 1.2 \approx 0.932$. What is $\sin(-1.2)$?
answer: Sine is odd: **about $-0.932$**.

q: Is $\sin 4$ positive or negative?
answer: 4 is between $\pi$ and $2\pi$: **negative**.

q: How many full cycles are there from 0 to $10\pi$?
answer: $\dfrac{10\pi}{2\pi} =$ **5**.

q: Name the first three places to the right of 0 where the wave is at its top.
answer: Start at $\tfrac{\pi}{2}$ and add $2\pi$ each time: **$\tfrac{\pi}{2}$, $\tfrac{5\pi}{2}$, $\tfrac{9\pi}{2}$**.

q: How many times does the wave reach height $-1$ from 0 to $6\pi$?
answer: Once each cycle, and there are 3 cycles: **3**.

q: Near which points is the wave steepest: the tops, or where it crosses the axis?
answer: **Where it crosses the axis.** At the top and bottom it is flat for a moment.
:::
