---
id: pre-ideq
title: Equations that need an identity
prereqs: [pre-quadeq, pre-double]
big: If an equation mixes two trig functions or two angles, use an identity to get down to one.
recap: Trade until only one function of one angle is left. Use $\sin^2 x = 1 - \cos^2 x$ to change the function, and the double-angle rules to change $2x$ into $x$. If you squared both sides on the way, check every answer in the original equation.
check:
  q: Which swap helps with $2\sin^2 x + 3\cos x = 0$?
  options: ["$\cos x = \sqrt{1 - \sin^2 x}$", "$\sin^2 x = 1 - \cos^2 x$", "$\sin 2x = 2\sin x\cos x$", "$\tan x = \tfrac{\sin x}{\cos x}$"]
  answer: 1
  why: That swap turns everything into cosines and gives a quadratic in $\cos x$. Swapping the cosine brings in a square root, which makes things worse.
---

## Two languages in one sentence

$2\sin^2 x + 3\cos x = 0$ has both a sine and a cosine. You cannot call both of them by one letter. So translate one into the other.

The squared one is easy to translate:

$$2(1 - \cos^2 x) + 3\cos x = 0$$

Multiply out and change all the signs:

$$2\cos^2 x - 3\cos x - 2 = 0$$

It is a quadratic in $\cos x$. It factors into $(2\cos x + 1)(\cos x - 2) = 0$. A cosine cannot be 2. So $\cos x = -\tfrac{1}{2}$, and $x = \tfrac{2\pi}{3}$ or $\tfrac{4\pi}{3}$.

## Two things to match

**One function.** If you see a square of one and a plain copy of the other, trade the *square*.

**One angle.** If you see both $2x$ and $x$, use a double-angle rule to get rid of the $2x$.

| You see | Try |
|---|---|
| $\sin^2 x$ with $\cos x$ | $\sin^2 x = 1 - \cos^2 x$ |
| $\sin 2x$ with $\sin x$ or $\cos x$ | $\sin 2x = 2\sin x\cos x$ |
| $\cos 2x$ with $\sin x$ | $\cos 2x = 1 - 2\sin^2 x$ |
| $\cos 2x$ with $\cos x$ | $\cos 2x = 2\cos^2 x - 1$ |
| $\sin x = (\text{number})\cos x$ | divide by $\cos x$ to get $\tan x$ |

The last one looks like the division you were warned about. It is safe here. If $\cos x$ were 0, then $\sin x$ would have to be 0 as well, and that never happens at the same angle.

## When you have to square

$\sin x + \cos x = 1$ has no square to trade. One way is to square both sides:

$$1 + 2\sin x\cos x = 1 \quad\text{so}\quad \sin 2x = 0$$

That gives $0, \tfrac{\pi}{2}, \pi, \tfrac{3\pi}{2}$. But squaring can let in {{extraneous|false answers}}. Test each. At $\pi$: $0 + (-1) = -1$. No. At $\tfrac{3\pi}{2}$: $-1 + 0 = -1$. No. Only $0$ and $\tfrac{\pi}{2}$ are true.

:::example
title: Solve $\cos 2x = \sin x$ from 0 to $2\pi$.

1. There are two angles, $2x$ and $x$. The other term is a sine, so use $\cos 2x = 1 - 2\sin^2 x$.
   why: This form leaves only sines of $x$.
   uses: [pre-double]

2. $1 - 2\sin^2 x = \sin x$, so $2\sin^2 x + \sin x - 1 = 0$.
   why: Move everything to one side.
   uses: []

3. $(2\sin x - 1)(\sin x + 1) = 0$.
   why: Factor it like $2s^2 + s - 1$.
   uses: [pre-quadeq]

4. $\sin x = \dfrac{1}{2}$ gives $\dfrac{\pi}{6}$ and $\dfrac{5\pi}{6}$. $\sin x = -1$ gives $\dfrac{3\pi}{2}$.
   why: Solve each small equation on the circle.
   uses: [pre-quadeq]

5. The answers are **$\tfrac{\pi}{6}, \tfrac{5\pi}{6}, \tfrac{3\pi}{2}$**.
   why: Check one: $\cos\frac{\pi}{3} = \frac{1}{2}$ and $\sin\frac{\pi}{6} = \frac{1}{2}$.
   uses: []
:::

:::practice
q: Solve $\sin 2x = \cos x$ from 0 to $2\pi$.
answer: $2\sin x\cos x - \cos x = 0$, so $\cos x(2\sin x - 1) = 0$: **$\tfrac{\pi}{6}, \tfrac{\pi}{2}, \tfrac{5\pi}{6}, \tfrac{3\pi}{2}$**.
:::

:::problems
q: Solve $\sin x = \cos x$ from 0 to $2\pi$.
answer: Divide by $\cos x$: $\tan x = 1$. **$\tfrac{\pi}{4}$ and $\tfrac{5\pi}{4}$**.

q: Solve $\sin x = -\sqrt{3}\cos x$ from 0 to $2\pi$.
answer: $\tan x = -\sqrt{3}$: **$\tfrac{2\pi}{3}$ and $\tfrac{5\pi}{3}$**.

q: Solve $\cos^2 x = 1 - \sin x$ from 0 up to, but not including, $2\pi$.
answer: $1 - \sin^2 x = 1 - \sin x$, so $\sin x(\sin x - 1) = 0$: **$0, \tfrac{\pi}{2}, \pi$**.

q: Solve $2\cos^2 x = 1 + \sin x$ from 0 to $2\pi$.
answer: $2 - 2s^2 = 1 + s$, so $2s^2 + s - 1 = 0$ and $(2s - 1)(s + 1) = 0$: **$\tfrac{\pi}{6}, \tfrac{5\pi}{6}, \tfrac{3\pi}{2}$**.

q: Solve $\sin 2x = \sin x$ from 0 up to, but not including, $2\pi$.
answer: $\sin x(2\cos x - 1) = 0$: **$0, \tfrac{\pi}{3}, \pi, \tfrac{5\pi}{3}$**.

q: Solve $\cos 2x = \cos x$ from 0 up to, but not including, $2\pi$.
answer: $2c^2 - c - 1 = 0$, so $(2c + 1)(c - 1) = 0$: **$0, \tfrac{2\pi}{3}, \tfrac{4\pi}{3}$**.

q: Solve $\cos 2x + \sin^2 x = 0$ from 0 to $2\pi$.
answer: $1 - 2\sin^2 x + \sin^2 x = 0$, so $\sin^2 x = 1$: **$\tfrac{\pi}{2}$ and $\tfrac{3\pi}{2}$**.

q: Solve $\sec^2 x = 2\tan x$ from 0 to $2\pi$.
answer: $1 + \tan^2 x = 2\tan x$, so $(\tan x - 1)^2 = 0$: **$\tfrac{\pi}{4}$ and $\tfrac{5\pi}{4}$**.

q: Solve $\sin x\cos x = \tfrac{1}{4}$ from 0 to $\pi$.
answer: $\sin 2x = \tfrac{1}{2}$, so $2x = \tfrac{\pi}{6}$ or $\tfrac{5\pi}{6}$: **$\tfrac{\pi}{12}$ and $\tfrac{5\pi}{12}$**.

q: Solve $\cos 2x = 3\sin x + 2$ from 0 to $2\pi$.
answer: $1 - 2s^2 = 3s + 2$, so $2s^2 + 3s + 1 = 0$ and $(2s + 1)(s + 1) = 0$: **$\tfrac{7\pi}{6}, \tfrac{3\pi}{2}, \tfrac{11\pi}{6}$**.

q: Solve $\sin x - \cos x = 1$ from 0 to $2\pi$ by squaring, and check.
answer: $1 - 2\sin x\cos x = 1$, so $\sin 2x = 0$. Of $0, \tfrac{\pi}{2}, \pi, \tfrac{3\pi}{2}$ and $2\pi$, only two pass the check: **$\tfrac{\pi}{2}$ and $\pi$**.

q: Solve $3\sin x = 2\cos x$ from 0° to 360°.
answer: $\tan x = \tfrac{2}{3}$: **about 33.7° and 213.7°**.
:::
