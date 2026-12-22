---
id: pre-demoivre
title: Powers of a complex number
prereqs: [pre-cmult]
big: To raise a complex number to a power, raise its length to that power and multiply its angle.
recap: De Moivre's theorem says $\left(r(\cos\theta + i\sin\theta)\right)^n = r^n(\cos n\theta + i\sin n\theta)$. It is just repeated multiplication: the lengths multiply $n$ times, and the angle is added $n$ times.
check:
  q: $z$ has length 2 and angle 30°. What is $z^3$?
  options: ["$6i$", "8", "$8i$", "$2i$"]
  answer: 2
  why: The length is 2³ = 8 and the angle is 3 × 30° = 90°, straight up. 6 comes from multiplying 2 by 3, but lengths are raised to the power.
---

## Ten multiplications in one step

What is $(1 + i)^{10}$? You could multiply ten times. Or you could think of $1 + i$ as an instruction.

It has length $\sqrt{2}$ and angle 45°. So each multiplication stretches by $\sqrt{2}$ and turns by 45°. Do that ten times:

- Length: $(\sqrt{2})^{10} = 2^5 = 32$.
- Angle: $10 \times 45° = 450°$, which is the same as 90°.

So $(1 + i)^{10} = 32i$. Done.

## The rule

$$\left(r(\cos\theta + i\sin\theta)\right)^n = r^n(\cos n\theta + i\sin n\theta)$$

It is named after Abraham de Moivre, a French mathematician who worked in London in the 1700s.

:::widget cplx
mode: powers
caption: Each dot is the next power. If the length is more than 1 they spiral out. If it is less than 1 they spiral in. At exactly 1 they go around the circle forever.
:::

*Notice: equal turns and equal stretches make a spiral.*

## What the length decides

| length of $z$ | the powers |
|---|---|
| more than 1 | grow without limit |
| exactly 1 | stay on the unit circle |
| less than 1 | shrink toward 0 |

## Negative powers

The rule works for these too. $z^{-1}$ has length $\dfrac{1}{r}$ and angle $-\theta$. It is the instruction that undoes $z$.

## A gift: formulas for triple angles

Take a number of length 1 and cube it in two ways. By the rule, you get $\cos 3\theta + i\sin 3\theta$. By multiplying out, you get something with $\cos^3\theta$ and $\sin^3\theta$. Match the real parts:

$$\cos 3\theta = \cos^3\theta - 3\cos\theta\sin^2\theta$$

A long piece of trigonometry becomes a short piece of algebra.

:::example
title: Find $(-1 + \sqrt{3}\,i)^4$ in the form $a + bi$.

1. Polar form: length $\sqrt{1 + 3} = 2$, angle 120°.
   why: The point is left and up, with a reference angle of 60°.
   uses: []

2. New length: $2^4 = 16$.
   why: Four stretches by 2.
   uses: [pre-cmult]

3. New angle: $4 \times 120° = 480°$, which is $480 - 360 = 120$ degrees.
   why: Four turns of 120°. Take away the full turn.
   uses: [pre-cmult]

4. $16(\cos 120° + i\sin 120°) = 16\left(-\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}i\right)$.
   why: Go back to the ordinary form.
   uses: []

5. **$(-1 + \sqrt{3}\,i)^4 = -8 + 8\sqrt{3}\,i$**.
   why: Multiply both parts by 16.
   uses: []
:::

:::practice
q: Find $(\sqrt{3} + i)^6$.
answer: Length 2, angle 30°. $2^6 = 64$ and $6 \times 30° = 180°$: **$-64$**.
:::

:::problems
q: Find $i^8$.
answer: $8 \times 90° = 720°$, two full turns: **1**.

q: Find $i^{23}$.
answer: $23 = 4 \times 5 + 3$, and three quarter turns point down: **$-i$**.

q: $z$ has length 3 and angle 45°. Find $z^2$.
answer: Length 9, angle 90°: **$9i$**.

q: $z$ has length 1 and angle 72°. Find $z^5$.
answer: $5 \times 72° = 360°$: **1**.

q: Find $(1 + i)^4$.
answer: Length $(\sqrt{2})^4 = 4$, angle 180°: **$-4$**.

q: Find $(1 - i)^8$.
answer: Length 16, angle $8 \times (-45°) = -360°$: **16**.

q: Find $(1 + \sqrt{3}\,i)^3$.
answer: Length 8, angle $3 \times 60° = 180°$: **$-8$**.

q: Find $(\sqrt{3} - i)^3$.
answer: Length 8, angle $3 \times (-30°) = -90°$: **$-8i$**.

q: Find $(2i)^5$.
answer: Length 32, angle 450°, which is 90°: **$32i$**.

q: $z$ has length 0.5. What happens to $z^n$ as $n$ grows?
answer: **It shrinks toward 0**, spiraling in.

q: Use $\cos 3\theta = \cos^3\theta - 3\cos\theta\sin^2\theta$ to write $\cos 3\theta$ with cosines only.
answer: Swap $\sin^2\theta$ for $1 - \cos^2\theta$: **$4\cos^3\theta - 3\cos\theta$**.

q: Find $\left(\tfrac{\sqrt{2}}{2} + \tfrac{\sqrt{2}}{2}i\right)^{100}$.
answer: Length 1. The angle is $4500° = 12 \times 360° + 180°$: **$-1$**.
:::
