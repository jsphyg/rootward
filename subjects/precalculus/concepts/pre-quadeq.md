---
id: pre-quadeq
title: Trig equations that are quadratics
prereqs: [pre-basiceq, algebra:alg-quad]
big: If a trig function appears squared, treat it as one letter and factor.
recap: Call $\sin x$ (or $\cos x$) by a letter, such as $s$. Solve the quadratic in $s$. Throw out any value that a sine cannot have. Then solve a small trig equation for each value that is left. Never divide both sides by a trig function, because it may be zero.
check:
  q: Solving $2\sin^2 x - \sin x = 0$, what should you do first?
  options: ["Divide both sides by $\sin x$", "Take a square root", "Use the inverse sine button", "Factor out $\sin x$"]
  answer: 3
  why: Factoring gives $\sin x(2\sin x - 1) = 0$, and both factors give answers. Dividing by $\sin x$ loses every answer where the sine is 0.
---

## A quadratic wearing a costume

Look at $2\sin^2 x - 3\sin x + 1 = 0$. Now put $s$ wherever you see $\sin x$:

$$2s^2 - 3s + 1 = 0$$

You know how to solve that. It factors into $(2s - 1)(s - 1) = 0$, so $s = \tfrac{1}{2}$ or $s = 1$.

Take the costume off again. $\sin x = \tfrac{1}{2}$ or $\sin x = 1$. Each of these is a small equation you can solve on the circle.

$$x = \frac{\pi}{6}, \quad \frac{5\pi}{6}, \quad \frac{\pi}{2}$$

## The steps

1. Move everything to one side.
2. Replace the trig function with a letter.
3. Factor, or use the quadratic formula.
4. **Check each value.** A sine or cosine must be from $-1$ to 1. Drop any that are not.
5. Solve each small equation.

## Do not divide by a trig function

Take $\sin x\cos x = \sin x$. It is tempting to divide by $\sin x$ and get $\cos x = 1$. But what if $\sin x = 0$? Then you have divided by zero. And those angles *are* answers: $0 = 0$.

Do this instead. Move everything over and factor:

$$\sin x\cos x - \sin x = 0 \quad\text{so}\quad \sin x(\cos x - 1) = 0$$

Now either $\sin x = 0$ or $\cos x = 1$. Nothing is lost.

## Taking roots

For $\sin^2 x = \tfrac{1}{4}$, take the root and keep both signs: $\sin x = \pm\tfrac{1}{2}$. Forgetting the minus sign loses half of the answers.

:::example
title: Solve $2\cos^2 x + 5\cos x - 3 = 0$ from 0 to $2\pi$.

1. Let $c = \cos x$: $2c^2 + 5c - 3 = 0$.
   why: The shape is a quadratic.
   uses: [algebra:alg-quad]

2. Factor: $(2c - 1)(c + 3) = 0$, so $c = \dfrac{1}{2}$ or $c = -3$.
   why: Check by multiplying back: $2c^2 + 6c - c - 3$.
   uses: [algebra:alg-quad]

3. $\cos x = -3$ is impossible.
   why: A cosine is never below $-1$. This branch gives nothing.
   uses: []

4. $\cos x = \dfrac{1}{2}$ gives **$x = \tfrac{\pi}{3}$ and $x = \tfrac{5\pi}{3}$**.
   why: One point above the axis and its partner below.
   uses: [pre-basiceq]
:::

:::practice
q: Solve $\sin^2 x = \sin x$ from 0 up to, but not including, $2\pi$.
answer: $\sin x(\sin x - 1) = 0$. $\sin x = 0$ gives 0 and $\pi$. $\sin x = 1$ gives $\tfrac{\pi}{2}$. **$0, \tfrac{\pi}{2}, \pi$**.
:::

:::problems
q: Solve $\sin^2 x = 1$ from 0 to $2\pi$.
answer: $\sin x = \pm 1$: **$\tfrac{\pi}{2}$ and $\tfrac{3\pi}{2}$**.

q: Solve $4\cos^2 x = 1$ from 0 to $2\pi$.
answer: $\cos x = \pm\tfrac{1}{2}$: **$\tfrac{\pi}{3}, \tfrac{2\pi}{3}, \tfrac{4\pi}{3}, \tfrac{5\pi}{3}$**.

q: Solve $\tan^2 x = 3$ from 0 to $2\pi$.
answer: $\tan x = \pm\sqrt{3}$: **$\tfrac{\pi}{3}, \tfrac{2\pi}{3}, \tfrac{4\pi}{3}, \tfrac{5\pi}{3}$**.

q: Solve $2\sin^2 x - \sin x - 1 = 0$ from 0 to $2\pi$.
answer: $(2s + 1)(s - 1) = 0$. $s = 1$ gives $\tfrac{\pi}{2}$. $s = -\tfrac{1}{2}$ gives the other two. **$\tfrac{\pi}{2}, \tfrac{7\pi}{6}, \tfrac{11\pi}{6}$**.

q: Solve $\cos^2 x + 2\cos x + 1 = 0$ from 0 to $2\pi$.
answer: $(\cos x + 1)^2 = 0$, so $\cos x = -1$: **$\pi$**.

q: Solve $\sin^2 x + 3\sin x + 2 = 0$ from 0 to $2\pi$.
answer: $(s + 1)(s + 2) = 0$. $s = -2$ is impossible. $s = -1$: **$\tfrac{3\pi}{2}$**.

q: Solve $\tan^2 x - \tan x = 0$ from 0 up to, but not including, $2\pi$.
answer: $\tan x = 0$ or $\tan x = 1$: **$0, \tfrac{\pi}{4}, \pi, \tfrac{5\pi}{4}$**.

q: Solve $\sin x\cos x = 0$ from 0 up to, but not including, $2\pi$.
answer: Either one is 0: **$0, \tfrac{\pi}{2}, \pi, \tfrac{3\pi}{2}$**.

q: Solve $2\sin x\cos x = \cos x$ from 0 to $2\pi$.
answer: $\cos x(2\sin x - 1) = 0$: **$\tfrac{\pi}{6}, \tfrac{\pi}{2}, \tfrac{5\pi}{6}, \tfrac{3\pi}{2}$**.

q: Solve $\cos^2 x - \cos x - 1 = 0$ from 0° to 360°.
answer: $c = \dfrac{1 \pm \sqrt{5}}{2}$, about 1.618 or $-0.618$. Only the second is possible: **about 128.2° and 231.8°**.

q: Solve $3\sin^2 x = 2\sin x$ from 0° to 180°.
answer: $\sin x = 0$ gives 0° and 180°. $\sin x = \tfrac{2}{3}$ gives about 41.8° and 138.2°. **0°, 41.8°, 138.2° and 180°**, to one place.

q: A student solves $\sin x\tan x = \sin x$ by dividing by $\sin x$. Which answers do they lose from 0 up to $2\pi$?
answer: Those with $\sin x = 0$: **0 and $\pi$**.
:::
