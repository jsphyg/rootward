---
id: pre-triarea
title: Area from two sides and an angle
prereqs: [pre-side, pre-exact]
big: If you know two sides of a triangle and the angle between them, you can find its area without measuring the height.
recap: The area of a triangle is half of one side, times another, times the sine of the angle between them: $A = \tfrac{1}{2}ab\sin C$. It works because $b\sin C$ is the height. The angle must be the one between the two sides.
check:
  q: Two sides of a triangle are 6 and 10, and the angle between them is 30°. What is the area?
  options: ["30", "15", "60", "26"]
  answer: 1
  why: ½ × 6 × 10 × sin 30° = 30 × 0.5 = 15. Leaving out the sine gives 30. Using the cosine gives about 26.
see: [geometry:geo-areatri]
---

## A field with no height marked

A farmer has a three-sided field. Two of the fences are 80 and 100 meters, and the corner between them is 50°. What is the area?

The formula you learned first is half of base times height. But nobody measured the height. It is an invisible line across the middle of the field.

You can work it out. Take the 100-meter side as the base. Drop a line from the far corner straight down to it. That makes a right triangle with a hypotenuse of 80, and

$$\text{height} = 80\sin 50° \approx 61.3$$

So the area is $\tfrac{1}{2} \times 100 \times 61.3 \approx 3064$ square meters.

## The formula

Do the same with letters. In a triangle, side $a$ is across from corner $A$, and so on. Base $a$, height $b\sin C$:

$$\text{Area} = \frac{1}{2}ab\sin C$$

In words: **half of one side, times another side, times the sine of the angle between them.**

:::widget anytri
mode: area
caption: The two sides stay 8 and 6. Open the angle from 10° to 170°. The area grows, is biggest at 90°, then shrinks again.
:::

## Which angle?

It must be the {{included|included angle}}, the one that sits *between* the two sides you use. If you use the wrong angle, you get the height of a different triangle.

So there are three ways to write the same area:

$$\tfrac{1}{2}ab\sin C = \tfrac{1}{2}bc\sin A = \tfrac{1}{2}ac\sin B$$

## What about a wide angle?

If $C$ is more than 90°, the height falls outside the triangle. The formula still works. The small right triangle outside has the angle $180° - C$, and $\sin(180° - C) = \sin C$. That is why sine had to be extended past 90°.

*Notice in the figure: 60° and 120° give the same area.*

:::example
title: A triangle has sides 7 and 12 with 135° between them. Find its exact area.

1. The angle is between the two sides, so $A = \dfrac{1}{2} \times 7 \times 12 \times \sin 135°$.
   why: Half of a side, times a side, times the sine of the included angle.
   uses: []

2. $\sin 135° = \sin 45° = \dfrac{\sqrt{2}}{2}$.
   why: 135° has a reference angle of 45°, and sine is positive in Quadrant II.
   uses: [pre-exact]

3. $A = 42 \times \dfrac{\sqrt{2}}{2} = 21\sqrt{2}$, **about 29.7**.
   why: Compare it with 42, the area if the angle were 90°. It should be smaller, and it is.
   uses: [pre-side]
:::

:::practice
q: Two sides are 9 and 4, with 70° between them. Find the area.
answer: $\tfrac{1}{2} \times 9 \times 4 \times \sin 70° = 18\sin 70° \approx$ **16.9**.
:::

:::problems
q: Sides 5 and 8, angle between them 90°. Find the area.
answer: $\tfrac{1}{2} \times 40 \times 1 =$ **20**.

q: Sides 10 and 10, angle between them 60°. Find the exact area.
answer: $50 \times \tfrac{\sqrt{3}}{2} =$ **$25\sqrt{3}$**, about 43.3.

q: Sides 6 and 7, angle between them 150°. Find the area.
answer: $21 \times \tfrac{1}{2} =$ **10.5**.

q: Sides 12 and 15, angle between them 40°. Find the area.
answer: $90\sin 40° \approx$ **57.9**.

q: Find the area of an equal-sided triangle with sides of 6.
answer: $\tfrac{1}{2} \times 36 \times \tfrac{\sqrt{3}}{2} =$ **$9\sqrt{3}$**, about 15.6.

q: Two sides are 8 and 5. What angle between them gives the biggest area, and what is that area?
answer: Sine is biggest at **90°**, and the area is **20**.

q: A triangle has area 24 and sides 8 and 12. Find the sine of the angle between them.
answer: $24 = 48\sin C$, so $\sin C =$ **$\tfrac{1}{2}$**.

q: For the last triangle, what could the angle be?
answer: Two angles have sine $\tfrac{1}{2}$: **30° or 150°**. The area alone cannot decide.

q: A four-sided piece of land is split by a diagonal into two triangles. One has sides 40 and 50 with 80° between, the other has sides 60 and 45 with 65° between. Find the total area.
answer: $1000\sin 80° + 1350\sin 65° \approx 984.8 + 1223.5 \approx$ **2,208**.

q: Find the area of a regular hexagon with sides of 4. (It is six equal-sided triangles.)
answer: $6 \times \tfrac{1}{2} \times 16 \times \tfrac{\sqrt{3}}{2} =$ **$24\sqrt{3}$**, about 41.6.

q: A circle of radius 10 has five points spaced evenly around it, joined to make a pentagon. Find its area.
answer: Five triangles with sides 10 and 10 and an angle of 72°: $5 \times 50\sin 72° \approx$ **237.8**.

q: A student has sides 7 and 9 and an angle of 35° that is *across from* the 7. They use $\tfrac{1}{2} \times 7 \times 9 \times \sin 35°$. What is wrong?
answer: **35° is not between the 7 and the 9.** They must find the included angle first.
:::
