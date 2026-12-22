---
id: pre-special
title: The exact triangles: 30°, 45° and 60°
prereqs: [pre-ratios, algebra:alg-rationalize]
big: Two triangles give the exact sine, cosine and tangent of 30°, 45° and 60°, with no calculator.
recap: Half a square has angles 45°, 45°, 90° and sides $1, 1, \sqrt{2}$. Half an equal-sided triangle has angles 30°, 60°, 90° and sides $1, \sqrt{3}, 2$. Read off the ratios. For example, $\sin 30° = \tfrac{1}{2}$ and $\cos 45° = \tfrac{\sqrt{2}}{2}$.
check:
  q: What is the exact value of $\sin 60°$?
  options: ["$\tfrac{1}{2}$", "$\tfrac{\sqrt{2}}{2}$", "$\sqrt{3}$", "$\tfrac{\sqrt{3}}{2}$"]
  answer: 3
  why: In the 1, √3, 2 triangle, the side across from 60° is √3 and the hypotenuse is 2. $\tfrac{1}{2}$ is $\sin 30°$. $\sqrt{3}$ is the tangent of 60°.
same: [geometry:geo-special]
---

## Three angles worth knowing by heart

A calculator says $\sin 60° \approx 0.8660254$. That is rounded. The exact value is $\tfrac{\sqrt{3}}{2}$.

Exact values matter in later math. They cancel neatly and never lose accuracy. And you need only two pictures to get all of them.

## Picture one: half a square

Take a square with side 1. Cut it from corner to corner. Each half is a right triangle with two 45° angles.

The legs are 1 and 1. The cut is $\sqrt{1^2 + 1^2} = \sqrt{2}$.

$$\sin 45° = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2} \qquad \cos 45° = \frac{\sqrt{2}}{2} \qquad \tan 45° = \frac{1}{1} = 1$$

The step from $\frac{1}{\sqrt{2}}$ to $\frac{\sqrt{2}}{2}$ multiplies the top and bottom by $\sqrt{2}$. Both forms are right. The second is easier to add to other fractions.

## Picture two: half of an equal-sided triangle

Take a triangle with all sides 2. Each angle is 60°. Cut it straight down the middle.

Each half has a right angle, the old 60° at the bottom and a new 30° at the top. The bottom is half of 2, which is 1. The slanted side is still 2. The cut is $\sqrt{2^2 - 1^2} = \sqrt{3}$.

So the sides are **1, √3, 2**. The shortest side, 1, is across from the smallest angle, 30°.

$$\sin 30° = \frac{1}{2} \qquad \cos 30° = \frac{\sqrt{3}}{2} \qquad \tan 30° = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$$

$$\sin 60° = \frac{\sqrt{3}}{2} \qquad \cos 60° = \frac{1}{2} \qquad \tan 60° = \sqrt{3}$$

## All together

| angle | sin | cos | tan |
|---|---|---|---|
| 30° | $\tfrac{1}{2}$ | $\tfrac{\sqrt{3}}{2}$ | $\tfrac{\sqrt{3}}{3}$ |
| 45° | $\tfrac{\sqrt{2}}{2}$ | $\tfrac{\sqrt{2}}{2}$ | $1$ |
| 60° | $\tfrac{\sqrt{3}}{2}$ | $\tfrac{1}{2}$ | $\sqrt{3}$ |

*Notice: the sine column reads √1, √2, √3, all over 2. The cosine column is the same list backwards.*

**If you forget the table, draw the two pictures.** It takes ten seconds, and a picture is harder to mix up than a list.

## Scaling the triangles

Real triangles are bigger than these. Multiply all three sides by the same number.

- 45° triangle: legs $s$ and $s$, hypotenuse $s\sqrt{2}$.
- 30°–60° triangle: short leg $s$, long leg $s\sqrt{3}$, hypotenuse $2s$.

:::example
title: A right triangle has a 30° angle and a hypotenuse of 14. Find both legs exactly.

1. The pattern is $s$, $s\sqrt{3}$, $2s$. The hypotenuse is $2s = 14$, so $s = 7$.
   why: Match the side you know to its place in the pattern.
   uses: [pre-ratios]

2. The short leg, across from 30°, is **7**.
   why: The shortest side is across from the smallest angle.
   uses: []

3. The long leg is **$7\sqrt{3}$**, about 12.1.
   why: Multiply the short leg by $\sqrt{3}$.
   uses: []

4. Check: $7^2 + (7\sqrt{3})^2 = 49 + 147 = 196 = 14^2$.
   why: The sides must fit the Pythagorean theorem.
   uses: []
:::

:::practice
q: A square has a diagonal of 6. Find its side exactly.
answer: $s\sqrt{2} = 6$, so $s = \dfrac{6}{\sqrt{2}} = \dfrac{6\sqrt{2}}{2} =$ **$3\sqrt{2}$**.
:::

:::problems
q: What is $\cos 60°$?
answer: **$\tfrac{1}{2}$**

q: What is $\tan 45°$?
answer: **1**

q: What is $\cos 30°$?
answer: **$\tfrac{\sqrt{3}}{2}$**

q: What is $\tan 60°$?
answer: **$\sqrt{3}$**

q: Work out $\sin 30° + \cos 60°$.
answer: $\tfrac{1}{2} + \tfrac{1}{2} =$ **1**.

q: Work out $(\sin 45°)^2$.
answer: $\left(\tfrac{\sqrt{2}}{2}\right)^2 = \tfrac{2}{4} =$ **$\tfrac{1}{2}$**.

q: Work out $\sin 60° \times \cos 30°$.
answer: $\tfrac{\sqrt{3}}{2} \times \tfrac{\sqrt{3}}{2} =$ **$\tfrac{3}{4}$**.

q: A 45° right triangle has legs of 5. Find the hypotenuse.
answer: **$5\sqrt{2}$**

q: A 45° right triangle has a hypotenuse of 10. Find the legs.
answer: $\dfrac{10}{\sqrt{2}} =$ **$5\sqrt{2}$**.

q: A 30°–60° right triangle has a short leg of 4. Find the other two sides.
answer: The long leg is **$4\sqrt{3}$** and the hypotenuse is **8**.

q: A 30°–60° right triangle has a long leg of 9. Find the short leg.
answer: $\dfrac{9}{\sqrt{3}} = \dfrac{9\sqrt{3}}{3} =$ **$3\sqrt{3}$**.

q: An equal-sided triangle has sides of 10. Find its height exactly.
answer: Half of it is a 30°–60° triangle with hypotenuse 10 and short leg 5. The height is **$5\sqrt{3}$**.

q: Which sharp angle has a cosine of $\tfrac{\sqrt{2}}{2}$?
answer: **45°**
:::
