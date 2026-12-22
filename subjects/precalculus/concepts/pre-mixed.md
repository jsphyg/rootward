---
id: pre-mixed
title: Sine of an arccosine
prereqs: [pre-arcsin, pre-pythid]
big: When a trig function sits outside an inverse one, draw a triangle and read off the answer.
recap: To find something like $\sin(\cos^{-1}\tfrac{3}{5})$, call the inside angle $\theta$. Then $\cos\theta = \tfrac{3}{5}$. Draw a right triangle with those sides, find the third side, and read the sine. The angle itself is never needed.
check:
  q: What is $\sin\left(\cos^{-1}\tfrac{3}{5}\right)$?
  options: ["$\tfrac{3}{5}$", "$\tfrac{5}{3}$", "$\tfrac{4}{5}$", "53.1°"]
  answer: 2
  why: Call the angle θ, with cosine $\tfrac{3}{5}$. The triangle is 3, 4, 5, so its sine is $\tfrac{4}{5}$. 53.1° is the angle θ itself, but the question asks for its sine.
---

## Reading it from the inside out

$\sin\left(\cos^{-1}\tfrac{3}{5}\right)$ looks alarming. Read it slowly.

- $\cos^{-1}\tfrac{3}{5}$ is an **angle**. It is the one whose cosine is $\tfrac{3}{5}$.
- The question asks for the **sine** of that angle.

So it says: "An angle has cosine $\tfrac{3}{5}$. What is its sine?" You have answered that kind of question before.

## Draw it

1. Give the inside a name: let $\theta = \cos^{-1}\tfrac{3}{5}$.
2. That means $\cos\theta = \tfrac{3}{5}$. Draw a right triangle with adjacent 3 and hypotenuse 5.
3. Find the missing side: $\sqrt{25 - 9} = 4$.
4. Read off what is asked: $\sin\theta = \tfrac{4}{5}$.

You never worked out the angle. And the answer is exact.

## With a letter inside

The same four steps work with $x$. Take $\cos(\sin^{-1}x)$.

- $\sin\theta = x = \dfrac{x}{1}$. So the opposite side is $x$ and the hypotenuse is 1.
- The adjacent side is $\sqrt{1 - x^2}$.
- So $\cos(\sin^{-1}x) = \dfrac{\sqrt{1 - x^2}}{1} = \sqrt{1 - x^2}$.

An expression with two trig functions has turned into plain algebra. Calculus uses this going both ways. It is how a root like $\sqrt{1 - x^2}$ gets tamed.

**A trick worth keeping:** any number can be written over 1. That gives you two sides of a triangle.

## What about signs?

The triangle gives the *size*. For negative inputs, think about the range of the inverse.

- $\sin^{-1}$ gives angles on the right half, where cosine is positive or zero.
- $\cos^{-1}$ gives angles on the upper half, where sine is positive or zero.

So $\cos(\sin^{-1}x)$ and $\sin(\cos^{-1}x)$ are never negative. That is why there is no $\pm$ in front of the root.

:::example
title: Write $\tan\left(\sin^{-1}\tfrac{x}{3}\right)$ without any trig.

1. Let $\theta = \sin^{-1}\dfrac{x}{3}$, so $\sin\theta = \dfrac{x}{3}$.
   why: Name the angle and say what you know about it.
   uses: [pre-arcsin]

2. Draw a triangle with opposite side $x$ and hypotenuse 3.
   why: Sine is opposite over hypotenuse.
   uses: []

3. The adjacent side is $\sqrt{9 - x^2}$.
   why: A short side: subtract the squares. This is the same as using $\cos^2\theta = 1 - \sin^2\theta$.
   uses: [pre-pythid]

4. $\tan\theta = \dfrac{x}{\sqrt{9 - x^2}}$. So the answer is **$\dfrac{x}{\sqrt{9 - x^2}}$**.
   why: Tangent is opposite over adjacent. It has the sign of $x$, which is right for the right half of the circle.
   uses: []
:::

:::practice
q: Find $\tan\left(\cos^{-1}\tfrac{5}{13}\right)$.
answer: Adjacent 5, hypotenuse 13, opposite 12: **$\tfrac{12}{5}$**.
:::

:::problems
q: Find $\cos\left(\sin^{-1}\tfrac{4}{5}\right)$.
answer: A 3, 4, 5 triangle: **$\tfrac{3}{5}$**.

q: Find $\sin\left(\tan^{-1}\tfrac{3}{4}\right)$.
answer: Opposite 3, adjacent 4, hypotenuse 5: **$\tfrac{3}{5}$**.

q: Find $\cos(\tan^{-1}1)$.
answer: The angle is $\tfrac{\pi}{4}$: **$\tfrac{\sqrt{2}}{2}$**.

q: Find $\sin\left(\cos^{-1}\tfrac{1}{3}\right)$.
answer: Opposite $\sqrt{9 - 1} = 2\sqrt{2}$: **$\tfrac{2\sqrt{2}}{3}$**.

q: Find $\cos\left(\sin^{-1}\left(-\tfrac{5}{13}\right)\right)$.
answer: Size $\tfrac{12}{13}$. The angle is in Quadrant IV, where cosine is positive: **$\tfrac{12}{13}$**.

q: Find $\sin\left(\tan^{-1}(-2)\right)$.
answer: Size $\tfrac{2}{\sqrt{5}}$, and the angle is below the axis: **$-\tfrac{2\sqrt{5}}{5}$**.

q: Find $\sec\left(\cos^{-1}\tfrac{2}{7}\right)$.
answer: Flip the cosine: **$\tfrac{7}{2}$**.

q: Write $\sin(\cos^{-1}x)$ without trig.
answer: **$\sqrt{1 - x^2}$**

q: Write $\cos(\tan^{-1}x)$ without trig.
answer: Opposite $x$, adjacent 1, hypotenuse $\sqrt{1 + x^2}$: **$\dfrac{1}{\sqrt{1 + x^2}}$**.

q: Write $\sin(\tan^{-1}x)$ without trig.
answer: **$\dfrac{x}{\sqrt{1 + x^2}}$**

q: Write $\tan(\cos^{-1}x)$ without trig.
answer: Adjacent $x$, hypotenuse 1, opposite $\sqrt{1 - x^2}$: **$\dfrac{\sqrt{1 - x^2}}{x}$**.

q: Find $\sin\left(2\cos^{-1}\tfrac{3}{5}\right)$, using $\sin 2\theta = 2\sin\theta\cos\theta$.
answer: $2 \times \tfrac{4}{5} \times \tfrac{3}{5} =$ **$\tfrac{24}{25}$**.

q: Write $\sec\left(\tan^{-1}\tfrac{x}{2}\right)$ without trig.
answer: Opposite $x$, adjacent 2, hypotenuse $\sqrt{x^2 + 4}$: **$\dfrac{\sqrt{x^2 + 4}}{2}$**.
:::
