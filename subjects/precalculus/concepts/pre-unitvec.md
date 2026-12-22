---
id: pre-unitvec
title: Unit vectors
prereqs: [pre-vecadd]
big: A unit vector is an arrow of length 1, so it carries a direction and nothing else.
recap: To make a unit vector, divide a vector by its own length. The result points the same way and has length 1. The two standard ones are $\mathbf{i} = \langle 1, 0 \rangle$ and $\mathbf{j} = \langle 0, 1 \rangle$, so $\langle 3, 4 \rangle$ can be written $3\mathbf{i} + 4\mathbf{j}$.
check:
  q: Which is a unit vector in the direction of $\langle 3, 4 \rangle$?
  options: ["$\langle \tfrac{3}{5}, \tfrac{4}{5} \rangle$", "$\langle 1, 1 \rangle$", "$\langle \tfrac{3}{7}, \tfrac{4}{7} \rangle$", "$\langle 15, 20 \rangle$"]
  answer: 0
  why: The length of ⟨3, 4⟩ is 5, so divide each part by 5. Dividing by 7, the sum of the parts, gives a length less than 1. ⟨1, 1⟩ has length √2 and a different direction.
---

## Direction only

"Go 6 miles, that way." The *6 miles* is a length. The *that way* is a direction. Can you hold the direction as a vector by itself?

Yes. Use an arrow of length exactly 1. It is a {{unit-vector|unit vector}}. Multiply it by 6 and you have "6 miles, that way".

## How to make one

Divide the vector by its own length.

$$\mathbf{u} = \frac{\mathbf{v}}{|\mathbf{v}|}$$

For $\langle 3, 4 \rangle$ the length is 5, so $\mathbf{u} = \left\langle \tfrac{3}{5}, \tfrac{4}{5} \right\rangle$.

**Why it works.** Dividing by a positive number shrinks an arrow without turning it. And anything divided by its own length has length 1. Check: $\sqrt{\tfrac{9}{25} + \tfrac{16}{25}} = 1$.

## An arrow of any length you like

Want length 20 in the direction of $\langle 3, 4 \rangle$? First make the unit vector, then multiply:

$$20\left\langle \tfrac{3}{5}, \tfrac{4}{5} \right\rangle = \langle 12, 16 \rangle$$

This two-step move is very common: **strip the length, then put on a new one.**

## Unit vectors and the unit circle

Draw a unit vector from the origin. Its tip is 1 away from the center. So it lies on the unit circle, and

$$\mathbf{u} = \langle \cos\theta, \sin\theta \rangle$$

Every unit vector has this form. The unit circle *is* the set of all directions.

## The names i and j

- $\mathbf{i} = \langle 1, 0 \rangle$: one step to the right.
- $\mathbf{j} = \langle 0, 1 \rangle$: one step up.

Any vector can be built from them: $\langle 5, -2 \rangle = 5\mathbf{i} - 2\mathbf{j}$. It is only another way to write the parts. Physics books use it a lot. This $\mathbf{i}$ has nothing to do with the imaginary number.

:::example
title: A drone at $(2, 1)$ flies straight toward $(10, 7)$ at 5 meters per second. Write its velocity as a vector, and find where it is after 1.4 seconds.

1. The direction: $\langle 10 - 2, 7 - 1 \rangle = \langle 8, 6 \rangle$.
   why: End minus start.
   uses: []

2. Its length is $\sqrt{64 + 36} = 10$, so the unit vector is $\langle 0.8, 0.6 \rangle$.
   why: Strip the length to leave the direction.
   uses: []

3. Velocity: $5\langle 0.8, 0.6 \rangle = \langle 4, 3 \rangle$.
   why: Put on the length you want, which is the speed.
   uses: [pre-vecadd]

4. In 1.4 seconds it moves $1.4\langle 4, 3 \rangle = \langle 5.6, 4.2 \rangle$.
   why: Speed times time, for each part.
   uses: [pre-vecadd]

5. It is at **$(7.6, 5.2)$**.
   why: Add the move to the start.
   uses: []
:::

:::practice
q: Find a unit vector in the direction of $\langle -5, 12 \rangle$.
answer: The length is 13: **$\left\langle -\tfrac{5}{13}, \tfrac{12}{13} \right\rangle$**.
:::

:::problems
q: Is $\langle 0.6, 0.8 \rangle$ a unit vector?
answer: $0.36 + 0.64 = 1$. **Yes.**

q: Is $\langle 1, 1 \rangle$ a unit vector?
answer: Its length is $\sqrt{2}$. **No.**

q: Find a unit vector in the direction of $\langle 8, 0 \rangle$.
answer: **$\langle 1, 0 \rangle$**

q: Find a unit vector in the direction of $\langle 1, 1 \rangle$.
answer: Divide by $\sqrt{2}$: **$\left\langle \tfrac{\sqrt{2}}{2}, \tfrac{\sqrt{2}}{2} \right\rangle$**.

q: Find a unit vector in the direction of $\langle 2, -1 \rangle$.
answer: Divide by $\sqrt{5}$: **$\left\langle \tfrac{2\sqrt{5}}{5}, -\tfrac{\sqrt{5}}{5} \right\rangle$**.

q: Find a unit vector *opposite* to $\langle 3, 4 \rangle$.
answer: **$\left\langle -\tfrac{3}{5}, -\tfrac{4}{5} \right\rangle$**

q: Find a vector of length 10 in the direction of $\langle -3, 4 \rangle$.
answer: $10\left\langle -\tfrac{3}{5}, \tfrac{4}{5} \right\rangle =$ **$\langle -6, 8 \rangle$**.

q: Find a vector of length 7 in the direction of $\langle 0, -2 \rangle$.
answer: **$\langle 0, -7 \rangle$**

q: Write $\langle -4, 9 \rangle$ with $\mathbf{i}$ and $\mathbf{j}$.
answer: **$-4\mathbf{i} + 9\mathbf{j}$**

q: Work out $(2\mathbf{i} + 3\mathbf{j}) + (5\mathbf{i} - \mathbf{j})$ and write it in brackets.
answer: $7\mathbf{i} + 2\mathbf{j}$, which is **$\langle 7, 2 \rangle$**.

q: Write the unit vector at 120°.
answer: $\langle \cos 120°, \sin 120° \rangle =$ **$\left\langle -\tfrac{1}{2}, \tfrac{\sqrt{3}}{2} \right\rangle$**.

q: Why is there no unit vector in the direction of $\langle 0, 0 \rangle$?
answer: **It has no direction, and its length is 0, so you would divide by zero.**
:::
