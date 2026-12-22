---
id: pre-paramcurve
title: Going around: circles and ellipses
prereqs: [pre-eliminate, pre-period, algebra:alg-ellipse]
big: Cosine for across and sine for up take you around a circle, and different sizes make an ellipse.
recap: $x = a\cos t$, $y = b\sin t$ goes once around an ellipse as $t$ goes from 0 to $2\pi$, starting at the right and turning counterclockwise. If $a = b$ it is a circle. A number inside changes the speed, and added numbers move the center.
check:
  q: Which equations go around a circle of radius 5 centered at $(0, 0)$?
  options: ["$x = \cos 5t,\ y = \sin 5t$", "$x = 5\cos t,\ y = 5\sin t$", "$x = 5t,\ y = 5t$", "$x = 5 + \cos t,\ y = 5 + \sin t$"]
  answer: 1
  why: The radius goes in front. A 5 inside makes the point go around a circle of radius 1 five times as fast. Adding 5 moves the center to (5, 5).
---

## The hand of a clock, the seat of a wheel

You know that the point at angle $t$ on the unit circle is $(\cos t, \sin t)$. Let $t$ be time, and you have a point that moves around the circle.

Every part of the formula has a job:

$$x = h + a\cos(Bt) \qquad y = k + b\sin(Bt)$$

| part | what it sets |
|---|---|
| $h, k$ | the center |
| $a$ | how far it reaches left and right |
| $b$ | how far it reaches up and down |
| $B$ | the speed: one lap takes $\tfrac{2\pi}{B}$ |

If $a = b$ it is a circle. If not, it is an ellipse.

:::widget trace
kind: ellipse
caption: The point reaches 4 to each side and 2 up and down. The across part is a cosine wave in time, and the up part is a sine wave.
:::

## Start and direction

- $(\cos t, \sin t)$ starts on the **right** and goes **counterclockwise**.
- $(\cos t, -\sin t)$ starts on the right and goes **clockwise**.
- $(\sin t, \cos t)$ starts at the **top** and goes **clockwise**, like a clock hand.

If you are not sure, put in $t = 0$ and then a small $t$. Two points show both the start and the direction.

## A rolling wheel

Put a dot of paint on the edge of a wheel and roll it along the ground. The center moves forward steadily. The dot also goes around. Add the two motions:

$$x = t - \sin t \qquad y = 1 - \cos t$$

:::widget trace
kind: wheel
caption: The path is called a cycloid. The spot stops for an instant each time it touches the ground.
:::

There is no neat way to write this curve as $y = f(x)$. With a clock, it is two short lines. This is where parametric equations are at their best.

:::example
title: A Ferris wheel has a radius of 15 meters and its center is 18 meters up. It turns counterclockwise once every 40 seconds. You start at the bottom. Write your position after $t$ seconds, with $x$ measured from the center.

1. Speed: $B = \dfrac{2\pi}{40} = \dfrac{\pi}{20}$.
   why: One lap must take 40 seconds.
   uses: [pre-period]

2. Height: you start at the bottom, 15 below the center, so $y = 18 - 15\cos\left(\dfrac{\pi}{20}t\right)$.
   why: A negative cosine starts at its lowest point.
   uses: []

3. Across: moving counterclockwise from the bottom, you go to the right first. So $x = 15\sin\left(\dfrac{\pi}{20}t\right)$.
   why: Sine starts at 0 and grows.
   uses: []

4. Check at $t = 10$, a quarter of a lap: $x = 15$ and $y = 18$. You are level with the center, on the right.
   why: One extra point confirms the direction.
   uses: []

5. **$x = 15\sin\left(\tfrac{\pi}{20}t\right)$, $y = 18 - 15\cos\left(\tfrac{\pi}{20}t\right)$**.
   why: Eliminating $t$ gives a circle with center $(0, 18)$ and radius 15.
   uses: [pre-eliminate]
:::

:::practice
q: Write equations for a point that goes counterclockwise around a circle with center $(2, 3)$ and radius 4, starting on the right.
answer: **$x = 2 + 4\cos t$**, **$y = 3 + 4\sin t$**.
:::

:::problems
q: What shape is $x = 6\cos t$, $y = 6\sin t$?
answer: **A circle of radius 6 around the origin**

q: What shape is $x = 3\cos t$, $y = 7\sin t$?
answer: **An ellipse**, 3 to each side and 7 up and down.

q: Where does $x = 3\cos t$, $y = 7\sin t$ start, at $t = 0$?
answer: **$(3, 0)$**

q: How long does one lap of $x = \cos 4t$, $y = \sin 4t$ take?
answer: $\dfrac{2\pi}{4} =$ **$\tfrac{\pi}{2}$**.

q: Which way does $x = \cos t$, $y = -\sin t$ go?
answer: From the right it goes down: **clockwise**.

q: Where does $x = \sin t$, $y = \cos t$ start?
answer: At the top, **$(0, 1)$**.

q: Write a circle of radius 2 around the origin that takes 10 seconds per lap.
answer: $B = \tfrac{\pi}{5}$: **$x = 2\cos\left(\tfrac{\pi}{5}t\right)$**, **$y = 2\sin\left(\tfrac{\pi}{5}t\right)$**.

q: Write equations for the ellipse $\dfrac{x^2}{16} + \dfrac{y^2}{81} = 1$.
answer: $a = 4$ and $b = 9$: **$x = 4\cos t$**, **$y = 9\sin t$**.

q: How much of the circle does $x = \cos t$, $y = \sin t$ cover for $t$ from 0 to $\pi$?
answer: **The top half**

q: The tip of a clock's second hand is 9 cm long. Write its position after $t$ seconds, starting at the top.
answer: $B = \tfrac{2\pi}{60} = \tfrac{\pi}{30}$, clockwise from the top: **$x = 9\sin\left(\tfrac{\pi}{30}t\right)$**, **$y = 9\cos\left(\tfrac{\pi}{30}t\right)$**.

q: For the rolling wheel $x = t - \sin t$, $y = 1 - \cos t$, where is the spot at $t = \pi$?
answer: **$(\pi, 2)$**, at the top of the wheel.

q: Where does that spot next touch the ground after $t = 0$?
answer: $\cos t = 1$ at $t = 2\pi$: at **$x = 2\pi$**, one full edge-length along.
:::
