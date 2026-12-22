---
id: pre-sector
title: The area of a slice
prereqs: [pre-arc]
big: A slice of a circle has an area of half the radius squared, times the angle in radians.
recap: A sector is a pizza slice of a circle. Its area is $A = \tfrac{1}{2}r^2\theta$, with the angle in radians. It works because a slice is the same fraction of the whole area as its angle is of a full turn.
check:
  q: A sector has a radius of 4 and an angle of 1.5 radians. What is its area?
  options: ["6", "24", "3", "12"]
  answer: 3
  why: Half of $4^2$ is 8, and 8 × 1.5 = 12. Leaving out the half gives 24. 6 is the arc length, radius times angle.
see: [geometry:geo-circlearea]
---

## Sharing a pizza fairly

A 16-inch pizza has a radius of 8 inches. Its whole area is $\pi \times 8^2 \approx 201$ square inches. You take a slice with an angle of 45°. How much pizza is that?

45° is an eighth of a full turn. So you get an eighth of the area: about 25 square inches.

The slice is called a {{sector|sector}}. Its share of the *area* is the same as its share of the *turn*.

## The formula

In radians, the share of the turn is $\dfrac{\theta}{2\pi}$. Multiply by the whole area:

$$A = \frac{\theta}{2\pi} \times \pi r^2 = \frac{1}{2}r^2\theta$$

The $\pi$ cancels. That is another gift from radians.

:::widget slice
mode: area
caption: Double the angle and the area doubles. Double the radius and the area is four times as big.
:::

## It looks like a triangle

The area of a triangle is half the base times the height. A sector is very like a triangle with a curved base. Its base is the arc, $r\theta$, and its height is the radius, $r$:

$$\frac{1}{2} \times r\theta \times r = \frac{1}{2}r^2\theta$$

Cut the sector into hundreds of thin slivers. Each is almost a true triangle with height $r$. Add them up and you get exactly this. It is a small taste of how calculus finds areas.

## A piece cut off by a straight line

Draw a straight line, called a chord, across a sector from end to end. It splits the sector into a triangle and a thin curved piece. The curved piece is called a segment. Its area is the sector minus the triangle.

:::example
title: A lawn sprinkler sprays 12 meters and turns through 150°. How much grass does it water? How much more if it could spray 15 meters?

1. $150° = \dfrac{5\pi}{6}$ radians.
   why: The formula needs radians.
   uses: [pre-arc]

2. $A = \dfrac{1}{2} \times 12^2 \times \dfrac{5\pi}{6} = 60\pi \approx 188.5$ square meters.
   why: Half the radius squared, times the angle.
   uses: []

3. With 15 meters: $\dfrac{1}{2} \times 15^2 \times \dfrac{5\pi}{6} = 93.75\pi \approx 294.5$ square meters.
   why: Only the radius changed.
   uses: []

4. It waters **about 188 square meters, and about 106 more** with the longer spray.
   why: The radius grew by a quarter, but the area grew by more than half. Area follows the *square* of the radius.
   uses: []
:::

:::practice
q: Find the area of a sector with radius 6 and angle $\tfrac{\pi}{3}$.
answer: $\tfrac{1}{2} \times 36 \times \tfrac{\pi}{3} =$ **$6\pi$**, about 18.8.
:::

:::problems
q: Radius 2, angle 3 radians. Find the area.
answer: $\tfrac{1}{2} \times 4 \times 3 =$ **6**.

q: Radius 10, angle 0.4 radians. Find the area.
answer: $\tfrac{1}{2} \times 100 \times 0.4 =$ **20**.

q: Radius 4, angle $\tfrac{\pi}{2}$. Find the area.
answer: $\tfrac{1}{2} \times 16 \times \tfrac{\pi}{2} =$ **$4\pi$**. That is a quarter of $16\pi$, as it should be.

q: Radius 9, angle 80°. Find the area.
answer: $80° = \tfrac{4\pi}{9}$. $\tfrac{1}{2} \times 81 \times \tfrac{4\pi}{9} =$ **$18\pi$**, about 56.5.

q: A sector has area 25 and radius 5. Find its angle.
answer: $25 = \tfrac{1}{2} \times 25\,\theta$, so $\theta =$ **2 radians**.

q: A sector has area 54 and an angle of 3 radians. Find its radius.
answer: $54 = 1.5r^2$, so $r^2 = 36$ and $r =$ **6**.

q: A windshield wiper is 50 cm long and swings through 110°. It wipes the whole sector. Find the area.
answer: $110° \approx 1.920$ radians. $\tfrac{1}{2} \times 2500 \times 1.920 \approx$ **2,400 square cm**.

q: You double the radius of a slice and keep the angle. What happens to the area?
answer: It is multiplied by $2^2 =$ **4**.

q: Which is more pizza: a 60° slice of a 14-inch pizza or a 90° slice of a 12-inch pizza? (Those are diameters.)
answer: $\tfrac{1}{2} \times 49 \times \tfrac{\pi}{3} \approx 25.7$ and $\tfrac{1}{2} \times 36 \times \tfrac{\pi}{2} \approx 28.3$. **The 90° slice.**

q: A sector has radius 6 and arc length 9. Find its area without finding the angle.
answer: Half the arc times the radius: $\tfrac{1}{2} \times 9 \times 6 =$ **27**.

q: A sector has radius 8 and angle 90°. Find the area of the piece between the arc and the straight chord.
answer: Sector: $16\pi$. Triangle: $\tfrac{1}{2} \times 8 \times 8 = 32$. The piece is **$16\pi - 32$**, about 18.3.
:::
