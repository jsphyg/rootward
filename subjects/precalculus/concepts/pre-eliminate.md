---
id: pre-eliminate
title: Back to one equation
prereqs: [pre-param, pre-pythid, algebra:alg-formula]
big: Get rid of the clock, and you are left with the shape of the path.
recap: Solve one rule for $t$ and put it into the other. If the rules contain a sine and a cosine, solve for each and use $\sin^2 t + \cos^2 t = 1$. Then check which part of the shape is really covered.
check:
  q: $x = t + 1$ and $y = t^2$. What is the equation of the path?
  options: ["$y = (x + 1)^2$", "$y = x^2 - 1$", "$y = x^2 + 1$", "$y = (x - 1)^2$"]
  answer: 3
  why: From the first rule, t = x − 1. Put that into the second: y = (x − 1)². The sign flips because you solve for t first.
---

## What shape is it?

$x = 2t$ and $y = 1 + t$. The table looks like a straight line. Is it?

Solve the first rule for the time: $t = \dfrac{x}{2}$. Put that into the second:

$$y = 1 + \frac{x}{2}$$

Yes, it is a line with slope $\tfrac{1}{2}$. This is called **eliminating the parameter**. The time is gone and only the shape is left.

## Way one: solve and substitute

Pick the rule that is easier to solve for $t$. Then put the result into the other one. It works well when one of the rules is simple.

## Way two: use the identity

For $x = 3\cos t$ and $y = 3\sin t$, solving for $t$ would be ugly. Do this instead:

$$\cos t = \frac{x}{3} \qquad \sin t = \frac{y}{3}$$

You know that $\cos^2 t + \sin^2 t = 1$. So

$$\frac{x^2}{9} + \frac{y^2}{9} = 1 \quad\text{or}\quad x^2 + y^2 = 9$$

It is a circle of radius 3. **When you see a sine and a cosine, think of the Pythagorean identity.**

## What gets lost

Taking away the clock loses three things: the direction, the speed, and sometimes *which part* of the curve is used.

Take $x = \sqrt{t}$, $y = t$. Eliminating gives $y = x^2$. But $x = \sqrt{t}$ is never negative. So the path is only the right half of the parabola.

**Always ask: which values can $x$ and $y$ really take?** Write that limit next to your answer.

:::example
title: Eliminate the parameter from $x = 2 + 3\cos t$, $y = -1 + 3\sin t$, and name the shape.

1. $\cos t = \dfrac{x - 2}{3}$ and $\sin t = \dfrac{y + 1}{3}$.
   why: Get each trig function alone.
   uses: [algebra:alg-formula]

2. $\left(\dfrac{x - 2}{3}\right)^2 + \left(\dfrac{y + 1}{3}\right)^2 = 1$.
   why: Square both and add. The identity says the total is 1.
   uses: [pre-pythid]

3. Multiply by 9: $(x - 2)^2 + (y + 1)^2 = 9$.
   why: Clear the fractions.
   uses: []

4. It is **a circle with center $(2, -1)$ and radius 3**.
   why: The added numbers move the center. The number in front is the radius.
   uses: [pre-param]
:::

:::practice
q: Eliminate the parameter: $x = 4t$, $y = 8t^2$.
answer: $t = \dfrac{x}{4}$, so $y = 8 \times \dfrac{x^2}{16} =$ **$\dfrac{x^2}{2}$**.
:::

:::problems
q: $x = t$, $y = 3t - 2$
answer: **$y = 3x - 2$**

q: $x = t - 5$, $y = 2t$
answer: $t = x + 5$: **$y = 2x + 10$**.

q: $x = 2t + 1$, $y = 4t^2$
answer: $2t = x - 1$: **$y = (x - 1)^2$**.

q: $x = t^3$, $y = t^6 + 1$
answer: $t^6 = (t^3)^2$: **$y = x^2 + 1$**.

q: $x = \cos t$, $y = \sin t$
answer: **$x^2 + y^2 = 1$**, the unit circle.

q: $x = 5\cos t$, $y = 2\sin t$
answer: **$\dfrac{x^2}{25} + \dfrac{y^2}{4} = 1$**, an ellipse.

q: $x = 1 + \cos t$, $y = \sin t$
answer: **$(x - 1)^2 + y^2 = 1$**

q: $x = \sin t$, $y = \cos^2 t$
answer: $\cos^2 t = 1 - \sin^2 t$: **$y = 1 - x^2$**, for $x$ from $-1$ to 1.

q: $x = \sqrt{t}$, $y = t + 3$. Give the limit on $x$ too.
answer: **$y = x^2 + 3$**, for $x \ge 0$.

q: $x = e^t$, $y = e^{2t}$. Give the limit on $x$ too.
answer: $e^{2t} = (e^t)^2$: **$y = x^2$**, for $x > 0$.

q: $x = \sec t$, $y = \tan t$
answer: Use $\sec^2 t - \tan^2 t = 1$: **$x^2 - y^2 = 1$**, a hyperbola.

q: $x = \cos 2t$, $y = \sin t$. Use $\cos 2t = 1 - 2\sin^2 t$.
answer: **$x = 1 - 2y^2$**, a sideways parabola, for $y$ from $-1$ to 1.
:::
