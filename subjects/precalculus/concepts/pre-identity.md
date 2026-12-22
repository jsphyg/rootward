---
id: pre-identity
title: What an identity is
prereqs: [pre-pythid, pre-recip]
big: An identity is an equation that is true for every angle, so you can swap one side for the other whenever you like.
recap: An identity, like $\sin^2 x + \cos^2 x = 1$, holds for every angle where both sides have a value. An ordinary equation, like $\sin x = \tfrac{1}{2}$, holds only for some. To simplify an expression, change everything to sines and cosines, combine, and look for a swap.
check:
  q: Which of these is an identity?
  options: ["$\sin x + \cos x = 1$", "$\sin 2x = 2\sin x$", "$\sin x = \cos x$", "$\tan x\cos x = \sin x$"]
  answer: 3
  why: $\tan x$ is $\frac{\sin x}{\cos x}$, so multiplying by $\cos x$ leaves $\sin x$ for every angle where the tangent exists. The others are true only for a few angles. Try $x = 30°$ in each.
---

## Two kinds of equals sign

Look at these two equations.

- $2(x + 3) = 2x + 6$. Try any number. It is always true.
- $2x + 6 = 10$. This is true only when $x = 2$.

The first is an {{identity|identity}}. Its two sides are the same thing in different clothes. The second is a question with an answer.

Trigonometry is full of identities. The three you know already:

$$\tan x = \frac{\sin x}{\cos x} \qquad \sec x = \frac{1}{\cos x} \qquad \sin^2 x + \cos^2 x = 1$$

## Why they are worth having

An identity lets you **swap**. If a long expression contains $1 - \sin^2 x$, you may write $\cos^2 x$ in its place, and nothing changes in value. A messy expression can collapse to something small.

In calculus this is often the step that makes a problem possible.

## How to simplify

1. **Change everything to sine and cosine.** Six names become two.
2. **Do the algebra.** Combine fractions, factor, cancel.
3. **Watch for a Pythagorean swap.** Look for $1 - \sin^2 x$, $1 - \cos^2 x$ or $\sin^2 x + \cos^2 x$.

Treat $\sin x$ as one single thing, like a letter $s$. You can factor $\sin^2 x + \sin x$ into $\sin x(\sin x + 1)$, just like $s^2 + s$. But you cannot pull $\sin x$ apart.

## Is it an identity? Test it

Put in one angle, such as 30°, and compare the two sides.

- If they **differ**, it is *not* an identity. You are done.
- If they **agree**, it may be one. One success is not a proof. You need algebra for that.

:::widget graph
title: Two sides, one curve?
x: -6.3 6.3
y: -2.2 2.2
pi: yes
fn: sin(2 * x) ; cv
fn: a * sin(x) * cos(x) ; tan
s: a | Number in front of sin x cos x | 0 | 3 | 0.5 | 1
read: Teal: sin 2x. Green dashes: {a} sin x cos x. They match at only one setting.
caption: When two sides are an identity, their graphs lie on top of each other everywhere. Find the number that does it.
:::

:::example
title: Simplify $\dfrac{\sin x}{\csc x} + \dfrac{\cos x}{\sec x}$.

1. Dividing by $\csc x$ is multiplying by $\sin x$. The first part is $\sin^2 x$.
   why: Cosecant is 1 over sine, so dividing by it flips it.
   uses: [pre-recip]

2. In the same way, the second part is $\cos^2 x$.
   why: Secant is 1 over cosine.
   uses: [pre-recip]

3. $\sin^2 x + \cos^2 x = 1$.
   why: The Pythagorean identity.
   uses: [pre-pythid]

4. The whole thing is just **1**.
   why: So for every angle where it has a value, this expression equals 1.
   uses: []
:::

:::practice
q: Simplify $\sec x\cot x$.
answer: $\dfrac{1}{\cos x} \times \dfrac{\cos x}{\sin x} = \dfrac{1}{\sin x} =$ **$\csc x$**.
:::

:::problems
q: Is $x + x = 2x$ an identity?
answer: **Yes.** It is true for every number.

q: Is $\sin x = 0$ an identity?
answer: **No.** It is true only at $0, \pi, 2\pi$ and so on.

q: Simplify $\sin x\cot x$.
answer: $\sin x \times \dfrac{\cos x}{\sin x} =$ **$\cos x$**.

q: Simplify $\cos x\tan x$.
answer: **$\sin x$**

q: Simplify $\sec x\cos x$.
answer: **1**

q: Simplify $\dfrac{\tan x}{\sin x}$.
answer: $\dfrac{\sin x}{\cos x} \times \dfrac{1}{\sin x} = \dfrac{1}{\cos x} =$ **$\sec x$**.

q: Simplify $\dfrac{\sin^2 x}{1 - \sin^2 x}$.
answer: $\dfrac{\sin^2 x}{\cos^2 x} =$ **$\tan^2 x$**.

q: Simplify $(1 - \cos x)(1 + \cos x)$.
answer: $1 - \cos^2 x =$ **$\sin^2 x$**.

q: Simplify $\sin^2 x + \cos^2 x + \tan^2 x$.
answer: $1 + \tan^2 x =$ **$\sec^2 x$**.

q: Factor $\sin^2 x - \sin x$.
answer: **$\sin x(\sin x - 1)$**

q: Factor and simplify $\cos x - \cos x\sin^2 x$.
answer: $\cos x(1 - \sin^2 x) =$ **$\cos^3 x$**.

q: Simplify $\dfrac{\sec x}{\csc x}$.
answer: $\dfrac{1}{\cos x} \times \sin x =$ **$\tan x$**.

q: Show with one angle that $\sin(x + 90°) = \sin x + 1$ is not an identity.
answer: Try $x = 90°$. The left side is $\sin 180° = 0$. The right side is $1 + 1 = 2$. **They differ, so it is not an identity.**

q: Simplify $(\sin x + \cos x)^2 - 2\sin x\cos x$.
answer: $\sin^2 x + 2\sin x\cos x + \cos^2 x - 2\sin x\cos x =$ **1**.
:::
