---
id: pre-basiceq
title: Solving sin x = a
prereqs: [pre-arcsin]
big: A trig equation has a first answer, usually a mirror-image second one, and then endless copies of both.
recap: Use the inverse button for one angle. Find its partner on the circle: for sine it is $\pi - x$, for cosine it is $-x$, and for tangent it is $x + \pi$. Then add $2\pi k$ to each for every whole number $k$ to get all of the answers.
check:
  q: What are all the solutions of $\sin x = \tfrac{1}{2}$ from 0 to $2\pi$?
  options: ["$\tfrac{\pi}{6}$ only", "$\tfrac{\pi}{6}$ and $\tfrac{11\pi}{6}$", "$\tfrac{\pi}{6}$ and $\tfrac{5\pi}{6}$", "$\tfrac{\pi}{6}$ and $\tfrac{7\pi}{6}$"]
  answer: 2
  why: Two points of the circle are at height ½, one on each side. The partner of an angle for sine is $\pi - x$. The angle $\tfrac{11\pi}{6}$ is the partner for cosine, and its sine is −½.
---

## When is the seat at 30 meters?

You are on a Ferris wheel. "When are you 30 meters up?" has more than one answer. You pass that height once going up and once coming down. And if you stay on, you pass it again every time around.

Trig equations are all like this. The inverse button on a calculator gives one answer. **Finding the rest is your job.**

## Finding the pair

Draw the circle.

**Sine is height.** A level line at height $a$ meets the circle in two points. They are mirror images, left and right. If one is at $x$, the other is at $\pi - x$.

**Cosine is across.** An upright line meets the circle in two points, one above and one below. If one is at $x$, the other is at $-x$, which is the same place as $2\pi - x$.

**Tangent is slope.** A line through the center meets the circle at two opposite points. If one is at $x$, the other is at $x + \pi$.

| Equation | first | partner |
|---|---|---|
| $\sin x = a$ | $\sin^{-1}a$ | $\pi - \sin^{-1}a$ |
| $\cos x = a$ | $\cos^{-1}a$ | $-\cos^{-1}a$ |
| $\tan x = a$ | $\tan^{-1}a$ | $\pi + \tan^{-1}a$ |

:::widget graph
title: Count the crossings
x: 0 12.6
y: -1.5 1.5
pi: yes
h: 200
fn: sin(x) ; cv
fn: a ; sec
s: a | Height a | -1.4 | 1.4 | 0.1 | 0.5
dot: asin(a), a
dot: pi - asin(a), a
dot: asin(a) + 2 * pi, a
dot: 3 * pi - asin(a), a
dot: asin(a) + 4 * pi, a
read: sin x = {a}. First: {asin(a)}. Partner: {pi - asin(a)}. Then add 2π ≈ 6.28 to each.
caption: Each full wave crosses the line twice. Above 1 or below −1 there are no crossings at all.
:::

## All of the answers

If the question has no limits, write every answer with a {{general-sol|general solution}}:

$$x = \frac{\pi}{6} + 2\pi k \qquad \text{or} \qquad x = \frac{5\pi}{6} + 2\pi k$$

Here $k$ stands for any whole number, positive, negative or zero. For tangent, one line is enough, because the partner is already half a turn on: $x = \tan^{-1}a + \pi k$.

If the question says "from 0 to $2\pi$", list only those.

## First, get the trig alone

Before anything else, solve for $\sin x$ as if it were a single letter. $2\sin x + 1 = 0$ becomes $\sin x = -\tfrac{1}{2}$.

:::example
title: Solve $5\cos x + 1 = 3$ for $x$ from 0 to $2\pi$, to two decimal places.

1. $5\cos x = 2$, so $\cos x = 0.4$.
   why: Get the cosine alone first.
   uses: []

2. $x = \cos^{-1}(0.4) \approx 1.16$.
   why: The button gives the angle on the upper half of the circle. Use radian mode.
   uses: [pre-arcsin]

3. The partner is $-1.16$. To bring it into range, add $2\pi$: $6.283 - 1.159 \approx 5.12$.
   why: The point directly below has the same across distance.
   uses: []

4. The answers are **$x \approx 1.16$ and $x \approx 5.12$**.
   why: Adding another $2\pi$ to either one leaves the range.
   uses: []

5. Check: $\cos 5.12 \approx 0.40$.
   why: Always test the partner, since that is where slips happen.
   uses: []
:::

:::practice
q: Solve $\cos x = -\tfrac{\sqrt{2}}{2}$ from 0 to $2\pi$.
answer: The button gives $\tfrac{3\pi}{4}$. The partner is $2\pi - \tfrac{3\pi}{4}$. **$\tfrac{3\pi}{4}$ and $\tfrac{5\pi}{4}$**.
:::

:::problems
q: Solve $\sin x = 1$ from 0 to $2\pi$.
answer: Only the top of the circle: **$\tfrac{\pi}{2}$**.

q: Solve $\cos x = \tfrac{1}{2}$ from 0 to $2\pi$.
answer: **$\tfrac{\pi}{3}$ and $\tfrac{5\pi}{3}$**

q: Solve $\tan x = 1$ from 0 to $2\pi$.
answer: **$\tfrac{\pi}{4}$ and $\tfrac{5\pi}{4}$**

q: Solve $\sin x = -\tfrac{\sqrt{3}}{2}$ from 0 to $2\pi$.
answer: Below center with reference $\tfrac{\pi}{3}$: **$\tfrac{4\pi}{3}$ and $\tfrac{5\pi}{3}$**.

q: Solve $2\sin x - \sqrt{2} = 0$ from 0 to $2\pi$.
answer: $\sin x = \tfrac{\sqrt{2}}{2}$: **$\tfrac{\pi}{4}$ and $\tfrac{3\pi}{4}$**.

q: Solve $\cos x = 0$ from 0 to $2\pi$.
answer: **$\tfrac{\pi}{2}$ and $\tfrac{3\pi}{2}$**

q: Solve $3\sin x = 6$.
answer: $\sin x = 2$. **No solution.**

q: Solve $\sin x = 0.7$ from 0° to 360°.
answer: $\sin^{-1}(0.7) \approx 44.4°$, and its partner is $180 - 44.4$: **about 44.4° and 135.6°**.

q: Solve $\tan x = -2$ from 0° to 360°.
answer: The button gives about $-63.4°$. Add 180 once and twice: **about 116.6° and 296.6°**.

q: Give all the solutions of $\sin x = 0$.
answer: Every half turn: **$x = \pi k$**, for every whole number $k$.

q: Give all the solutions of $\cos x = 1$.
answer: **$x = 2\pi k$**, for every whole number $k$.

q: Give all the solutions of $\tan x = \sqrt{3}$.
answer: **$x = \tfrac{\pi}{3} + \pi k$**, for every whole number $k$.

q: Solve $4\cos x + 3 = 2\cos x + 2$ from 0 to $2\pi$.
answer: $2\cos x = -1$, so $\cos x = -\tfrac{1}{2}$: **$\tfrac{2\pi}{3}$ and $\tfrac{4\pi}{3}$**.

q: On a Ferris wheel your height is $h = 22 - 20\cos\left(\tfrac{\pi}{4}t\right)$ meters after $t$ minutes. When are you first at 32 meters?
answer: $\cos\left(\tfrac{\pi}{4}t\right) = -\tfrac{1}{2}$, so $\tfrac{\pi}{4}t = \tfrac{2\pi}{3}$ and $t = \tfrac{8}{3} \approx$ **2.67 minutes**.
:::
