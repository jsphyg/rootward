---
id: pre-tangraph
title: The tangent graph
prereqs: [pre-tan, pre-sinewave, algebra:alg-asym]
big: The tangent graph climbs from minus infinity to plus infinity, over and over, with a gap between each climb.
recap: The graph of $y = \tan x$ crosses zero at $0, \pi, 2\pi$ and so on. It has a vertical asymptote wherever $\cos x = 0$, at $\pm\tfrac{\pi}{2}, \pm\tfrac{3\pi}{2}$ and so on. It repeats every $\pi$, and it is always rising.
check:
  q: What is the period of $y = \tan x$?
  options: ["$2\pi$", "$\pi$", "$\tfrac{\pi}{2}$", "It never repeats"]
  answer: 1
  why: Tangent is the slope of the arm, and the arm lies along the same line after a half turn. A half turn is $\pi$. Sine and cosine need $2\pi$.
---

## A graph with walls

Sine and cosine stay between $-1$ and 1. Tangent does not. It is a slope, and a slope can be as big as you like.

| $x$ | 0 | 0.5 | 1 | 1.5 | 1.55 | 1.57 |
|---|---|---|---|---|---|---|
| $\tan x$ | 0 | 0.55 | 1.56 | 14.1 | 48.1 | 1256 |

*Notice: as x gets close to π/2, about 1.5708, the tangent grows without limit.*

At $\tfrac{\pi}{2}$ the arm is vertical and there is no slope. On the graph this is a wall, a {{asymptote|vertical asymptote}}. The curve runs up beside it and never touches it. On the other side it comes back from far below.

:::widget graph
title: Climb, wall, climb
x: -4.9 4.9
y: -6 6
pi: yes
fn: tan(x) ; cv
vline: pi / 2
vline: 0 - pi / 2
vline: 3 * pi / 2
vline: 0 - 3 * pi / 2
s: a | Angle x | -1.5 | 4.6 | 0.1 | 1
dot: a, tan(a)
read: tan({a}) = <b>{tan(a)}</b>
caption: The dashed lines are the walls. Each piece of the curve is an exact copy of the one before.
:::

## Where things happen

- **Zeros:** where $\sin x = 0$. That is $0, \pm\pi, \pm 2\pi$ and so on.
- **Walls:** where $\cos x = 0$. That is $\pm\tfrac{\pi}{2}, \pm\tfrac{3\pi}{2}$ and so on.

**Why?** $\tan x = \dfrac{\sin x}{\cos x}$. A fraction is 0 when its top is 0, and has no value when its bottom is 0. It is the same reasoning you used for rational graphs in algebra.

## Three things that are different from sine

1. **The period is $\pi$**, not $2\pi$.
2. **There is no amplitude.** The curve has no top.
3. **It is always rising** on each piece. It only looks as if it falls, because it jumps down when it crosses a wall.

It is an odd function, like sine. A half turn around the origin leaves it the same.

## Stretching it

In $y = A\tan(Bx)$, the period is $\dfrac{\pi}{B}$. The walls move too. Find them by setting the inside equal to $\tfrac{\pi}{2}$ and $-\tfrac{\pi}{2}$.

The $A$ makes the curve steeper. At a quarter of the way through a period, tangent is 1, so $A\tan(Bx)$ passes through height $A$ there.

:::example
title: For $y = 2\tan\left(\tfrac{x}{3}\right)$, find the period, the two walls nearest 0 and the value at $x = \tfrac{3\pi}{4}$.

1. The period is $\pi \div \dfrac{1}{3} = 3\pi$.
   why: Tangent's own period is $\pi$, and the slow input stretches it.
   uses: [pre-tan]

2. The walls are where $\dfrac{x}{3} = \pm\dfrac{\pi}{2}$, so at $x = \pm\dfrac{3\pi}{2}$.
   why: The inside has to reach a quarter turn.
   uses: [algebra:alg-asym]

3. They are $3\pi$ apart.
   why: Neighboring walls are always one period apart. This is a good check.
   uses: []

4. At $x = \dfrac{3\pi}{4}$, the inside is $\dfrac{\pi}{4}$, so $y = 2\tan\dfrac{\pi}{4} = 2$. **The value is 2.**
   why: $\tan\frac{\pi}{4} = 1$.
   uses: [pre-tan]
:::

:::practice
q: Find the period of $y = \tan(2x)$ and its first wall to the right of 0.
answer: The period is **$\tfrac{\pi}{2}$**. The wall is where $2x = \tfrac{\pi}{2}$, at **$x = \tfrac{\pi}{4}$**.
:::

:::problems
q: Where does $\tan x$ cross zero from 0 to $2\pi$, counting both ends?
answer: **0, $\pi$, $2\pi$**

q: Where are the walls of $\tan x$ from 0 to $2\pi$?
answer: **$\tfrac{\pi}{2}$ and $\tfrac{3\pi}{2}$**

q: What is $\tan\tfrac{\pi}{4}$?
answer: **1**

q: What is $\tan\left(\tfrac{\pi}{4} + \pi\right)$?
answer: One period later: **1**.

q: Find the period of $y = \tan(5x)$.
answer: **$\tfrac{\pi}{5}$**

q: Find the period of $y = \tan\left(\tfrac{x}{2}\right)$.
answer: **$2\pi$**

q: Find the period of $y = \tan(\pi x)$.
answer: $\dfrac{\pi}{\pi} =$ **1**.

q: Where are the walls of $y = \tan(\pi x)$ nearest to 0?
answer: $\pi x = \pm\tfrac{\pi}{2}$: **$x = \tfrac{1}{2}$ and $x = -\tfrac{1}{2}$**.

q: What is the amplitude of $y = 3\tan x$?
answer: **It has none.** The curve has no highest point.

q: $\tan 1.2 \approx 2.572$. What is $\tan(-1.2)$?
answer: Tangent is odd: **about $-2.572$**.

q: A searchlight 10 meters from a wall turns by an angle $x$ from pointing straight at it. How far along the wall is the spot?
answer: The distance is opposite and the 10 is adjacent: **$10\tan x$**. As $x$ nears a quarter turn, the spot races away.

q: How many times does $\tan x = 3$ happen from 0 to $2\pi$?
answer: Once in each period, and there are two: **2**.
:::
