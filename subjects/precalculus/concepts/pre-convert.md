---
id: pre-convert
title: Between degrees and radians
prereqs: [pre-radian, algebra:alg-fracprod]
big: Since 180° and $\pi$ radians are the same turn, one fraction switches between them.
recap: To turn degrees into radians, multiply by $\dfrac{\pi}{180}$. To turn radians into degrees, multiply by $\dfrac{180}{\pi}$. The unit you want goes on top. For example, $60° = 60 \times \dfrac{\pi}{180} = \dfrac{\pi}{3}$.
check:
  q: What is 150° in radians?
  options: ["$\tfrac{6\pi}{5}$", "$\tfrac{2\pi}{3}$", "$\tfrac{5\pi}{6}$", "$150\pi$"]
  answer: 2
  why: $150 \times \frac{\pi}{180} = \frac{150\pi}{180}$, and both numbers divide by 30. $\tfrac{6\pi}{5}$ is upside down and is more than a half turn. $\tfrac{2\pi}{3}$ is 120°.
---

## One fact does it all

A half turn is 180°. It is also $\pi$ radians. So

$$180° = \pi \text{ radians}$$

This works like 12 inches = 1 foot. To change units, multiply by a fraction whose top and bottom are equal. That is multiplying by 1, so the angle itself does not change.

- **Degrees to radians:** multiply by $\dfrac{\pi}{180}$.
- **Radians to degrees:** multiply by $\dfrac{180}{\pi}$.

**How to remember which:** the unit you *want* goes on top. The unit you want to *lose* goes on the bottom, where it cancels.

## Reduce the fraction

$$240° = 240 \times \frac{\pi}{180} = \frac{240\pi}{180} = \frac{4\pi}{3}$$

Divide the top and the bottom by the same number, here 60. Leave the $\pi$ alone.

Going back, the $\pi$ cancels:

$$\frac{4\pi}{3} \times \frac{180°}{\pi} = \frac{4 \times 180°}{3} = 240°$$

**A shortcut for this direction:** put 180° wherever you see $\pi$. So $\dfrac{4\pi}{3}$ becomes $\dfrac{4 \times 180°}{3} = 240°$.

## Think in pieces of a half turn

You do not need to convert every time. Learn four building blocks.

| Degrees | Radians |
|---|---|
| 30° | $\tfrac{\pi}{6}$ |
| 45° | $\tfrac{\pi}{4}$ |
| 60° | $\tfrac{\pi}{3}$ |
| 90° | $\tfrac{\pi}{2}$ |

Then count. $\dfrac{5\pi}{6}$ is five of the 30° pieces: 150°. And $\dfrac{3\pi}{4}$ is three 45° pieces: 135°.

*Notice: a bigger number on the bottom means a smaller angle. $\tfrac{\pi}{6}$ is smaller than $\tfrac{\pi}{3}$.*

## With no $\pi$ in sight

An angle of 2 radians has no $\pi$ in it. Convert it the same way: $2 \times \dfrac{180°}{\pi} \approx 114.6°$.

:::example
title: Put these in order from smallest to largest: 100°, $\tfrac{\pi}{2}$, 2 radians, $\tfrac{3\pi}{5}$.

1. Turn everything into degrees. $\dfrac{\pi}{2} = 90°$.
   why: You can compare only when the units match.
   uses: [pre-radian]

2. $2 \times \dfrac{180°}{\pi} \approx 114.6°$.
   why: Degrees on top, because degrees are what we want.
   uses: [algebra:alg-fracprod]

3. $\dfrac{3\pi}{5} = \dfrac{3 \times 180°}{5} = 108°$.
   why: Put 180° in place of $\pi$.
   uses: []

4. The order is **$\tfrac{\pi}{2}$, 100°, $\tfrac{3\pi}{5}$, 2 radians**.
   why: 90, 100, 108, 114.6.
   uses: []
:::

:::practice
q: Write 225° in radians, reduced.
answer: $\dfrac{225\pi}{180}$. Divide both by 45: **$\tfrac{5\pi}{4}$**.
:::

:::problems
q: Write 180° in radians.
answer: **$\pi$**

q: Write 45° in radians.
answer: $\dfrac{45\pi}{180} =$ **$\tfrac{\pi}{4}$**.

q: Write 120° in radians.
answer: $\dfrac{120\pi}{180} =$ **$\tfrac{2\pi}{3}$**.

q: Write 270° in radians.
answer: **$\tfrac{3\pi}{2}$**

q: Write 330° in radians.
answer: $\dfrac{330\pi}{180} =$ **$\tfrac{11\pi}{6}$**.

q: Write 72° in radians.
answer: $\dfrac{72\pi}{180} =$ **$\tfrac{2\pi}{5}$**.

q: Write $\tfrac{\pi}{3}$ in degrees.
answer: $\dfrac{180°}{3} =$ **60°**.

q: Write $\tfrac{7\pi}{6}$ in degrees.
answer: $\dfrac{7 \times 180°}{6} =$ **210°**.

q: Write $\tfrac{5\pi}{4}$ in degrees.
answer: $\dfrac{5 \times 180°}{4} =$ **225°**.

q: Write $\tfrac{\pi}{12}$ in degrees.
answer: **15°**

q: Write 3 radians in degrees.
answer: $3 \times \dfrac{180}{\pi} \approx$ **171.9°**.

q: Write 20° in radians as a decimal.
answer: $20 \times \dfrac{\pi}{180} \approx$ **0.349**.

q: Write $-90°$ in radians.
answer: **$-\tfrac{\pi}{2}$**. The minus sign only says which way to turn.

q: A student writes 60° = $\tfrac{180}{60\pi}$. What should it be?
answer: The degrees go on top with $\pi$: $\dfrac{60\pi}{180} =$ **$\tfrac{\pi}{3}$**.
:::
