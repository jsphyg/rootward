---
id: pre-coswave
title: The cosine wave
prereqs: [pre-sinewave]
big: The cosine wave is the sine wave with a head start of a quarter turn.
recap: The graph of $y = \cos x$ has the same shape as the sine wave, but it starts at its top. It is 1 at 0, crosses zero at $\tfrac{\pi}{2}$, is $-1$ at $\pi$, crosses zero again at $\tfrac{3\pi}{2}$ and is back to 1 at $2\pi$.
check:
  q: What is the value of $y = \cos x$ at $x = 0$?
  options: ["0", "$-1$", "$\tfrac{\pi}{2}$", "1"]
  answer: 3
  why: At the start, the point is at (1, 0), so the across distance is 1. The sine starts at 0. The cosine starts at the top.
---

## The same wheel, seen from above

The sine wave is the *height* of a point going around a circle. What about its *across* distance?

It starts fully to the right, at 1. A quarter turn later it is at 0. Then it goes left to $-1$, comes back through 0 and ends at 1 again.

:::widget unroll
mode: cos
caption: The orange line on the circle is now the across distance. On the graph it stands up as a height.
:::

| $x$ | 0 | $\tfrac{\pi}{2}$ | $\pi$ | $\tfrac{3\pi}{2}$ | $2\pi$ |
|---|---|---|---|---|---|
| $\cos x$ | 1 | 0 | $-1$ | 0 | 1 |

*Notice the rhythm: top, middle, bottom, middle, top.*

## It is the sine wave, moved

Put the two waves on one picture. They have the same shape, the same height and the same {{period|period}}. The cosine is only a quarter turn ahead.

$$\cos x = \sin\left(x + \frac{\pi}{2}\right)$$

**Why?** Turn the whole circle by a quarter. What was "across" becomes "up".

:::widget graph
title: Slide sine onto cosine
x: -1 7
y: -1.4 1.4
pi: yes
fn: cos(x) ; tan
fn: sin(x + a) ; cv
s: a | Head start | 0 | 3.1 | 0.1 | 0
read: At a head start of about 1.57, which is π/2, the two waves lie on top of each other. You are at <b>{a}</b>.
caption: The dashed green curve is cosine. The teal one is sine with a head start.
:::

So there is really only one wave shape. Which name you use depends on where you start counting.

- Something that starts in the **middle**: use sine.
- Something that starts at the **top**: use cosine.

## Its symmetry

The cosine wave is a mirror image across the y-axis. Turning 40° clockwise or 40° counterclockwise takes you the same distance across. So

$$\cos(-x) = \cos x$$

Cosine is an even function. Sine is odd.

## Together they never stop

When one wave is at its top or bottom, the other is crossing zero. When one is flat, the other is steepest. This is not an accident. In calculus you will see that the *steepness* of the sine wave at each point is exactly the height of the cosine wave there. That is the lesson [[calculus:trig-derivatives|derivatives of trig functions]].

:::example
title: From 0 to $2\pi$, where is $\cos x$ bigger than 0 while $\sin x$ is less than 0?

1. $\cos x > 0$ from 0 to $\dfrac{\pi}{2}$, and again from $\dfrac{3\pi}{2}$ to $2\pi$.
   why: Those are the parts where the cosine wave is above the axis.
   uses: []

2. $\sin x < 0$ from $\pi$ to $2\pi$.
   why: That is the second half of the sine wave.
   uses: [pre-sinewave]

3. Both are true **from $\tfrac{3\pi}{2}$ to $2\pi$**.
   why: That is the overlap. On the circle, it is Quadrant IV: right and down.
   uses: []
:::

:::practice
q: Where, from 0 to $2\pi$, is $\cos x = 0$?
answer: At the top and the bottom of the circle: **$\tfrac{\pi}{2}$ and $\tfrac{3\pi}{2}$**.
:::

:::problems
q: What is $\cos\pi$?
answer: Halfway around: **$-1$**.

q: What is $\cos 2\pi$?
answer: Back at the start: **1**.

q: Where is $\cos x$ at its lowest, from 0 to $2\pi$?
answer: At **$\pi$**.

q: On which stretch from 0 to $2\pi$ is $\cos x$ rising?
answer: From the bottom to the next top: **from $\pi$ to $2\pi$**.

q: $\cos 0.7 \approx 0.765$. What is $\cos(-0.7)$?
answer: Cosine is even: **about 0.765**.

q: What is $\cos(5\pi)$?
answer: Take away $4\pi$ and $\pi$ is left: **$-1$**.

q: Is $\cos 5$ positive or negative?
answer: 5 is between $\tfrac{3\pi}{2} \approx 4.71$ and $2\pi \approx 6.28$: **positive**.

q: Write $\cos x$ as a sine.
answer: **$\sin\left(x + \tfrac{\pi}{2}\right)$**

q: Write $\sin x$ as a cosine.
answer: Sine comes a quarter turn later: **$\cos\left(x - \tfrac{\pi}{2}\right)$**.

q: Where from 0 to $2\pi$ are the two waves at the same height?
answer: Where across equals up, on the 45° line: **$\tfrac{\pi}{4}$ and $\tfrac{5\pi}{4}$**.

q: A pendulum is held at its highest point and let go. Would you use sine or cosine for its position?
answer: **Cosine.** It starts at the far end of its swing, not in the middle.

q: How many times does $\cos x = 0$ happen from 0 to $4\pi$?
answer: Twice each cycle, and there are 2 cycles: **4**.
:::
