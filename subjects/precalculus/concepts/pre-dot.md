---
id: pre-dot
title: The dot product
prereqs: [pre-vecadd, pre-lawcos]
big: Multiply matching parts and add, and you get one number that tells how much two arrows point the same way.
recap: $\langle a, b \rangle \cdot \langle c, d \rangle = ac + bd$. It also equals the two lengths times the cosine of the angle between them. So a positive answer means a sharp angle, zero means a right angle and a negative answer means a wide one.
check:
  q: Which vector is at a right angle to $\langle 2, 3 \rangle$?
  options: ["$\langle -2, -3 \rangle$", "$\langle 3, 2 \rangle$", "$\langle -3, 2 \rangle$", "$\langle 2, -3 \rangle$"]
  answer: 2
  why: The dot product must be zero: 2 × (−3) + 3 × 2 = 0. ⟨3, 2⟩ gives 12 and ⟨2, −3⟩ gives −5. ⟨−2, −3⟩ points exactly the opposite way.
---

## Are these two arrows on the same side?

Two people push a car. If they push the same way, they help each other. At a right angle, neither helps nor hurts the other. In opposite directions, they fight.

There is one quick number that tells you which it is.

$$\langle a, b \rangle \cdot \langle c, d \rangle = ac + bd$$

Multiply the across parts. Multiply the up parts. Add. This is the {{dot|dot product}}. The answer is a plain number, *not* a vector.

$\langle 3, 1 \rangle \cdot \langle 2, 5 \rangle = 6 + 5 = 11$. Positive, so they point partly the same way.

## What it means

$$\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}|\,|\mathbf{b}|\cos\theta$$

Here $\theta$ is the angle between the arrows when both start at one point.

:::widget vec
mode: dot
caption: The arrows keep their lengths, 5 and 4. Only the angle changes. Find where the answer turns from positive to negative.
:::

| dot product | angle |
|---|---|
| positive | less than 90° |
| **zero** | **exactly 90°** |
| negative | more than 90° |

The middle line is the one people use most. **Two arrows are at right angles exactly when their dot product is 0.** It needs no drawing and no trig. The word for this is {{orthogonal|orthogonal}}, or perpendicular.

## Why the two formulas agree

Draw $\mathbf{a}$ and $\mathbf{b}$ from one point. The third side of the triangle is $\mathbf{a} - \mathbf{b}$. The law of cosines says

$$|\mathbf{a} - \mathbf{b}|^2 = |\mathbf{a}|^2 + |\mathbf{b}|^2 - 2|\mathbf{a}||\mathbf{b}|\cos\theta$$

Now work out the left side from the parts, $(a - c)^2 + (b - d)^2$. The squares are the same on both sides and cancel. What is left is $-2(ac + bd) = -2|\mathbf{a}||\mathbf{b}|\cos\theta$. Divide by $-2$.

## Finding an angle

$$\cos\theta = \frac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{a}|\,|\mathbf{b}|}$$

This is the fastest way to find the angle between two directions. Also, a vector dotted with itself is its length squared.

:::example
title: Find the angle between $\langle 4, 3 \rangle$ and $\langle -1, 7 \rangle$.

1. Dot product: $4 \times (-1) + 3 \times 7 = 17$.
   why: Multiply matching parts and add.
   uses: []

2. Lengths: $\sqrt{16 + 9} = 5$ and $\sqrt{1 + 49} = \sqrt{50} \approx 7.071$.
   why: The formula needs both.
   uses: []

3. $\cos\theta = \dfrac{17}{5\sqrt{50}} \approx \dfrac{17}{35.36} \approx 0.4808$.
   why: Divide by the two lengths.
   uses: [pre-lawcos]

4. $\theta = \cos^{-1}(0.4808) \approx 61.3°$. **About 61.3°.**
   why: The dot product was positive, so the angle should be under 90°.
   uses: []
:::

:::practice
q: Are $\langle 6, -4 \rangle$ and $\langle 2, 3 \rangle$ at right angles?
answer: $12 - 12 = 0$. **Yes.**
:::

:::problems
q: $\langle 1, 2 \rangle \cdot \langle 3, 4 \rangle$
answer: $3 + 8 =$ **11**.

q: $\langle -2, 5 \rangle \cdot \langle 4, 1 \rangle$
answer: $-8 + 5 =$ **$-3$**.

q: $\langle 7, 0 \rangle \cdot \langle 0, 9 \rangle$
answer: **0**

q: $\langle 3, 4 \rangle \cdot \langle 3, 4 \rangle$
answer: $9 + 16 =$ **25**, the square of its length.

q: Is the angle between $\langle 1, 5 \rangle$ and $\langle 2, -1 \rangle$ sharp or wide?
answer: $2 - 5 = -3$, negative: **wide**.

q: Two vectors have lengths 6 and 5, with 60° between them. Find the dot product.
answer: $30 \times \tfrac{1}{2} =$ **15**.

q: Find the angle between $\langle 1, 0 \rangle$ and $\langle 1, 1 \rangle$.
answer: $\dfrac{1}{\sqrt{2}}$: **45°**.

q: Find the angle between $\langle 2, 1 \rangle$ and $\langle 1, 3 \rangle$.
answer: $\dfrac{5}{\sqrt{5}\sqrt{10}} = \dfrac{5}{\sqrt{50}} = \dfrac{1}{\sqrt{2}}$: **45°**.

q: Find the angle between $\langle 5, 2 \rangle$ and $\langle -3, 4 \rangle$.
answer: $\dfrac{-7}{5\sqrt{29}} \approx -0.260$: **about 105.1°**.

q: Find $k$ so that $\langle k, 6 \rangle$ is at a right angle to $\langle 3, 2 \rangle$.
answer: $3k + 12 = 0$, so $k =$ **$-4$**.

q: A quick way to turn $\langle a, b \rangle$ by 90° is to swap the parts and change one sign. Do it to $\langle 5, 8 \rangle$ and check.
answer: **$\langle -8, 5 \rangle$**. Check: $5 \times (-8) + 8 \times 5 = 0$.

q: The corners of a triangle are $(0, 0)$, $(4, 2)$ and $(1, -2)$. Is the angle at the origin a right angle?
answer: $\langle 4, 2 \rangle \cdot \langle 1, -2 \rangle = 4 - 4 = 0$. **Yes.**
:::
