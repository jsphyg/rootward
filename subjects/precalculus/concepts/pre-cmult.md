---
id: pre-cmult
title: Multiplying is turning
prereqs: [pre-cplane, pre-sumcos]
big: To multiply two complex numbers, multiply their lengths and add their angles.
recap: In polar form, the product has length $r_1 r_2$ and angle $\theta_1 + \theta_2$. To divide, divide the lengths and subtract the angles. So multiplying by $i$ is a quarter turn, because $i$ has length 1 and angle 90°.
check:
  q: $z$ has length 3 and angle 40°. $w$ has length 2 and angle 50°. What is $zw$?
  options: ["$6i$", "6", "$5i$", "$-6$"]
  answer: 0
  why: The length is 3 × 2 = 6 and the angle is 40° + 50° = 90°. That is 6 straight up, which is 6i. Adding the lengths gives 5.
---

## What does multiplying by $i$ do?

Start with 3. Multiply by $i$ again and again.

$$3 \to 3i \to -3 \to -3i \to 3$$

On the plane: right, up, left, down, right. Each step is a **quarter turn**.

That makes sense of the strangest fact about $i$. Why is $i^2 = -1$? Because two quarter turns make a half turn, and a half turn takes 1 to $-1$. There is nothing mysterious in it.

## The rule for any two

Every complex number is an instruction: *stretch this much, and turn this far.* Do one, then the other. The stretches multiply. The turns add.

$$r_1(\cos\theta_1 + i\sin\theta_1) \times r_2(\cos\theta_2 + i\sin\theta_2) = r_1r_2\left(\cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2)\right)$$

:::widget cplx
mode: times
caption: The teal number is 2 + i. The gray one is the multiplier. The orange one is their product: turned and stretched.
:::

## Why it works

Multiply out two numbers of length 1:

$$(\cos a + i\sin a)(\cos b + i\sin b) = \cos a\cos b + i\cos a\sin b + i\sin a\cos b + i^2\sin a\sin b$$

Since $i^2 = -1$, collect the parts:

$$(\cos a\cos b - \sin a\sin b) + i(\sin a\cos b + \cos a\sin b)$$

Look closely. Those are the rules for $\cos(a + b)$ and $\sin(a + b)$. The sum formulas were hiding inside the multiplication all along.

## Dividing

Undo it. **Divide the lengths and subtract the angles.**

$$\frac{r_1}{r_2}\left(\cos(\theta_1 - \theta_2) + i\sin(\theta_1 - \theta_2)\right)$$

## Which form should I use?

- Adding or taking away: use $a + bi$.
- Multiplying, dividing or powers: use polar.

:::example
title: Multiply $(1 + i)(\sqrt{3} + i)$ in both ways and compare.

1. Polar forms: $1 + i$ has length $\sqrt{2}$ and angle 45°. $\sqrt{3} + i$ has length 2 and angle 30°.
   why: Turn each number into a stretch and a turn.
   uses: [pre-cplane]

2. The product has length $2\sqrt{2} \approx 2.83$ and angle 75°.
   why: Multiply the lengths, add the angles.
   uses: []

3. The ordinary way: $\sqrt{3} + i + \sqrt{3}\,i + i^2 = (\sqrt{3} - 1) + (\sqrt{3} + 1)i \approx 0.73 + 2.73i$.
   why: Expand the brackets and use $i^2 = -1$.
   uses: []

4. Check: $2\sqrt{2}\cos 75° \approx 0.73$ and $2\sqrt{2}\sin 75° \approx 2.73$. **They agree.**
   why: As a bonus, this gives an exact value for $\cos 75°$.
   uses: [pre-sumcos]
:::

:::practice
q: Multiply $4(\cos 20° + i\sin 20°)$ by $3(\cos 70° + i\sin 70°)$ and write the answer as $a + bi$.
answer: Length 12, angle 90°: **$12i$**.
:::

:::problems
q: Lengths 2 and 5, angles 30° and 60°. Find the product as $a + bi$.
answer: Length 10, angle 90°: **$10i$**.

q: Lengths 3 and 3, angles 100° and 80°. Find the product.
answer: Length 9, angle 180°: **$-9$**.

q: Lengths 4 and $\tfrac{1}{2}$, angles 50° and 10°. Find the product.
answer: Length 2, angle 60°: **$1 + \sqrt{3}\,i$**.

q: Divide a number of length 12 and angle 140° by one of length 3 and angle 50°.
answer: Length 4, angle 90°: **$4i$**.

q: Divide a number of length 6 and angle 20° by one of length 2 and angle 80°.
answer: Length 3, angle $-60°$: **$\tfrac{3}{2} - \tfrac{3\sqrt{3}}{2}i$**.

q: What does multiplying by $-1$ do on the plane?
answer: Length 1, angle 180°: **a half turn**.

q: What does multiplying by $-i$ do on the plane?
answer: Length 1, angle $-90°$: **a quarter turn clockwise**.

q: What does multiplying by 3 do on the plane?
answer: Angle 0: **it stretches by 3 with no turn**.

q: Turn the point $(4, 1)$ by 90° counterclockwise, using multiplication.
answer: $i(4 + i) = 4i + i^2 = -1 + 4i$: **$(-1, 4)$**.

q: Which number turns a point by 45° without stretching it?
answer: $\cos 45° + i\sin 45° =$ **$\tfrac{\sqrt{2}}{2} + \tfrac{\sqrt{2}}{2}i$**.

q: $|z| = 5$ and $|w| = 0.4$. What is $|zw|$?
answer: **2**

q: Multiply $z = a + bi$ by its conjugate. What do you get, in terms of lengths and angles?
answer: The angles cancel and the lengths multiply: **$|z|^2$**, a plain real number.
:::
