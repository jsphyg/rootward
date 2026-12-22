---
id: pre-polconv
title: Switching between polar and x, y
prereqs: [pre-polar, pre-arctan]
big: Cosine and sine take you from polar to x and y, and Pythagoras with arctangent takes you back.
recap: From polar: $x = r\cos\theta$ and $y = r\sin\theta$. To polar: $r = \sqrt{x^2 + y^2}$ and $\tan\theta = \dfrac{y}{x}$, with a half turn added if $x$ is negative. The same swaps change whole equations from one form to the other.
check:
  q: What are the x and y of the polar point $(6, 120°)$?
  options: ["$(3, 3\sqrt{3})$", "$(-3\sqrt{3}, 3)$", "$(-3, -3\sqrt{3})$", "$(-3, 3\sqrt{3})$"]
  answer: 3
  why: $x = 6\cos 120° = -3$ and $y = 6\sin 120° = 3\sqrt{3}$. The point is up and to the left. An answer with $3\sqrt{3}$ across has mixed up the sine and the cosine.
---

## The same point in two languages

A radar shows a plane at $(10, 30°)$. The map needs x and y. How do you translate?

Draw the line from the origin to the plane. Its across part and its up part are what you want. You have done this many times now.

$$x = r\cos\theta \qquad y = r\sin\theta$$

So $x = 10\cos 30° \approx 8.66$ and $y = 10\sin 30° = 5$.

It works for negative $r$ too. The signs take care of themselves.

## Going back

$$r = \sqrt{x^2 + y^2} \qquad \tan\theta = \frac{y}{x}$$

There is the usual warning about $\tan^{-1}$. It gives only angles on the right side. **If $x$ is negative, add 180°.** Sketch the point first.

## Changing whole equations

The same swaps turn an equation from one form into the other. Keep these four at hand:

$$x = r\cos\theta \qquad y = r\sin\theta \qquad x^2 + y^2 = r^2 \qquad \frac{y}{x} = \tan\theta$$

**From x and y to polar:** replace every $x$ and $y$, then tidy.

- $x = 5$ becomes $r\cos\theta = 5$, or $r = 5\sec\theta$.
- $x^2 + y^2 = 9$ becomes $r^2 = 9$, or $r = 3$.

**From polar to x and y:** try to make $r^2$, $r\cos\theta$ or $r\sin\theta$ appear. A useful trick is to multiply both sides by $r$.

- $r = 4\cos\theta$. Multiply by $r$: $r^2 = 4r\cos\theta$. So $x^2 + y^2 = 4x$.

That last one is a circle. Completing the square gives $(x - 2)^2 + y^2 = 4$.

:::example
title: Change $r = 6\sin\theta$ to x and y, and say what shape it is.

1. Multiply both sides by $r$: $r^2 = 6r\sin\theta$.
   why: Now both sides are things we can swap.
   uses: []

2. $x^2 + y^2 = 6y$.
   why: $r^2$ is $x^2 + y^2$, and $r\sin\theta$ is $y$.
   uses: [pre-polar]

3. $x^2 + y^2 - 6y + 9 = 9$, so $x^2 + (y - 3)^2 = 9$.
   why: Complete the square in $y$: half of 6 is 3, and 3 squared is 9.
   uses: []

4. It is **a circle with center $(0, 3)$ and radius 3**.
   why: It sits on the origin and reaches up to height 6. That matches $r = 6$ at 90°.
   uses: []
:::

:::practice
q: Write the point $(-2, 2)$ in polar form, with $r$ positive and an angle between 0° and 360°.
answer: $r = \sqrt{8} = 2\sqrt{2}$. The slope is $-1$ and the point is in Quadrant II: 135°. **$(2\sqrt{2}, 135°)$**.
:::

:::problems
q: Change $(4, 90°)$ to x and y.
answer: **$(0, 4)$**

q: Change $(2, 60°)$ to x and y.
answer: **$(1, \sqrt{3})$**

q: Change $(8, 225°)$ to x and y.
answer: **$(-4\sqrt{2}, -4\sqrt{2})$**

q: Change $(-5, 0°)$ to x and y.
answer: **$(-5, 0)$**

q: Change $\left(6, \tfrac{\pi}{6}\right)$ to x and y.
answer: **$(3\sqrt{3}, 3)$**

q: Change $(3, 3)$ to polar, with degrees.
answer: **$(3\sqrt{2}, 45°)$**

q: Change $(0, -7)$ to polar, with $r$ positive.
answer: Straight down: **$(7, 270°)$**.

q: Change $(-\sqrt{3}, -1)$ to polar, with $r$ positive.
answer: $r = 2$, reference angle 30°, Quadrant III: **$(2, 210°)$**.

q: Change $(5, 12)$ to polar, to one decimal place.
answer: $r = 13$ and $\tan^{-1}(2.4) \approx 67.4°$: **about $(13, 67.4°)$**.

q: Change $y = 2$ to polar form.
answer: $r\sin\theta = 2$, so **$r = \dfrac{2}{\sin\theta}$**, which is $2\csc\theta$.

q: Change $r = 5$ to x and y.
answer: Square it: **$x^2 + y^2 = 25$**.

q: Change $r = 2\cos\theta$ to x and y.
answer: Multiply by $r$: **$x^2 + y^2 = 2x$**. It is a circle through the origin with center $(1, 0)$.

q: Change $y = x$ to polar form.
answer: $\tan\theta = 1$: **$\theta = \tfrac{\pi}{4}$**.

q: Change $r = \dfrac{3}{\cos\theta + \sin\theta}$ to x and y.
answer: $r\cos\theta + r\sin\theta = 3$: **$x + y = 3$**, a straight line.
:::
