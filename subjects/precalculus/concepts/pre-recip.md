---
id: pre-recip
title: Secant, cosecant and cotangent
prereqs: [pre-tan]
big: Secant, cosecant and cotangent are what you get by flipping cosine, sine and tangent upside down.
recap: $\sec\theta = \dfrac{1}{\cos\theta}$, $\csc\theta = \dfrac{1}{\sin\theta}$ and $\cot\theta = \dfrac{\cos\theta}{\sin\theta}$. Secant goes with *co*sine and cosecant goes with sine. Each has no value where the bottom of its fraction is 0.
check:
  q: If $\cos\theta = \tfrac{2}{5}$, what is $\sec\theta$?
  options: ["$\tfrac{2}{5}$", "$\tfrac{5}{2}$", "$\tfrac{3}{5}$", "$-\tfrac{2}{5}$"]
  answer: 1
  why: Secant is 1 divided by the cosine, so flip the fraction. Taking it away from 1 gives $\tfrac{3}{5}$. Changing the sign gives the negative, not the flip.
---

## Three more names

A right triangle has three sides. You can make six different ratios from them. Sine, cosine and tangent are three. The other three are the same fractions turned upside down.

| Name | Written | Meaning | In a triangle |
|---|---|---|---|
| {{secant|secant}} | $\sec\theta$ | $\dfrac{1}{\cos\theta}$ | hypotenuse over adjacent |
| {{cosecant|cosecant}} | $\csc\theta$ | $\dfrac{1}{\sin\theta}$ | hypotenuse over opposite |
| {{cotangent|cotangent}} | $\cot\theta$ | $\dfrac{1}{\tan\theta}$ | adjacent over opposite |

**The names look crossed.** *Secant* flips *cosine*. *Cosecant* flips *sine*. A way to remember it: each pair has exactly one "co".

## Why do they exist?

You could live without them. $\dfrac{1}{\cos\theta}$ says the same as $\sec\theta$. They exist because some formulas come out shorter. In calculus, for example, the rate of change of tangent is $\sec^2\theta$. So you need to be able to read them.

Calculators usually have no keys for them. Work out the sine, cosine or tangent, then press $1/x$.

## They are not the inverses

This is the mix-up to avoid.

- $\csc\theta = \dfrac{1}{\sin\theta}$. Angle in, number out.
- $\sin^{-1}x$ is the angle whose sine is $x$. Number in, *angle* out.

They are entirely different things.

## Sizes and gaps

A cosine is never bigger than 1. Flip a number between 0 and 1 and you get something **1 or more**. So $\sec\theta$ and $\csc\theta$ are never between $-1$ and 1.

They also have gaps.

- $\sec\theta$ and $\tan\theta$ have no value where $\cos\theta = 0$: at 90°, 270° and so on.
- $\csc\theta$ and $\cot\theta$ have no value where $\sin\theta = 0$: at 0°, 180° and so on.

For cotangent, the form $\cot\theta = \dfrac{\cos\theta}{\sin\theta}$ is safer than $\dfrac{1}{\tan\theta}$. At 90° the tangent has no value, but the cotangent is $\frac{0}{1} = 0$.

## Two more Pythagorean rules

Take $\sin^2\theta + \cos^2\theta = 1$. Divide everything by $\cos^2\theta$:

$$\tan^2\theta + 1 = \sec^2\theta$$

Divide by $\sin^2\theta$ instead:

$$1 + \cot^2\theta = \csc^2\theta$$

You do not have to memorize these. You can make them again in one line.

:::example
title: $\tan\theta = -\tfrac{3}{4}$ and $\theta$ is in Quadrant II. Find all of the other five values.

1. $\cot\theta = -\dfrac{4}{3}$.
   why: Flip the tangent.
   uses: [pre-tan]

2. $\sec^2\theta = 1 + \dfrac{9}{16} = \dfrac{25}{16}$, so the size of $\sec\theta$ is $\dfrac{5}{4}$.
   why: Use $\tan^2\theta + 1 = \sec^2\theta$.
   uses: []

3. In Quadrant II the cosine is negative, so $\sec\theta = -\dfrac{5}{4}$ and $\cos\theta = -\dfrac{4}{5}$.
   why: A number and its flip always have the same sign.
   uses: []

4. $\sin\theta = \tan\theta \times \cos\theta = \left(-\dfrac{3}{4}\right)\left(-\dfrac{4}{5}\right) = \dfrac{3}{5}$.
   why: Tangent is sine over cosine, so multiply back by the cosine.
   uses: [pre-tan]

5. $\csc\theta = \dfrac{5}{3}$.
   why: Flip the sine. It is positive, which fits Quadrant II.
   uses: []
:::

:::practice
q: Find the exact value of $\sec 60°$.
answer: $\cos 60° = \tfrac{1}{2}$, so $\sec 60° =$ **2**.
:::

:::problems
q: $\sin\theta = \tfrac{3}{7}$. Find $\csc\theta$.
answer: **$\tfrac{7}{3}$**

q: $\tan\theta = 5$. Find $\cot\theta$.
answer: **$\tfrac{1}{5}$**

q: Find $\csc 30°$.
answer: $1 \div \tfrac{1}{2} =$ **2**.

q: Find $\sec 45°$.
answer: $\dfrac{2}{\sqrt{2}} =$ **$\sqrt{2}$**.

q: Find $\cot 60°$.
answer: $\dfrac{1}{\sqrt{3}} =$ **$\tfrac{\sqrt{3}}{3}$**.

q: Find $\sec 180°$.
answer: $\dfrac{1}{-1} =$ **$-1$**.

q: Find $\cot 90°$.
answer: $\dfrac{\cos 90°}{\sin 90°} = \dfrac{0}{1} =$ **0**.

q: Why does $\csc 0°$ have no value?
answer: **Because $\sin 0° = 0$**, and you cannot divide by 0.

q: Find $\csc\tfrac{7\pi}{6}$.
answer: $\sin\tfrac{7\pi}{6} = -\tfrac{1}{2}$, so it is **$-2$**.

q: A right triangle has sides 8, 15, 17, and $\theta$ is across from the 8. Find $\sec\theta$ and $\cot\theta$.
answer: **$\sec\theta = \tfrac{17}{15}$ and $\cot\theta = \tfrac{15}{8}$**

q: Is $\sec\theta = 0.5$ possible?
answer: It would need $\cos\theta = 2$. **No.**

q: $\tan\theta = 2$ in Quadrant I. Find $\sec\theta$ exactly.
answer: $\sec^2\theta = 1 + 4 = 5$, so **$\sqrt{5}$**.

q: Use a calculator to find $\sec 50°$ to three places.
answer: $1 \div \cos 50° \approx$ **1.556**.
:::
