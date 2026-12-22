---
id: pre-reference
title: Reference angles
prereqs: [pre-signs]
big: The reference angle is the sharp angle between the arm and the x-axis, and it turns any angle into an easy one.
recap: To find the sine or cosine of a big angle, find how far its arm is from the nearest side of the x-axis. That sharp angle is the reference angle. Use its sine or cosine, then fix the sign with the quadrant.
check:
  q: What is the reference angle of 210°?
  options: ["60°", "120°", "30°", "150°"]
  answer: 2
  why: 210° is 30° past 180°, and 180° is the nearest side of the x-axis. 60° is measured to the y-axis, which is a common slip.
---

## Four mirror images

Mark the point at 30° on the unit circle. Reflect it left to right. Reflect both points top to bottom. You now have four points: at 30°, 150°, 210° and 330°.

All four are equally far from the axes. So their sines and cosines have the same *size*. Only the signs differ.

| angle | cos | sin |
|---|---|---|
| 30° | 0.866 | 0.5 |
| 150° | $-0.866$ | 0.5 |
| 210° | $-0.866$ | $-0.5$ |
| 330° | 0.866 | $-0.5$ |

*Notice: the digits never change. So you need to know only the first quadrant.*

The 30° they share is called the {{reference|reference angle}}. It is the sharp angle between the arm and the **x-axis**.

:::widget circle
mode: ref
start: 210
caption: The shaded wedge is the reference angle. It always leans on the x-axis, never on the y-axis.
:::

## How to find it

First bring the angle between 0° and 360°. Then measure to the nearest side of the x-axis, at 0°, 180° or 360°.

| Quadrant | Reference angle | In radians |
|---|---|---|
| I | $\theta$ | $\theta$ |
| II | $180° - \theta$ | $\pi - \theta$ |
| III | $\theta - 180°$ | $\theta - \pi$ |
| IV | $360° - \theta$ | $2\pi - \theta$ |

You do not have to memorize this. Sketch the arm and ask, "How far is it from the x-axis?"

**Why the x-axis?** The triangle for sine and cosine is made by dropping a line onto the x-axis. The angle at the origin in that triangle is the reference angle.

## The method

1. **Home:** add or take away full turns.
2. **Reference:** find the sharp angle to the x-axis.
3. **Value:** take the sine, cosine or tangent of the reference angle.
4. **Sign:** use the quadrant.

:::example
title: Write $\cos 500°$ and $\sin 500°$ using a sharp angle.

1. $500 - 360 = 140$ degrees.
   why: Taking away a full turn ends in the same place.
   uses: []

2. 140° is in Quadrant II, and $180 - 140 = 40$. The reference angle is 40°.
   why: The nearest side of the x-axis is at 180°.
   uses: []

3. $\cos 500° = -\cos 40°$.
   why: In Quadrant II the point is on the left, so the cosine is negative.
   uses: [pre-signs]

4. $\sin 500° = \sin 40°$.
   why: The point is above center, so the sine is positive.
   uses: [pre-signs]

5. So **$\cos 500° \approx -0.766$ and $\sin 500° \approx 0.643$**.
   why: From a calculator, $\cos 40° \approx 0.766$ and $\sin 40° \approx 0.643$.
   uses: []
:::

:::practice
q: Write $\sin 305°$ using a sharp angle.
answer: Quadrant IV. The reference angle is $360 - 305 = 55$ degrees, and the sine is negative: **$-\sin 55°$**.
:::

:::problems
q: Find the reference angle of 160°.
answer: $180 - 160 =$ **20°**.

q: Find the reference angle of 255°.
answer: $255 - 180 =$ **75°**.

q: Find the reference angle of 340°.
answer: $360 - 340 =$ **20°**.

q: Find the reference angle of 70°.
answer: It is already sharp: **70°**.

q: Find the reference angle of $\tfrac{3\pi}{4}$.
answer: $\pi - \tfrac{3\pi}{4} =$ **$\tfrac{\pi}{4}$**.

q: Find the reference angle of $\tfrac{4\pi}{3}$.
answer: $\tfrac{4\pi}{3} - \pi =$ **$\tfrac{\pi}{3}$**.

q: Find the reference angle of $\tfrac{11\pi}{6}$.
answer: $2\pi - \tfrac{11\pi}{6} =$ **$\tfrac{\pi}{6}$**.

q: Find the reference angle of $-100°$.
answer: $-100 + 360 = 260$, and $260 - 180 =$ **80°**.

q: Write $\cos 200°$ using a sharp angle.
answer: Quadrant III, reference 20°, cosine negative: **$-\cos 20°$**.

q: Write $\tan 125°$ using a sharp angle.
answer: Quadrant II, reference 55°, tangent negative: **$-\tan 55°$**.

q: Write $\sin 800°$ using a sharp angle.
answer: $800 - 720 = 80$ degrees, already sharp: **$\sin 80°$**.

q: $\sin 25° \approx 0.423$. Find $\sin 155°$, $\sin 205°$ and $\sin 335°$.
answer: All have reference angle 25°. **0.423, $-0.423$ and $-0.423$**, to three places.

q: Name the four angles from 0° to 360° with a reference angle of 10°.
answer: **10°, 170°, 190° and 350°**
:::
