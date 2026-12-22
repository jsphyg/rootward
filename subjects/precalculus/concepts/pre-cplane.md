---
id: pre-cplane
title: The complex plane
prereqs: [pre-polconv, algebra:alg-complex]
big: A complex number is a point on a plane, so it has a length and a direction too.
recap: Draw $a + bi$ as the point $(a, b)$: across for the real part, up for the imaginary part. Its length is $r = \sqrt{a^2 + b^2}$ and its angle is $\theta$. In polar form it is $r(\cos\theta + i\sin\theta)$.
check:
  q: What is the length of $3 - 4i$?
  options: ["$-1$", "7", "$\sqrt{7}$", "5"]
  answer: 3
  why: Square the two parts and add: 9 + 16 = 25, and the root is 5. The i is not squared: only the number in front of it counts. Using 9 − 16 is the usual slip.
---

## A place to put $i$

Real numbers live on a line. There is no room on it for $i$, because no real number squares to $-1$.

So people gave $i$ a line of its own, straight up from zero. Now every {{complex|complex number}} has a place on a flat sheet.

- $3$ is 3 steps right.
- $2i$ is 2 steps up.
- $3 + 2i$ is 3 right and 2 up.

This sheet is the **complex plane**. The level axis is called *real*. The upright one is called *imaginary*.

It is not a trick. Adding complex numbers on this plane works exactly like adding arrows: $(3 + 2i) + (1 + 4i) = 4 + 6i$.

## Length and direction

Once a number is a point, it has a distance from zero and an angle.

$$r = \sqrt{a^2 + b^2} \qquad \tan\theta = \frac{b}{a}$$

- $r$ is called the {{modulus|modulus}}, written $|z|$. It is the size of the number.
- $\theta$ is called the {{argument|argument}}. It is the direction.

These are the same steps as going from x and y to polar. The same warning holds: **if $a$ is negative, add 180° to the calculator's angle.**

## Polar form

Since $a = r\cos\theta$ and $b = r\sin\theta$,

$$a + bi = r(\cos\theta + i\sin\theta)$$

This is the polar form. Some books shorten it to $r\,\text{cis}\,\theta$. Here "cis" stands for **c**osine plus **i** **s**ine.

**Why write it this way?** For adding, $a + bi$ is easier. For multiplying, polar form is far easier. The next lesson shows why.

:::example
title: Write $-1 + \sqrt{3}\,i$ in polar form.

1. Plot it: 1 left and $\sqrt{3}$ up, so it is in Quadrant II.
   why: A sketch settles the quadrant before any calculating.
   uses: []

2. $r = \sqrt{1 + 3} = 2$.
   why: Pythagoras with the real and imaginary parts.
   uses: [pre-polconv]

3. The reference angle is $\tan^{-1}(\sqrt{3}) = 60°$, so $\theta = 180 - 60 = 120$ degrees.
   why: In Quadrant II, measure back from 180°.
   uses: [pre-polconv]

4. **$-1 + \sqrt{3}\,i = 2(\cos 120° + i\sin 120°)$**.
   why: Check: $2 \times (-\frac{1}{2}) = -1$ and $2 \times \frac{\sqrt{3}}{2} = \sqrt{3}$.
   uses: [algebra:alg-complex]
:::

:::practice
q: Write $2 + 2i$ in polar form.
answer: $r = \sqrt{8} = 2\sqrt{2}$ and $\theta = 45°$: **$2\sqrt{2}(\cos 45° + i\sin 45°)$**.
:::

:::problems
q: Where is $4 - 3i$ on the complex plane?
answer: **4 right and 3 down**

q: Find $|5 + 12i|$.
answer: $\sqrt{25 + 144} =$ **13**.

q: Find $|{-7}|$, thinking of $-7$ as a complex number.
answer: 7 left of zero: **7**.

q: Find $|3i|$.
answer: **3**

q: What is the angle of $i$?
answer: Straight up: **90°**.

q: What is the angle of $-4$?
answer: To the left: **180°**.

q: What is the angle of $1 - i$?
answer: Right and down: **315°**, or $-45°$.

q: Write $5i$ in polar form.
answer: **$5(\cos 90° + i\sin 90°)$**

q: Write $-3$ in polar form.
answer: **$3(\cos 180° + i\sin 180°)$**

q: Write $\sqrt{3} + i$ in polar form.
answer: $r = 2$, $\theta = 30°$: **$2(\cos 30° + i\sin 30°)$**.

q: Write $4(\cos 60° + i\sin 60°)$ as $a + bi$.
answer: **$2 + 2\sqrt{3}\,i$**

q: Write $6(\cos 270° + i\sin 270°)$ as $a + bi$.
answer: **$-6i$**

q: How do $z = a + bi$ and its conjugate $a - bi$ look on the plane?
answer: **They are mirror images across the real axis.** Same length, opposite angles.

q: Which numbers have $|z| = 1$?
answer: Those 1 away from zero: **the unit circle**.
:::
