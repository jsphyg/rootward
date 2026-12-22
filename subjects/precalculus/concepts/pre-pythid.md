---
id: pre-pythid
title: The Pythagorean identity
prereqs: [pre-signs]
big: For every angle, the sine squared plus the cosine squared is exactly 1.
recap: The point $(\cos\theta, \sin\theta)$ is 1 away from the center, so $\sin^2\theta + \cos^2\theta = 1$ for every angle. If you know one of the two, this gives the size of the other. The quadrant gives its sign.
check:
  q: $\sin\theta = 0.6$ and $\theta$ is in Quadrant II. What is $\cos\theta$?
  options: ["$-0.8$", "0.8", "0.4", "$-0.4$"]
  answer: 0
  why: $\cos^2\theta = 1 - 0.36 = 0.64$, so the size is 0.8. In Quadrant II the point is on the left, so it is negative. 0.4 comes from 1 − 0.6, which forgets the squares.
---

## A rule that never breaks

Pick any angle. Square its sine, square its cosine, and add.

| angle | $\sin^2$ | $\cos^2$ | sum |
|---|---|---|---|
| 0° | 0 | 1 | 1 |
| 30° | 0.25 | 0.75 | 1 |
| 45° | 0.5 | 0.5 | 1 |
| 200° | 0.117 | 0.883 | 1 |

*Notice: the two parts change, but the sum never does.*

$$\sin^2\theta + \cos^2\theta = 1$$

:::widget circle
mode: pyth
start: 60
caption: The orange, green and pale lines make a right triangle. Its long side is always the radius, 1.
:::

## Why it is true

The point at angle $\theta$ is $(\cos\theta, \sin\theta)$. It is on a circle of radius 1. So across squared plus up squared equals $1^2$. That is the Pythagorean theorem, which gives the rule its name: the {{pythag-id|Pythagorean identity}}.

Minus signs do no harm. A square is never negative.

**How to read the notation.** $\sin^2\theta$ means $(\sin\theta)^2$. Take the sine first, then square. It is a shorthand to save brackets. $\sin\theta^2$ is something else: it squares the angle first.

## Three ways to write it

$$\sin^2\theta + \cos^2\theta = 1 \qquad \sin^2\theta = 1 - \cos^2\theta \qquad \cos^2\theta = 1 - \sin^2\theta$$

They are the same fact. Each version is handy for a different job. If you see $1 - \cos^2\theta$ in a long expression, you can swap it for $\sin^2\theta$. You will use that swap often in calculus.

## Finding one from the other

1. Put the value you know into the identity.
2. Solve for the square of the other one.
3. Take the root. You get two choices, plus and minus.
4. **Let the quadrant choose.**

Forgetting step 4 is the most common mistake on this page.

:::example
title: $\cos\theta = \tfrac{2}{3}$ and $\theta$ is in Quadrant IV. Find $\sin\theta$ and $\tan\theta$ exactly.

1. $\sin^2\theta = 1 - \left(\dfrac{2}{3}\right)^2 = 1 - \dfrac{4}{9} = \dfrac{5}{9}$.
   why: Use the identity, solved for sine squared.
   uses: []

2. $\sin\theta = \pm\dfrac{\sqrt{5}}{3}$.
   why: A square root has two choices.
   uses: []

3. In Quadrant IV the sine is negative: $\sin\theta = -\dfrac{\sqrt{5}}{3}$.
   why: The point is below center.
   uses: [pre-signs]

4. $\tan\theta = \dfrac{-\sqrt{5}/3}{2/3} = -\dfrac{\sqrt{5}}{2}$.
   why: Tangent is sine over cosine. The thirds cancel.
   uses: [pre-signs]
:::

:::practice
q: $\sin\theta = -\tfrac{1}{4}$ and $\theta$ is in Quadrant III. Find $\cos\theta$ exactly.
answer: $\cos^2\theta = 1 - \tfrac{1}{16} = \tfrac{15}{16}$. In Quadrant III the cosine is negative: **$-\tfrac{\sqrt{15}}{4}$**.
:::

:::problems
q: What is $\sin^2 77° + \cos^2 77°$?
answer: **1**. It is 1 for every angle.

q: $\sin^2\theta = 0.3$. What is $\cos^2\theta$?
answer: $1 - 0.3 =$ **0.7**.

q: $\cos\theta = 0.6$ in Quadrant I. Find $\sin\theta$.
answer: $\sqrt{1 - 0.36} =$ **0.8**.

q: $\cos\theta = 0.6$ in Quadrant IV. Find $\sin\theta$.
answer: Same size, below center: **$-0.8$**.

q: $\sin\theta = \tfrac{12}{13}$ in Quadrant II. Find $\cos\theta$.
answer: $1 - \tfrac{144}{169} = \tfrac{25}{169}$. On the left: **$-\tfrac{5}{13}$**.

q: $\sin\theta = \tfrac{1}{3}$ in Quadrant I. Find $\cos\theta$.
answer: $1 - \tfrac{1}{9} = \tfrac{8}{9}$, so $\cos\theta =$ **$\tfrac{2\sqrt{2}}{3}$**.

q: $\cos\theta = -\tfrac{1}{2}$ in Quadrant III. Find $\sin\theta$.
answer: $1 - \tfrac{1}{4} = \tfrac{3}{4}$. Below center: **$-\tfrac{\sqrt{3}}{2}$**.

q: Simplify $1 - \sin^2 x$.
answer: **$\cos^2 x$**

q: Simplify $5\sin^2 x + 5\cos^2 x$.
answer: $5(\sin^2 x + \cos^2 x) =$ **5**.

q: Simplify $\dfrac{1 - \cos^2 x}{\sin x}$.
answer: $\dfrac{\sin^2 x}{\sin x} =$ **$\sin x$**.

q: Is $\sin\theta + \cos\theta = 1$ for every angle?
answer: **No.** At 45° it is about 1.41. Only the *squares* add to 1.

q: Can $\sin\theta = 0.7$ and $\cos\theta = 0.7$ both be exactly true?
answer: $0.49 + 0.49 = 0.98$, not 1. **No.** At 45° both are about 0.7071.

q: $\tan\theta = 2$ and $\theta$ is in Quadrant III. Find $\cos\theta$. Use $\sin\theta = 2\cos\theta$.
answer: $4\cos^2\theta + \cos^2\theta = 1$, so $\cos^2\theta = \tfrac{1}{5}$. On the left: $-\tfrac{1}{\sqrt{5}} =$ **$-\tfrac{\sqrt{5}}{5}$**.
:::
