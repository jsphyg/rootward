---
id: pre-incdec
title: Where a graph rises, falls and turns
prereqs: [pre-average, algebra:alg-interval]
big: Read a graph from left to right and say where it goes up, where it goes down and where it turns.
recap: A function is increasing on an interval if bigger inputs give bigger outputs there, and decreasing if they give smaller outputs. The answer is a stretch of $x$ values, not heights. A turn from up to down is a local maximum. A turn from down to up is a local minimum.
check:
  q: A graph rises from $x = 0$ to $x = 2$, reaches a height of 9, then falls until $x = 6$. Where is the function decreasing?
  options: ["From height 9 down", "From $x = 0$ to $x = 2$", "From $x = 0$ to $x = 6$", "From $x = 2$ to $x = 6$"]
  answer: 3
  why: "Where" means which inputs. The graph falls between $x = 2$ and $x = 6$. The 9 is a height, so it is an output.
---

## A walk over a hill

Imagine walking along a graph from left to right. Some of the time you climb. Some of the time you go down. In between there are tops and bottoms.

Those four things tell most of the story of a graph.

:::widget graph
title: Walk along the curve
x: -3 4
y: -8 8
fn: (x^3 - 1.5 * x^2 - 6 * x) / 1.6 + 1 ; cv
s: a | Where you are, x | -2.6 | 3.6 | 0.1 | -2
dot: a, (a^3 - 1.5 * a^2 - 6 * a) / 1.6 + 1
read: Height: <b>{(a^3 - 1.5 * a^2 - 6 * a) / 1.6 + 1}</b>
caption: Drag from left to right. The height grows until x = −1, shrinks until x = 2, then grows again.
:::

## Increasing and decreasing

- A function is {{increasing|increasing}} on a stretch if a bigger input always gives a bigger output there. You are walking uphill.
- It is {{decreasing|decreasing}} if a bigger input always gives a smaller output. You are walking downhill.

The curve above is increasing for $x < -1$, decreasing for $-1 < x < 2$, and increasing again for $x > 2$.

**The answer is always about $x$.** The question "where?" asks *which inputs*. People often give the heights by mistake. A good habit is to point at the x-axis while you answer.

You can also use [[pre-average|average rate of change]]. If the rate between every two points of a stretch is positive, the function is increasing there.

## Tops and bottoms

A {{local-max|local maximum}} is a point higher than everything close by. A {{local-min|local minimum}} is lower than everything close by. "Local" matters. The top of a small hill is a local maximum, even with a mountain down the road.

The curve above has a local maximum at $x = -1$ and a local minimum at $x = 2$.

If a point is the highest on the *whole* graph, it is also the absolute maximum.

## Why turns matter

Between a rise and a fall there has to be a top. So if you know where a function stops rising and starts falling, you know where its best value is. The highest profit, the lowest cost and the shortest route are all found this way.

On a graph you can only estimate a turn. For parabolas, algebra gives the exact spot. For other curves you need calculus, in the lesson on [[calculus:increasing-decreasing|increasing and decreasing]].

:::example
title: A small shop's profit, in dollars, is $P(x) = -2x^2 + 80x - 300$ when it charges $x$ dollars per item. Where is the profit increasing, and what is the best price?

1. The graph is a parabola that opens down, because the number in front of $x^2$ is negative.
   why: So it rises to one top, then falls.
   uses: []

2. The top is at $x = \dfrac{-80}{2(-2)} = 20$.
   why: The turning point of $ax^2 + bx + c$ is at $-\frac{b}{2a}$.
   uses: []

3. The profit is increasing for $x < 20$ and decreasing for $x > 20$.
   why: The answer is a stretch of prices, not of profits.
   uses: [algebra:alg-interval]

4. At the top, $P(20) = -800 + 1600 - 300 = 500$. The best price is **20 dollars, for a profit of 500 dollars**.
   why: The input is the price. The output is the profit. The question asked for both.
   uses: []
:::

:::practice
q: $f(x) = (x - 3)^2 + 1$. Where is it decreasing, and what kind of point is at $x = 3$?
answer: The parabola opens up with its lowest point at $x = 3$. It is decreasing for **$x < 3$**, and $x = 3$ is a **local minimum**.
:::

:::problems
q: Is $f(x) = 2x + 5$ increasing or decreasing?
answer: **Increasing everywhere.** Its slope is positive.

q: Is $f(x) = 7 - 3x$ increasing or decreasing?
answer: **Decreasing everywhere.** Its slope is negative.

q: Where is $f(x) = x^2$ decreasing?
answer: **For $x < 0$.** It comes down to 0, then climbs.

q: Where is $f(x) = |x - 4|$ increasing?
answer: **For $x > 4$.** The V has its corner at $x = 4$.

q: Is $f(x) = 2^x$ increasing or decreasing?
answer: **Increasing everywhere.** Each step to the right doubles the output.

q: Is $f(x) = \left(\tfrac{1}{3}\right)^x$ increasing or decreasing?
answer: **Decreasing everywhere.** Each step to the right cuts the output to a third.

q: A graph has a top at $(-2, 6)$ and a bottom at $(1, -3)$, and no other turns. On which stretch is it decreasing?
answer: Between the top and the bottom: **$-2 < x < 1$**. The 6 and the $-3$ are heights, so they are not part of the answer.

q: For the same graph, name the local maximum value and where it happens.
answer: The value is **6**, and it happens at **$x = -2$**.

q: The temperature during a day is lowest at 5 a.m. and highest at 3 p.m. When is it increasing?
answer: **From 5 a.m. to 3 p.m.**

q: Find the turning point of $f(x) = -x^2 + 6x + 1$, and say what kind it is.
answer: $x = \dfrac{-6}{2(-1)} = 3$ and $f(3) = -9 + 18 + 1 = 10$. **$(3, 10)$ is a local maximum**, because the parabola opens down.

q: A function goes up from $(0, 0)$ to $(1, 5)$, down to $(2, 0)$, and up to $(3, 9)$. Its average rate of change from 0 to 2 is zero. Is it constant there?
answer: **No.** It climbed to 5 and came back. An average of zero only says that the start and the end are at the same height.

q: Can a function be increasing everywhere and never pass a height of 10?
answer: **Yes.** It can keep rising by smaller and smaller amounts. For example, $10 - \left(\tfrac{1}{2}\right)^x$ always rises and always stays below 10.
:::
