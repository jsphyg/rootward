---
id: pre-param
title: Parametric equations
prereqs: [algebra:alg-function]
big: Parametric equations describe a path by saying where you are at each moment.
recap: One rule gives $x$ from the time $t$, and a second rule gives $y$ from the same $t$. Put in values of $t$ and plot the points in order. The path has a direction and a speed, which an ordinary graph cannot show.
check:
  q: A point moves by $x = 3t$ and $y = t^2$. Where is it at $t = 2$?
  options: ["$(6, 4)$", "$(3, 4)$", "$(2, 4)$", "$(6, 2)$"]
  answer: 0
  why: Put t = 2 into both rules: x = 6 and y = 4. The time itself is not one of the coordinates.
---

## When were you there?

A map with a line on it shows *where* you walked. It does not show *when* you were at each place, or which end you started from.

To say more, give your position at each moment. Let $t$ be the time.

| $t$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $x = 2t$ | 0 | 2 | 4 | 6 |
| $y = 1 + t$ | 1 | 2 | 3 | 4 |

Two rules, one clock. They are called {{parametric|parametric equations}}, and $t$ is the {{parameter|parameter}}.

:::widget trace
kind: line
caption: Slide the time. The dashed lines show x and y separately. The dot is where they meet.
:::

## Why have two rules?

An ordinary function gives one $y$ for each $x$. So its graph can never go back over itself. A circle, a loop or a figure eight cannot be the graph of $y = f(x)$.

With a clock, anything goes. You can move right, stop, go back and cross your own path. Each *moment* still has only one position, and that is all a function needs.

It also splits a hard motion into two easy ones. A thrown ball moves sideways at a steady speed, while its height goes up and down. Each rule alone is simple.

## Drawing the path

1. Make a table with $t$, $x$ and $y$.
2. Plot each $(x, y)$. The $t$ does **not** go on the graph.
3. Join the points in the order of $t$, and mark an arrow to show the direction.

## Same path, different trip

$x = t,\ y = t^2$ and $x = 3t,\ y = 9t^2$ both run along the parabola $y = x^2$. But the second moves three times as fast. One path can be traveled in many ways.

## A line between two points

To go from $(x_1, y_1)$ to $(x_2, y_2)$ while $t$ goes from 0 to 1:

$$x = x_1 + (x_2 - x_1)t \qquad y = y_1 + (y_2 - y_1)t$$

At $t = 0$ you are at the start. At $t = 1$ you are at the end. At $t = \tfrac{1}{2}$ you are halfway. Every animation program moves things in this way.

:::example
title: Plot the path $x = t^2 - 4$, $y = t$ for $t$ from $-3$ to 3, and say where it crosses the y-axis.

1. At $t = -3, -2, -1, 0, 1, 2, 3$, $x$ is $5, 0, -3, -4, -3, 0, 5$.
   why: Square each and take away 4.
   uses: [algebra:alg-function]

2. The $y$ values are just $-3, -2, -1, 0, 1, 2, 3$.
   why: $y$ equals $t$.
   uses: []

3. The points make a parabola lying on its side, drawn from bottom to top.
   why: The height grows steadily while $x$ comes in to $-4$ and goes out again.
   uses: []

4. It crosses the y-axis where $x = 0$: $t = \pm 2$, at **$(0, -2)$ and $(0, 2)$**.
   why: Two points with the same $x$. No ordinary function $y = f(x)$ could do that.
   uses: [algebra:alg-function]
:::

:::practice
q: A path is $x = 5 - t$, $y = 2t + 1$. Where is it at $t = 0$ and $t = 3$?
answer: At 0: **$(5, 1)$**. At 3: **$(2, 7)$**.
:::

:::problems
q: $x = 4t$, $y = t + 2$. Find the point at $t = 1$.
answer: **$(4, 3)$**

q: $x = t^2$, $y = t^3$. Find the point at $t = -2$.
answer: **$(4, -8)$**

q: $x = 3\cos t$, $y = 3\sin t$. Find the point at $t = \tfrac{\pi}{2}$.
answer: **$(0, 3)$**

q: $x = 2t - 6$, $y = t$. When does the path cross the y-axis?
answer: $2t - 6 = 0$ at **$t = 3$**.

q: For the same path, at which point does it cross?
answer: **$(0, 3)$**

q: $x = t$, $y = 5 - t^2$. When is the point at its highest?
answer: At **$t = 0$**, at the point $(0, 5)$.

q: Write equations to go from $(1, 2)$ to $(7, 5)$ as $t$ goes from 0 to 1.
answer: **$x = 1 + 6t$** and **$y = 2 + 3t$**.

q: Where is that point at $t = \tfrac{1}{3}$?
answer: **$(3, 3)$**

q: $x = t^2$, $y = t^2 + 1$ for every $t$. Does the path cover the whole line $y = x + 1$?
answer: $x$ is never negative. **No**, only the part with $x \ge 0$, and it goes over that part twice.

q: Two toy cars move by $x = t, y = 2t$ and $x = 6 - t, y = t + 3$. Do they crash?
answer: $x$ matches when $t = 6 - t$, so $t = 3$. Then both have $y = 6$. **Yes**, at $t = 3$, at $(3, 6)$.

q: Two paths cross on the page. Does that mean the two objects crash?
answer: **No.** They crash only if they are at the crossing at the *same time*.

q: $x = 10t$, $y = 4$. Describe the motion.
answer: **It moves right along the level line $y = 4$, at 10 units for each unit of time.**
:::
