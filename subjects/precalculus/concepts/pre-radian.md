---
id: pre-radian
title: Radians
prereqs: [pre-angle]
big: A radian measures an angle by how far you walk around the edge, counted in radius lengths.
recap: Take a circle and walk along its edge a distance equal to its radius. The angle you have turned through is 1 radian, about 57.3°. A full turn is $2\pi$ radians, because the edge of a circle is $2\pi$ radius lengths long. So $\pi$ radians is a half turn.
check:
  q: How many radians is a half turn?
  options: ["$2\pi$", "180", "$\pi$", "$\tfrac{\pi}{2}$"]
  answer: 2
  why: The whole way around is $2\pi$ radians, so halfway is $\pi$. 180 is the number of degrees. $\tfrac{\pi}{2}$ is a quarter turn.
---

## An angle made from the circle itself

Why is a full turn 360? Only because people chose it. A circle does not know about 360.

There is a way to measure angles that comes from the circle itself. Use its own radius as a ruler.

Take a piece of string as long as the radius. Lay it along the curved edge. The angle it covers is one {{radian|radian}}.

:::widget circle
mode: arc
start: 60
caption: The numbered dots are 1, 2, 3 and so on radius lengths along the edge. Each step is one radian. A full turn takes a little more than 6 of them.
:::

*Notice: the last gap, from 6 back to the start, is small. A full turn is about 6.28 radians.*

## Why a full turn is $2\pi$

The distance around a circle is $2\pi r$. So the edge is $2\pi$ radius lengths long, whatever the size of the circle.

$$\text{full turn} = 2\pi \text{ radians} \approx 6.28$$

From that one fact, the rest follow.

| Turn | Degrees | Radians |
|---|---|---|
| full | 360° | $2\pi$ |
| half | 180° | $\pi$ |
| quarter | 90° | $\tfrac{\pi}{2}$ |
| sixth | 60° | $\tfrac{\pi}{3}$ |
| eighth | 45° | $\tfrac{\pi}{4}$ |
| twelfth | 30° | $\tfrac{\pi}{6}$ |

**Do not be put off by the $\pi$.** Here it is just a number, about 3.14. An angle of $\frac{\pi}{2}$ is an angle of about 1.57. People leave the $\pi$ in because it is exact and because fractions of a turn stay clear.

## The size of one radian

$$1 \text{ radian} = \frac{180°}{\pi} \approx 57.3°$$

It is a little less than the corner of an equal-sided triangle.

## Why bother?

Degrees are fine for building a shed. But when an angle is in radians, the angle and the distance around the edge are nearly the same thing. That makes many formulas shorter. In calculus the gain is so large that almost nobody uses degrees there.

If you see an angle with no unit, like $\sin 2$, it is in radians. A degree always carries its little circle.

:::example
title: A round table has a radius of 80 cm. An ant walks 200 cm along its edge. Through what angle has it gone, in radians, and is that more or less than a third of the way around?

1. Count radius lengths: $\dfrac{200}{80} = 2.5$.
   why: One radian is one radius length along the edge.
   uses: [pre-angle]

2. The angle is **2.5 radians**.
   why: No other step is needed. That is the point of radians.
   uses: []

3. A third of a turn is $\dfrac{2\pi}{3} \approx 2.09$ radians.
   why: Divide the full turn by 3.
   uses: [pre-angle]

4. 2.5 is bigger, so the ant has gone **more than a third** of the way.
   why: Both numbers are now in the same unit.
   uses: []
:::

:::practice
q: How many radians is three quarters of a full turn?
answer: $\tfrac{3}{4} \times 2\pi =$ **$\tfrac{3\pi}{2}$**, about 4.71.
:::

:::problems
q: How many radians is a full turn?
answer: **$2\pi$**

q: How many radians is a quarter turn?
answer: $\tfrac{1}{4} \times 2\pi =$ **$\tfrac{\pi}{2}$**.

q: How many radians is one sixth of a turn?
answer: $\tfrac{1}{6} \times 2\pi =$ **$\tfrac{\pi}{3}$**.

q: What fraction of a full turn is $\tfrac{\pi}{4}$?
answer: $\tfrac{\pi}{4} \div 2\pi =$ **$\tfrac{1}{8}$**.

q: Two full turns: how many radians?
answer: **$4\pi$**

q: Is an angle of 3 radians more or less than a half turn?
answer: A half turn is $\pi \approx 3.14$. 3 is **slightly less**.

q: Is an angle of 2 radians acute or obtuse?
answer: A right angle is about 1.57 and a half turn about 3.14. 2 is between them: **obtuse**.

q: On a circle of radius 5, you walk 15 along the edge. What is the angle?
answer: $15 \div 5 =$ **3 radians**.

q: On a circle of radius 12, you walk 3 along the edge. What is the angle?
answer: $3 \div 12 =$ **0.25 radians**.

q: What angle, in radians, does the minute hand of a clock turn in 10 minutes?
answer: That is a sixth of a turn: **$\tfrac{\pi}{3}$**.

q: Which is bigger, 1 radian or 60°?
answer: 1 radian is about 57.3°, so **60°** is bigger.

q: A triangle's three angles add to how many radians?
answer: They add to a half turn: **$\pi$**.
:::
