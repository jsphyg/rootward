---
id: pre-sumcos
title: Sine and cosine of a sum
prereqs: [pre-symmetry, pre-exact]
big: You cannot split $\sin(a + b)$ into $\sin a + \sin b$, but there is an exact rule that does split it.
recap: $\sin(a + b) = \sin a\cos b + \cos a\sin b$ and $\cos(a + b) = \cos a\cos b - \sin a\sin b$. For $a - b$, change the sign in the middle. Sine mixes the two functions and keeps the sign. Cosine keeps them apart and flips the sign.
check:
  q: Which equals $\cos(x + y)$?
  options: ["$\cos x + \cos y$", "$\cos x\cos y + \sin x\sin y$", "$\cos x\cos y - \sin x\sin y$", "$\sin x\cos y + \cos x\sin y$"]
  answer: 2
  why: For cosine, the pairs stay together and the sign flips. $\cos x + \cos y$ is the tempting mistake: try x = y = 0 and you get 2. The one with a plus is $\cos(x - y)$.
---

## The mistake everyone makes once

Is $\sin(30° + 60°)$ the same as $\sin 30° + \sin 60°$?

- Left: $\sin 90° = 1$.
- Right: $0.5 + 0.866 = 1.366$.

No. A sine cannot even be 1.366. Sine is not multiplication, so you cannot share it out over a sum.

But there is a true rule.

$$\sin(a + b) = \sin a\cos b + \cos a\sin b$$

$$\cos(a + b) = \cos a\cos b - \sin a\sin b$$

Test the first with 30° and 60°: $\tfrac{1}{2} \times \tfrac{1}{2} + \tfrac{\sqrt{3}}{2} \times \tfrac{\sqrt{3}}{2} = \tfrac{1}{4} + \tfrac{3}{4} = 1$. It works.

## For a difference

Put $-b$ in place of $b$. Sine flips its sign and cosine does not.

$$\sin(a - b) = \sin a\cos b - \cos a\sin b$$

$$\cos(a - b) = \cos a\cos b + \sin a\sin b$$

**How to remember them.** *Sine is friendly:* it mixes sine with cosine, and it keeps the sign you gave it. *Cosine is stubborn:* it keeps cosines with cosines, and it flips the sign.

## Why it is true

Put two points on the unit circle, one at angle $a$ and one at angle $b$. How far apart are they? You can work out the square of that distance in two ways.

**From the coordinates:** $(\cos a - \cos b)^2 + (\sin a - \sin b)^2$. Multiply out, use $\sin^2 + \cos^2 = 1$ twice, and you get

$$2 - 2(\cos a\cos b + \sin a\sin b)$$

**After turning the picture:** turn the whole circle back by $b$. The points are now at angles $a - b$ and 0. Turning does not change distances. The same work gives

$$2 - 2\cos(a - b)$$

The two must be equal. So $\cos(a - b) = \cos a\cos b + \sin a\sin b$. The other three rules follow from this one with mirror angles.

## New exact values

The rule gives exact values for angles like 75° and 15°, because $75 = 45 + 30$ and $15 = 45 - 30$.

:::example
title: Find the exact value of $\cos 75°$.

1. Write $75° = 45° + 30°$.
   why: Both are angles with known exact values.
   uses: [pre-exact]

2. $\cos 75° = \cos 45°\cos 30° - \sin 45°\sin 30°$.
   why: The rule for the cosine of a sum. The sign flips.
   uses: []

3. $= \dfrac{\sqrt{2}}{2} \times \dfrac{\sqrt{3}}{2} - \dfrac{\sqrt{2}}{2} \times \dfrac{1}{2}$.
   why: Put in the exact values.
   uses: [pre-exact]

4. $\cos 75° = \dfrac{\sqrt{6} - \sqrt{2}}{4} \approx 0.259$.
   why: Combine over 4. It is small, as it should be so close to 90°.
   uses: []
:::

:::practice
q: Find the exact value of $\sin 75°$.
answer: $\sin 45°\cos 30° + \cos 45°\sin 30° = \dfrac{\sqrt{6}}{4} + \dfrac{\sqrt{2}}{4} =$ **$\dfrac{\sqrt{6} + \sqrt{2}}{4}$**, about 0.966.
:::

:::problems
q: Write $\sin(x + y)$ without a sum inside.
answer: **$\sin x\cos y + \cos x\sin y$**

q: Write $\sin(x - y)$ without a difference inside.
answer: **$\sin x\cos y - \cos x\sin y$**

q: Find $\sin 15°$ exactly, using $45 - 30$.
answer: $\dfrac{\sqrt{2}}{2} \times \dfrac{\sqrt{3}}{2} - \dfrac{\sqrt{2}}{2} \times \dfrac{1}{2} =$ **$\dfrac{\sqrt{6} - \sqrt{2}}{4}$**.

q: Find $\cos 15°$ exactly.
answer: $\cos 45°\cos 30° + \sin 45°\sin 30° =$ **$\dfrac{\sqrt{6} + \sqrt{2}}{4}$**.

q: Find $\sin 105°$ exactly, using $60 + 45$.
answer: $\dfrac{\sqrt{3}}{2} \times \dfrac{\sqrt{2}}{2} + \dfrac{1}{2} \times \dfrac{\sqrt{2}}{2} =$ **$\dfrac{\sqrt{6} + \sqrt{2}}{4}$**.

q: Work out $\sin 20°\cos 10° + \cos 20°\sin 10°$ exactly.
answer: It is the sum rule read backwards: $\sin 30° =$ **$\tfrac{1}{2}$**.

q: Work out $\cos 80°\cos 20° + \sin 80°\sin 20°$ exactly.
answer: $\cos(80° - 20°) = \cos 60° =$ **$\tfrac{1}{2}$**.

q: Simplify $\sin(x + \pi)$ with the rule.
answer: $\sin x\cos\pi + \cos x\sin\pi = -\sin x + 0 =$ **$-\sin x$**.

q: Simplify $\cos\left(x + \tfrac{\pi}{2}\right)$ with the rule.
answer: $\cos x \times 0 - \sin x \times 1 =$ **$-\sin x$**.

q: Write $\sin\left(x + \tfrac{\pi}{3}\right)$ in terms of $\sin x$ and $\cos x$.
answer: **$\tfrac{1}{2}\sin x + \tfrac{\sqrt{3}}{2}\cos x$**

q: $\sin a = \tfrac{3}{5}$ and $\sin b = \tfrac{5}{13}$, both sharp. Find $\sin(a + b)$.
answer: $\cos a = \tfrac{4}{5}$ and $\cos b = \tfrac{12}{13}$. $\tfrac{3}{5} \times \tfrac{12}{13} + \tfrac{4}{5} \times \tfrac{5}{13} = \tfrac{36 + 20}{65} =$ **$\tfrac{56}{65}$**.

q: For the same angles, find $\cos(a + b)$.
answer: $\tfrac{4}{5} \times \tfrac{12}{13} - \tfrac{3}{5} \times \tfrac{5}{13} = \tfrac{48 - 15}{65} =$ **$\tfrac{33}{65}$**.

q: Use the rule to rewrite $\sin(x + h) - \sin x$. (Calculus needs this.)
answer: $\sin x\cos h + \cos x\sin h - \sin x =$ **$\sin x(\cos h - 1) + \cos x\sin h$**.
:::
