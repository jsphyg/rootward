---
id: pre-exact
title: Exact values all the way around
prereqs: [pre-reference, pre-special]
big: Three exact triangles and four quadrants give the exact sine and cosine of sixteen angles.
recap: For any multiple of 30° or 45°, find the reference angle, use the exact value for 30°, 45° or 60°, and set the sign from the quadrant. For example, $\cos 150° = -\cos 30° = -\tfrac{\sqrt{3}}{2}$. For 0°, 90°, 180° and 270°, read the point on the circle.
check:
  q: What is the exact value of $\cos\tfrac{2\pi}{3}$?
  options: ["$\tfrac{1}{2}$", "$-\tfrac{\sqrt{3}}{2}$", "$-\tfrac{1}{2}$", "$\tfrac{\sqrt{3}}{2}$"]
  answer: 2
  why: $\tfrac{2\pi}{3}$ is 120°, in Quadrant II, with a reference angle of 60°. $\cos 60° = \tfrac{1}{2}$, and on the left the cosine is negative. $\tfrac{\sqrt{3}}{2}$ is its sine.
---

## You already know all of it

You know the exact values for 30°, 45° and 60°. You know how to use a reference angle. Put the two together and you have the whole {{unit-circle|unit circle}}, with no calculator.

There is nothing new on this page. It is about getting fast. Calculus will ask you for $\cos\frac{2\pi}{3}$ in the middle of something else, and you will want the answer at once.

## The first quadrant is the key

| angle | radians | cos | sin |
|---|---|---|---|
| 0° | 0 | $1$ | $0$ |
| 30° | $\tfrac{\pi}{6}$ | $\tfrac{\sqrt{3}}{2}$ | $\tfrac{1}{2}$ |
| 45° | $\tfrac{\pi}{4}$ | $\tfrac{\sqrt{2}}{2}$ | $\tfrac{\sqrt{2}}{2}$ |
| 60° | $\tfrac{\pi}{3}$ | $\tfrac{1}{2}$ | $\tfrac{\sqrt{3}}{2}$ |
| 90° | $\tfrac{\pi}{2}$ | $0$ | $1$ |

**A pattern to hold on to.** The sines are $\frac{\sqrt{0}}{2}, \frac{\sqrt{1}}{2}, \frac{\sqrt{2}}{2}, \frac{\sqrt{3}}{2}, \frac{\sqrt{4}}{2}$. Count from 0 to 4 under the root. The cosines run the other way.

## The bottom number tells you the reference angle

With radians there is a shortcut. Reduce the fraction and look at the bottom number.

- Over **6**: the reference angle is $\frac{\pi}{6}$, which is 30°.
- Over **4**: it is $\frac{\pi}{4}$, which is 45°.
- Over **3**: it is $\frac{\pi}{3}$, which is 60°.

So $\frac{5\pi}{6}$, $\frac{7\pi}{6}$ and $\frac{11\pi}{6}$ all use the values of $\frac{\pi}{6}$. Only the signs change.

:::widget circle
mode: point
start: 135
caption: Stop at multiples of 30° and 45°. Look for only four sizes: 0.5, 0.707, 0.866 and 1. Those are ½, √2/2, √3/2 and 1.
:::

## A size check

If you mix up $\frac{1}{2}$ and $\frac{\sqrt{3}}{2}$, look at the picture. At 30° the point is far across and only a little up. So the cosine is the big one, 0.866, and the sine is the small one, 0.5.

## Tangent

Divide sine by cosine. The halves cancel. For $\frac{5\pi}{6}$:

$$\tan\frac{5\pi}{6} = \frac{1/2}{-\sqrt{3}/2} = -\frac{1}{\sqrt{3}} = -\frac{\sqrt{3}}{3}$$

:::example
title: Find the exact values of $\sin\tfrac{5\pi}{4}$, $\cos\tfrac{5\pi}{4}$ and $\tan\tfrac{5\pi}{4}$.

1. The bottom number is 4, so the reference angle is $\dfrac{\pi}{4}$.
   why: $\frac{5\pi}{4}$ is $\frac{\pi}{4}$ past a half turn.
   uses: [pre-reference]

2. The sizes are both $\dfrac{\sqrt{2}}{2}$.
   why: These are the exact values for 45°.
   uses: [pre-special]

3. $\dfrac{5\pi}{4}$ is 225°, in Quadrant III. Both are negative.
   why: The point is left of center and below it.
   uses: []

4. **$\sin\tfrac{5\pi}{4} = -\tfrac{\sqrt{2}}{2}$, $\cos\tfrac{5\pi}{4} = -\tfrac{\sqrt{2}}{2}$, $\tan\tfrac{5\pi}{4} = 1$**.
   why: Equal numbers divide to 1.
   uses: []
:::

:::practice
q: Find the exact value of $\sin 300°$.
answer: Quadrant IV, reference angle 60°, sine negative: **$-\tfrac{\sqrt{3}}{2}$**.
:::

:::problems
q: Find $\sin 150°$.
answer: Quadrant II, reference 30°: **$\tfrac{1}{2}$**.

q: Find $\cos 135°$.
answer: Quadrant II, reference 45°: **$-\tfrac{\sqrt{2}}{2}$**.

q: Find $\cos 210°$.
answer: Quadrant III, reference 30°: **$-\tfrac{\sqrt{3}}{2}$**.

q: Find $\sin 240°$.
answer: Quadrant III, reference 60°: **$-\tfrac{\sqrt{3}}{2}$**.

q: Find $\cos 330°$.
answer: Quadrant IV, reference 30°: **$\tfrac{\sqrt{3}}{2}$**.

q: Find $\sin\tfrac{3\pi}{4}$.
answer: Quadrant II, reference $\tfrac{\pi}{4}$: **$\tfrac{\sqrt{2}}{2}$**.

q: Find $\cos\tfrac{4\pi}{3}$.
answer: Quadrant III, reference $\tfrac{\pi}{3}$: **$-\tfrac{1}{2}$**.

q: Find $\sin\tfrac{11\pi}{6}$.
answer: Quadrant IV, reference $\tfrac{\pi}{6}$: **$-\tfrac{1}{2}$**.

q: Find $\tan\tfrac{3\pi}{4}$.
answer: Sine and cosine are the same size with opposite signs: **$-1$**.

q: Find $\tan\tfrac{2\pi}{3}$.
answer: $\dfrac{\sqrt{3}/2}{-1/2} =$ **$-\sqrt{3}$**.

q: Find $\cos(-60°)$.
answer: Quadrant IV, reference 60°: **$\tfrac{1}{2}$**.

q: Find $\sin\tfrac{13\pi}{6}$.
answer: Take away $2\pi$: $\tfrac{\pi}{6}$. **$\tfrac{1}{2}$**.

q: Find $\cos\tfrac{17\pi}{4}$.
answer: $\tfrac{17\pi}{4} - 4\pi = \tfrac{\pi}{4}$: **$\tfrac{\sqrt{2}}{2}$**.

q: Name both angles from 0 to $2\pi$ with $\sin\theta = \tfrac{\sqrt{3}}{2}$.
answer: The reference angle is $\tfrac{\pi}{3}$ and the sine is positive in I and II: **$\tfrac{\pi}{3}$ and $\tfrac{2\pi}{3}$**.

q: Work out $\sin\tfrac{\pi}{6} + \cos\pi + \tan\tfrac{\pi}{4}$.
answer: $\tfrac{1}{2} - 1 + 1 =$ **$\tfrac{1}{2}$**.
:::
