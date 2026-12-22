---
id: pre-combine
title: Adding a sine and a cosine
prereqs: [pre-sumcos, pre-phase, pre-findangle]
big: Add a sine wave and a cosine wave of the same period, and you get one single wave.
recap: $a\sin x + b\cos x = R\sin(x + \varphi)$, where $R = \sqrt{a^2 + b^2}$ and $\varphi$ is the angle whose arm passes through $(a, b)$. So the biggest value is $R$, not $a + b$.
check:
  q: What is the biggest value of $3\sin x + 4\cos x$?
  options: ["7", "5", "4", "25"]
  answer: 1
  why: The two waves combine into one with amplitude $\sqrt{9 + 16} = 5$. They never reach their tops at the same moment, so 7 is never reached. 25 is not rooted yet.
---

## Two pushes at once

Push a swing with two rhythms that have the same timing but different starts. What happens? You might expect something complicated. You get one plain wave.

:::widget graph
title: Two waves become one
x: -0.5 10
y: -6 6
pi: yes
fn: a * sin(x) ; tan
fn: b * cos(x) ; dim
fn: a * sin(x) + b * cos(x) ; cv
s: a | Amount of sine, a | 0 | 4 | 0.5 | 3
s: b | Amount of cosine, b | 0 | 4 | 0.5 | 4
read: {a} sin x + {b} cos x is one wave with amplitude <b>{sqrt(a^2 + b^2)}</b>.
caption: The teal curve is the sum of the other two. It is always a smooth wave with the same period.
:::

*Notice: with 3 and 4, the top is at height 5, not 7.*

## The rule

$$a\sin x + b\cos x = R\sin(x + \varphi)$$

- $R = \sqrt{a^2 + b^2}$ is the new amplitude.
- $\varphi$ (the Greek letter *phi*) is the head start. It has $\cos\varphi = \dfrac{a}{R}$ and $\sin\varphi = \dfrac{b}{R}$.

## Why it works

Open up the right side with the sum rule:

$$R\sin(x + \varphi) = (R\cos\varphi)\sin x + (R\sin\varphi)\cos x$$

Compare with $a\sin x + b\cos x$. They match if

$$R\cos\varphi = a \qquad R\sin\varphi = b$$

That says $(a, b)$ is the point at angle $\varphi$ on a circle of radius $R$. So $R$ is its distance from the origin, and $\varphi$ is its direction. A right triangle does the whole job.

## Finding the angle

When $a$ and $b$ are both positive, $\varphi = \tan^{-1}\left(\dfrac{b}{a}\right)$.

If $a$ is negative, the calculator gives an angle on the wrong side. Mark the point $(a, b)$, see which quadrant it is in, and add a half turn if you need to.

## What it is good for

- **Biggest and smallest values** at a glance: $R$ and $-R$.
- **Solving equations** like $3\sin x + 4\cos x = 2$, because there is now only one sine.
- **Physics and electronics**, where waves of the same frequency are added all the time.

:::example
title: Write $\sqrt{3}\sin x + \cos x$ as one sine, and say where its first top is.

1. $R = \sqrt{3 + 1} = 2$.
   why: The amplitude is the distance to the point $(\sqrt{3}, 1)$.
   uses: []

2. $\varphi = \tan^{-1}\left(\dfrac{1}{\sqrt{3}}\right) = \dfrac{\pi}{6}$.
   why: The point is in Quadrant I, so the calculator's angle is the right one.
   uses: [pre-findangle]

3. $\sqrt{3}\sin x + \cos x = 2\sin\left(x + \dfrac{\pi}{6}\right)$.
   why: Put $R$ and $\varphi$ into the rule.
   uses: [pre-sumcos]

4. The top is where $x + \dfrac{\pi}{6} = \dfrac{\pi}{2}$, so at **$x = \tfrac{\pi}{3}$, with height 2**.
   why: A sine reaches its top when the inside is a quarter turn.
   uses: [pre-phase]
:::

:::practice
q: Write $\sin x + \cos x$ as one sine.
answer: $R = \sqrt{2}$ and $\varphi = \tan^{-1}(1) = \tfrac{\pi}{4}$: **$\sqrt{2}\sin\left(x + \tfrac{\pi}{4}\right)$**.
:::

:::problems
q: What is the amplitude of $5\sin x + 12\cos x$?
answer: $\sqrt{25 + 144} =$ **13**.

q: What is the smallest value of $6\sin x + 8\cos x$?
answer: $R = 10$, so **$-10$**.

q: What is the biggest value of $2\sin x + 2\cos x + 1$?
answer: $R = \sqrt{8} = 2\sqrt{2}$. Then add 1: **$2\sqrt{2} + 1$**, about 3.83.

q: Write $\sin x + \sqrt{3}\cos x$ as one sine.
answer: $R = 2$ and $\varphi = \tan^{-1}(\sqrt{3}) = \tfrac{\pi}{3}$: **$2\sin\left(x + \tfrac{\pi}{3}\right)$**.

q: Write $\sin x - \cos x$ as one sine.
answer: The point $(1, -1)$ is in Quadrant IV: $\varphi = -\tfrac{\pi}{4}$. **$\sqrt{2}\sin\left(x - \tfrac{\pi}{4}\right)$**.

q: Write $-\sin x + \cos x$ as one sine.
answer: The point $(-1, 1)$ is in Quadrant II: $\varphi = \tfrac{3\pi}{4}$. **$\sqrt{2}\sin\left(x + \tfrac{3\pi}{4}\right)$**.

q: Write $3\sin x + 4\cos x$ as one sine, with the angle in radians to two places.
answer: $R = 5$ and $\varphi = \tan^{-1}\left(\tfrac{4}{3}\right) \approx 0.93$: **about $5\sin(x + 0.93)$**.

q: Can $\sin x + \cos x = 1.5$ for some $x$?
answer: The biggest value is $\sqrt{2} \approx 1.414$. **No.**

q: Can $\sin x + 2\cos x = 2.2$ for some $x$?
answer: The biggest value is $\sqrt{5} \approx 2.236$. **Yes.**

q: What is the period of $3\sin 2x + 4\cos 2x$?
answer: Both have period $\pi$, so the sum does too: **$\pi$**.

q: Write $\sin 2x + \cos 2x$ as one sine.
answer: Use $2x$ in place of $x$: **$\sqrt{2}\sin\left(2x + \tfrac{\pi}{4}\right)$**.

q: Does the rule work for $\sin x + \cos 2x$?
answer: **No.** The two waves have different periods, so their sum is not a plain wave.
:::
