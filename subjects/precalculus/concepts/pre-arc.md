---
id: pre-arc
title: Arc length
prereqs: [pre-radian]
big: In radians, the distance along the edge of a circle is the radius times the angle.
recap: An arc is a piece of a circle's edge. Its length is $s = r\theta$, with the angle in radians. If the angle is in degrees, change it to radians first.
check:
  q: A circle has a radius of 10. How long is the arc for an angle of 1.5 radians?
  options: ["15", "$15\pi$", "6.7", "150"]
  answer: 0
  why: Each radian covers one radius length, so 1.5 radians covers 1.5 × 10 = 15. No $\pi$ is needed: it is already inside the radian. 6.7 divides instead of multiplying.
see: [geometry:geo-arcs, geometry:geo-circumference]
---

## How long is the crust?

A pizza has a radius of 6 inches. Your slice has an angle of 1 radian at the point. How long is its crust?

One radian means one radius length along the edge. So the crust is 6 inches. For an angle of 2 radians, it would be 12.

The crust is an {{arc|arc}}: a piece of the circle's edge. Its length is

$$s = r\theta$$

Here $s$ is the arc length, $r$ is the radius and $\theta$ is the angle **in radians**.

:::widget slice
mode: arc
caption: Change the radius and the angle. The orange arc is always radius times angle.
:::

## Why it works

It is just what a radian means. The angle counts how many radius lengths fit along the arc. Multiply that count by the length of one radius and you have the distance.

Test it with a full turn: $s = r \times 2\pi = 2\pi r$. That is the whole distance around, as it should be.

## Why not degrees?

With degrees you have to work out what fraction of the circle you have, then multiply by the whole distance:

$$s = \frac{\theta°}{360} \times 2\pi r$$

This is correct. It gives the same answer. But the extra $\frac{2\pi}{360}$ has to be carried through every time. Radians have it built in.

**The most common mistake** is putting degrees into $s = r\theta$. A 60° slice of a 6-inch pizza would get a crust of 360 inches. That is 30 feet of crust. If your answer looks silly, check the unit.

## Working backwards

The formula has three letters. If you know two of them, you can find the third.

$$\theta = \frac{s}{r} \qquad r = \frac{s}{\theta}$$

Geometry has more on this: [[geometry:geo-arcs|arcs and central angles]].

:::example
title: A swing hangs on 2.5-meter ropes. It moves through an angle of 80° from one side to the other. How far does the seat travel?

1. The seat moves along an arc with radius 2.5.
   why: The rope keeps it at a fixed distance from the bar.
   uses: []

2. Change the angle: $80 \times \dfrac{\pi}{180} \approx 1.396$ radians.
   why: The formula works only with radians.
   uses: [pre-radian]

3. $s = 2.5 \times 1.396 \approx 3.49$, so **about 3.5 meters**.
   why: Radius times angle.
   uses: [pre-radian]

4. Check: a full circle would be $2\pi \times 2.5 \approx 15.7$ meters, and 80° is a bit less than a quarter of it.
   why: A quarter of 15.7 is 3.9, so 3.5 is sensible.
   uses: []
:::

:::practice
q: A circle has radius 9 cm. Find the arc length for an angle of $\tfrac{2\pi}{3}$.
answer: $9 \times \dfrac{2\pi}{3} =$ **$6\pi$ cm**, about 18.8 cm.
:::

:::problems
q: Radius 4, angle 3 radians. Find the arc length.
answer: **12**

q: Radius 7, angle 0.5 radians. Find the arc length.
answer: **3.5**

q: Radius 8, angle $\tfrac{\pi}{4}$. Find the arc length.
answer: $8 \times \tfrac{\pi}{4} =$ **$2\pi$**.

q: Radius 12, angle 30°. Find the arc length.
answer: $30° = \tfrac{\pi}{6}$. $12 \times \tfrac{\pi}{6} =$ **$2\pi$**.

q: Radius 5, angle 200°. Find the arc length.
answer: $200° = \tfrac{10\pi}{9}$. $5 \times \tfrac{10\pi}{9} =$ **$\tfrac{50\pi}{9}$**, about 17.5.

q: An arc is 20 long on a circle of radius 8. Find the angle.
answer: $20 \div 8 =$ **2.5 radians**.

q: An arc of 1.2 radians is 18 long. Find the radius.
answer: $18 \div 1.2 =$ **15**.

q: The minute hand of a clock is 10 cm long. How far does its tip move in 20 minutes?
answer: 20 minutes is a third of a turn, $\tfrac{2\pi}{3}$. $10 \times \tfrac{2\pi}{3} =$ **$\tfrac{20\pi}{3}$ cm**, about 20.9 cm.

q: The Earth's radius is about 6,370 km. Two towns on the same north–south line are 5° apart. How far is it between them?
answer: $5° \approx 0.08727$ radians. $6370 \times 0.08727 \approx$ **556 km**.

q: A bicycle wheel has a radius of 35 cm. Through what angle does it turn when the bike moves 2.1 meters?
answer: $210 \div 35 =$ **6 radians**, a bit less than one full turn.

q: A curve in a road is part of a circle of radius 150 m. The road turns through 40°. How long is the curve?
answer: $150 \times 40 \times \tfrac{\pi}{180} \approx$ **105 meters**.

q: A pendulum 1 meter long swings an arc of 30 cm. What is the angle in degrees?
answer: $0.3$ radians $\times \tfrac{180}{\pi} \approx$ **17.2°**.
:::
