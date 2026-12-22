---
id: pre-project
title: Shadows and work
prereqs: [pre-dot, pre-unitvec]
big: The shadow of one arrow on another tells how much of it points in that direction.
recap: The scalar projection of $\mathbf{a}$ on $\mathbf{b}$ is $\dfrac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{b}|}$. It is how much of $\mathbf{a}$ goes along $\mathbf{b}$. Work, in physics, is the force dotted with the distance moved, so only the part of the push along the path counts.
check:
  q: You pull with 20 newtons at 60° to the path, and move the box 5 meters. How much work do you do?
  options: ["100", "86.6", "50", "25"]
  answer: 2
  why: Only the part along the path counts: 20 cos 60° = 10. Then 10 × 5 = 50. Using the whole pull gives 100. Using the sine gives 86.6.
---

## The sun straight overhead

Hold a stick at a slant with the sun straight above. Its shadow on the ground is shorter than the stick. The shadow is the part of the stick that goes *along the ground*.

The same idea works for any arrow and any direction. The shadow of $\mathbf{a}$ on the line of $\mathbf{b}$ is called the {{projection|projection}}.

:::widget vec
mode: shadow
caption: At 0° the shadow is the whole arrow. At 90° there is none. Past 90° it falls on the other side, and the number is negative.
:::

## Its length

From the right triangle, the shadow is $|\mathbf{a}|\cos\theta$. The dot product already has that inside: $\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos\theta$. Divide by $|\mathbf{b}|$:

$$\text{shadow length} = \frac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{b}|}$$

**You do not need the angle.** The parts are enough. A negative answer means the shadow points against $\mathbf{b}$.

## The shadow as an arrow

If you want the shadow as a *vector*, give that length to the unit vector of $\mathbf{b}$:

$$\text{shadow vector} = \left(\frac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{b}|^2}\right)\mathbf{b}$$

One $|\mathbf{b}|$ is for the shadow's length. The other turns $\mathbf{b}$ into a unit vector.

What is left over, $\mathbf{a}$ minus its shadow, is at a right angle to $\mathbf{b}$. So every arrow splits into a part *along* $\mathbf{b}$ and a part *across* it.

## Work

Push a heavy box along a floor. In physics, the {{work|work}} you do is the force along the path times the distance.

$$W = \mathbf{F} \cdot \mathbf{d}$$

- Push the same way as you move: full work.
- Push at a slant: only the shadow of the push counts.
- Push straight down on a box that slides sideways: no work at all, however tired you get.

With force in newtons and distance in meters, work is in joules.

:::example
title: Split $\mathbf{a} = \langle 7, 4 \rangle$ into a part along $\mathbf{b} = \langle 3, 1 \rangle$ and a part at a right angle to it.

1. $\mathbf{a} \cdot \mathbf{b} = 21 + 4 = 25$ and $|\mathbf{b}|^2 = 9 + 1 = 10$.
   why: These are the two numbers in the formula.
   uses: [pre-dot]

2. The part along $\mathbf{b}$ is $\dfrac{25}{10}\langle 3, 1 \rangle = \langle 7.5, 2.5 \rangle$.
   why: The shadow is a multiple of $\mathbf{b}$.
   uses: [pre-unitvec]

3. The rest is $\langle 7, 4 \rangle - \langle 7.5, 2.5 \rangle = \langle -0.5, 1.5 \rangle$.
   why: The two parts must add back to $\mathbf{a}$.
   uses: []

4. Check: $\langle -0.5, 1.5 \rangle \cdot \langle 3, 1 \rangle = -1.5 + 1.5 = 0$. **The parts are $\langle 7.5, 2.5 \rangle$ and $\langle -0.5, 1.5 \rangle$.**
   why: A dot product of 0 means a right angle.
   uses: [pre-dot]
:::

:::practice
q: Find the shadow length of $\langle 2, 6 \rangle$ on $\langle 3, 4 \rangle$.
answer: $\dfrac{6 + 24}{5} =$ **6**.
:::

:::problems
q: Find the shadow length of $\langle 5, 9 \rangle$ on $\langle 1, 0 \rangle$.
answer: $\dfrac{5}{1} =$ **5**, just the across part.

q: Find the shadow length of $\langle 4, 0 \rangle$ on $\langle 1, 1 \rangle$.
answer: $\dfrac{4}{\sqrt{2}} =$ **$2\sqrt{2}$**, about 2.83.

q: Find the shadow length of $\langle -1, 2 \rangle$ on $\langle 4, 3 \rangle$.
answer: $\dfrac{-4 + 6}{5} =$ **0.4**.

q: Find the shadow length of $\langle -10, 0 \rangle$ on $\langle 3, 4 \rangle$.
answer: $\dfrac{-30}{5} =$ **$-6$**. It points against the second arrow.

q: Find the shadow *vector* of $\langle 6, 2 \rangle$ on $\langle 1, 1 \rangle$.
answer: $\dfrac{8}{2}\langle 1, 1 \rangle =$ **$\langle 4, 4 \rangle$**.

q: For the last problem, find the part at a right angle.
answer: $\langle 6, 2 \rangle - \langle 4, 4 \rangle =$ **$\langle 2, -2 \rangle$**.

q: A force of $\langle 10, 4 \rangle$ newtons moves a box by $\langle 3, 0 \rangle$ meters. Find the work.
answer: $30 + 0 =$ **30 joules**.

q: A force of $\langle 5, 8 \rangle$ moves something by $\langle 2, 6 \rangle$. Find the work.
answer: $10 + 48 =$ **58**.

q: You pull a wagon 50 meters with 40 newtons on a handle 35° above the level. Find the work.
answer: $40 \times 50 \times \cos 35° \approx$ **1,638 joules**.

q: You carry a bag level across a room. Your force on it is straight up. How much work does that force do?
answer: The force is at a right angle to the path: **0**.

q: A ramp slopes at 20°. A 200-newton crate sits on it. How much of its weight pulls it down the ramp?
answer: The weight points straight down, 70° from the ramp's direction: $200\cos 70° \approx$ **68.4 newtons**.

q: A wind of $\langle 12, 5 \rangle$ blows on a cyclist riding in the direction $\langle 0, 1 \rangle$. How much does it help along the path?
answer: The shadow on $\langle 0, 1 \rangle$ is **5**. The rest is a crosswind.
:::
