---
id: pre-arctan
title: Arctangent
prereqs: [pre-arcsin, pre-tangraph]
big: Arctangent takes any slope at all and gives back the angle, between straight down and straight up.
recap: $\tan^{-1}x$ (arctangent) gives the angle between $-\tfrac{\pi}{2}$ and $\tfrac{\pi}{2}$ whose tangent is $x$. Any number may go in. As $x$ grows without limit, the angle gets close to $\tfrac{\pi}{2}$ but never reaches it.
check:
  q: What is $\tan^{-1}(-1)$?
  options: ["$-\tfrac{\pi}{4}$", "$\tfrac{3\pi}{4}$", "$-\tfrac{\pi}{2}$", "$-1$"]
  answer: 0
  why: Between $-\tfrac{\pi}{2}$ and $\tfrac{\pi}{2}$, the angle with slope −1 is $-\tfrac{\pi}{4}$. $\tfrac{3\pi}{4}$ has the same tangent but is outside the agreed range.
---

## From slope to angle

A road sign says the road climbs 1 for every 8. What angle is that? You know a slope and want an angle. That is arctangent.

$$\tan^{-1}\left(\frac{1}{8}\right) \approx 7.1°$$

## The agreed piece

Tangent repeats every $\pi$, so again we choose one piece. The natural choice is the one through the origin, between two walls: from $-\tfrac{\pi}{2}$ to $\tfrac{\pi}{2}$. On it the tangent is always rising and reaches every number exactly once.

The ends are *not* included. At $\tfrac{\pi}{2}$ the tangent has no value.

:::widget graph
title: The arctangent curve
x: -10 10
y: -2 2
fn: atan(x) ; cv
fn: pi / 2 ; dim
fn: 0 - pi / 2 ; dim
s: a | Slope x | -9 | 9 | 0.5 | 1
dot: a, atan(a)
read: tan⁻¹({a}) = <b>{atan(a):3}</b> radians, or {atan(a) * 180 / pi:1}°
caption: The gray lines are at ±π/2. The curve gets closer and closer to them. No slope, however steep, is quite vertical.
:::

## The shape

- **Any number can go in.** Slopes have no limit.
- **Only angles between $-\tfrac{\pi}{2}$ and $\tfrac{\pi}{2}$ come out.**
- It has two **level** asymptotes. When you undo a function, its picture is reflected in the diagonal. The upright walls of the tangent become level lines.
- It is always rising, and it is an odd function: $\tan^{-1}(-x) = -\tan^{-1}x$.

| $x$ | 0 | 1 | 10 | 100 | 1000 |
|---|---|---|---|---|---|
| $\tan^{-1}x$ | 0° | 45° | 84.3° | 89.4° | 89.94° |

*Notice: at first the angle grows quickly. Then huge jumps in slope hardly change it.*

## The one thing it cannot see

A slope does not say which way you are going. The points $(1, 1)$ and $(-1, -1)$ lie on the same line through the origin, so both give $\frac{y}{x} = 1$. Arctangent says 45° for both. But the second is at 225°.

So if a point is **left** of the y-axis, add a half turn to the calculator's answer. Always sketch the point.

:::example
title: Find the direction of the point $(-3, 4)$, as an angle from 0° to 360°.

1. $\dfrac{y}{x} = \dfrac{4}{-3} \approx -1.333$, and $\tan^{-1}(-1.333) \approx -53.1°$.
   why: Tangent is up over across.
   uses: [pre-tangraph]

2. That angle points down and to the right, but the point is up and to the left.
   why: The button's answers are all on the right side.
   uses: [pre-arcsin]

3. Add a half turn: $-53.1 + 180 = 126.9$ degrees.
   why: The opposite direction has the same slope.
   uses: []

4. The direction is **about 126.9°**.
   why: It is in Quadrant II, where the point is.
   uses: []
:::

:::practice
q: Find $\tan^{-1}(\sqrt{3})$ exactly.
answer: **$\tfrac{\pi}{3}$**, because $\tan\tfrac{\pi}{3} = \sqrt{3}$.
:::

:::problems
q: Find $\tan^{-1}(0)$.
answer: **0**

q: Find $\tan^{-1}(1)$.
answer: **$\tfrac{\pi}{4}$**

q: Find $\tan^{-1}\left(\tfrac{\sqrt{3}}{3}\right)$.
answer: **$\tfrac{\pi}{6}$**

q: Find $\tan^{-1}(-\sqrt{3})$.
answer: **$-\tfrac{\pi}{3}$**

q: Find $\tan^{-1}(5)$ in degrees.
answer: **About 78.7°**

q: Can $\tan^{-1}x$ equal 2 radians?
answer: Its answers stay below $\tfrac{\pi}{2} \approx 1.57$. **No.**

q: Find $\tan(\tan^{-1}(17))$.
answer: **17**

q: Find $\tan^{-1}\left(\tan\tfrac{5\pi}{4}\right)$.
answer: The tangent is 1, and the agreed angle is **$\tfrac{\pi}{4}$**.

q: Find $\tan^{-1}\left(\tan\tfrac{2\pi}{3}\right)$.
answer: The tangent is $-\sqrt{3}$: **$-\tfrac{\pi}{3}$**.

q: Find the direction of $(-2, -2)$ from 0° to 360°.
answer: The slope is 1, so the button says 45°. The point is down and left, so add 180: **225°**.

q: Find the direction of $(5, -12)$ from 0° to 360°.
answer: $\tan^{-1}(-2.4) \approx -67.4°$. The point is on the right side, so add a full turn: **about 292.6°**.

q: What does $\tan^{-1}x$ get close to as $x$ becomes hugely negative?
answer: **$-\tfrac{\pi}{2}$**

q: A camera on the ground is 50 meters from a rocket's launch pad. The rocket is $h$ meters up. Write the camera's angle.
answer: Opposite $h$, adjacent 50: **$\tan^{-1}\left(\tfrac{h}{50}\right)$**.
:::
