---
id: pre-arcsin
title: Arcsine and arccosine
prereqs: [pre-onetoone, pre-coswave, pre-exact]
big: Sine repeats forever, so to undo it you must first agree on one piece to use.
recap: $\sin^{-1}x$ (arcsine) gives the angle from $-\tfrac{\pi}{2}$ to $\tfrac{\pi}{2}$ whose sine is $x$. $\cos^{-1}x$ (arccosine) gives the angle from 0 to $\pi$ whose cosine is $x$. The input must be from $-1$ to 1. Many other angles share the same sine, but the button gives only this one.
check:
  q: What is $\cos^{-1}\left(-\tfrac{1}{2}\right)$?
  options: ["$-\tfrac{\pi}{3}$", "$\tfrac{4\pi}{3}$", "$-\tfrac{2\pi}{3}$", "$\tfrac{2\pi}{3}$"]
  answer: 3
  why: We need the angle from 0 to $\pi$ with cosine −½. That is $\tfrac{2\pi}{3}$. The angle $\tfrac{4\pi}{3}$ has the right cosine but is outside the agreed range. $-\tfrac{\pi}{3}$ has a cosine of +½.
---

## Which angle did you mean?

Someone says, "The sine of my angle is $\tfrac{1}{2}$. What is my angle?"

It could be 30°. It could be 150°. It could be 390°, or $-210°$. There is no end of them, because the wave repeats.

A calculator must give *one* answer. So people agreed on which piece of the wave to use.

## The agreed pieces

This is {{restrict|restricting the domain}}. Pick a piece that reaches every height from $-1$ to 1 exactly once.

- For **sine**, use the rise from the bottom to the top: from $-\tfrac{\pi}{2}$ to $\tfrac{\pi}{2}$. That is the *right half* of the circle.
- For **cosine**, use the fall from the top to the bottom: from 0 to $\pi$. That is the *upper half* of the circle.

**Why not the same piece for both?** On the sine's piece, the cosine goes from 0 up to 1 and back to 0. It repeats heights and never goes negative. It would not work.

:::widget graph
title: One height, many angles
x: -6.6 6.6
y: -1.5 1.5
pi: yes
fn: sin(x) ; tan
fn: sin(asin(sin(x))) + 0 * sqrt(pi / 2 - x) * sqrt(x + pi / 2) ; cv
fn: a ; dim
s: a | Height | -1 | 1 | 0.1 | 0.5
dot: asin(a), a ; arcsin
read: sin⁻¹({a}) = <b>{asin(a):3}</b> radians, or {asin(a) * 180 / pi:1}°
caption: The gray line meets the wave again and again. Arcsine takes only the crossing on the solid teal piece.
:::

## In and out

| | takes in | gives out |
|---|---|---|
| $\sin^{-1}x$ | $-1$ to 1 | $-\tfrac{\pi}{2}$ to $\tfrac{\pi}{2}$ |
| $\cos^{-1}x$ | $-1$ to 1 | 0 to $\pi$ |

They are also written $\arcsin x$ and $\arccos x$. The {{principal|principal value}} is the name for the one angle the button gives.

**Read it as a question.** $\sin^{-1}\left(\tfrac{1}{2}\right)$ asks, "Which angle on the agreed piece has sine $\tfrac{1}{2}$?" Answer: $\tfrac{\pi}{6}$.

For a negative input, arcsine gives a negative angle. Arccosine gives an angle past $\tfrac{\pi}{2}$.

## Undoing works only one way for free

- $\sin(\sin^{-1}x) = x$ for every allowed $x$. Always true.
- $\sin^{-1}(\sin x) = x$ **only** if $x$ is on the agreed piece.

For example, $\sin^{-1}(\sin 150°)$ is $\sin^{-1}(0.5) = 30°$. It is not 150°. The button cannot know where you started.

:::example
title: Find $\sin^{-1}\left(-\tfrac{\sqrt{2}}{2}\right)$ and $\cos^{-1}\left(\cos\tfrac{7\pi}{6}\right)$.

1. Which angle from $-\dfrac{\pi}{2}$ to $\dfrac{\pi}{2}$ has sine $-\dfrac{\sqrt{2}}{2}$? The size belongs to $\dfrac{\pi}{4}$.
   why: Start from the exact values you know.
   uses: [pre-exact]

2. The sine is negative, so go below: **$-\tfrac{\pi}{4}$**.
   why: $\frac{5\pi}{4}$ also has that sine, but it is not on the agreed piece.
   uses: [pre-onetoone]

3. $\cos\dfrac{7\pi}{6} = -\dfrac{\sqrt{3}}{2}$.
   why: Work from the inside out.
   uses: [pre-exact]

4. Which angle from 0 to $\pi$ has that cosine? **$\tfrac{5\pi}{6}$**.
   why: $\frac{7\pi}{6}$ is outside the piece, so the answer is its mirror image above the axis.
   uses: [pre-coswave]
:::

:::practice
q: Find $\cos^{-1}(0)$ and $\sin^{-1}(-1)$.
answer: **$\tfrac{\pi}{2}$** and **$-\tfrac{\pi}{2}$**. The first is at the top of the circle and the second is at the bottom.
:::

:::problems
q: Find $\sin^{-1}(1)$.
answer: **$\tfrac{\pi}{2}$**

q: Find $\cos^{-1}(1)$.
answer: **0**

q: Find $\sin^{-1}\left(\tfrac{\sqrt{3}}{2}\right)$.
answer: **$\tfrac{\pi}{3}$**

q: Find $\cos^{-1}\left(\tfrac{\sqrt{3}}{2}\right)$.
answer: **$\tfrac{\pi}{6}$**

q: Find $\sin^{-1}\left(-\tfrac{1}{2}\right)$.
answer: **$-\tfrac{\pi}{6}$**

q: Find $\cos^{-1}(-1)$.
answer: **$\pi$**

q: Find $\cos^{-1}\left(-\tfrac{\sqrt{2}}{2}\right)$.
answer: Quadrant II with reference $\tfrac{\pi}{4}$: **$\tfrac{3\pi}{4}$**.

q: Find $\sin^{-1}(0.3)$ to two places, in radians.
answer: **About 0.30**

q: Does $\sin^{-1}(2)$ exist?
answer: **No.** No angle has a sine of 2.

q: Find $\sin(\sin^{-1}(0.8))$.
answer: **0.8**

q: Find $\sin^{-1}\left(\sin\tfrac{5\pi}{6}\right)$.
answer: The sine is $\tfrac{1}{2}$, and the agreed angle is **$\tfrac{\pi}{6}$**.

q: Find $\cos^{-1}\left(\cos\left(-\tfrac{\pi}{3}\right)\right)$.
answer: The cosine is $\tfrac{1}{2}$, and the agreed angle is **$\tfrac{\pi}{3}$**.

q: Work out $\sin^{-1}(0.4) + \cos^{-1}(0.4)$ exactly.
answer: The two angles are complements: **$\tfrac{\pi}{2}$**. This works for every allowed input.
:::
