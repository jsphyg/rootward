---
id: geo-arcs
title: Arcs and central angles
prereqs: [geo-circumference, geo-angles]
big: An angle at the center cuts off the same fraction of the circle as it is of a full turn.
recap: The arc's measure in degrees equals its central angle. Arc length = (angle ÷ 360) × 2πr.
check:
  q: A circle has radius 9. How long is the arc cut off by a 40° central angle?
  options: ["$18\pi$", "$9\pi$", "$2\pi$", "$40\pi$"]
  answer: 2
  why: 40/360 is 1/9 of the circle, and 1/9 of 18π is 2π.
---

## A slice of the whole

A {{central-angle|central angle}} has its vertex at the center. The piece of circle inside it is its {{arc|arc}}.

:::widget geo
title: Open the angle
view: -6 6 -4.2 4.2
s: t | Central angle | 10 | 350 | 10 | 90 | °
s: r | Radius | 1.5 | 3.8 | 0.5 | 3
pt: O = 0, 0 ; sw
pt: A = r, 0 ; e
pt: B = r * cos(t), r * sin(t) ; -
circle: O r ; dim
seg: O A
seg: O B
arc: O r 0 t
read: {t:0}° is {t / 360:3} of a turn. Arc length = <b>{2 * pi * r * t / 360:2}</b>
caption: The same angle cuts a longer arc on a bigger circle.
:::

Two ways to measure an arc:

- **in degrees:** the same number as the central angle
- **in length:** $\dfrac{\theta}{360} \times 2\pi r$

A *minor* arc is under 180°, a *major* arc over 180°, and a semicircle exactly 180°.

:::example
title: A clock's minute hand is 12 cm. How far does its tip move in 25 minutes?

1. 25 minutes is $\dfrac{25}{60}$ of a turn, or 150°.
   why: Each minute is 6°.
   uses: [geo-angles]

2. $\dfrac{150}{360} \times 24\pi = 10\pi$.
   why: That fraction of the whole rim.
   uses: [geo-circumference]

3. **$10\pi$ cm, about 31.4 cm.**
   why: Multiply out.
   uses: []
:::

:::practice
q: Radius 6, central angle 90°. Arc length?
answer: $\tfrac{1}{4} \times 12\pi =$ **$3\pi$**.
:::

:::problems
q: A central angle is 70°. Arc measure?
answer: **70°**.

q: A semicircle of radius 5. Length?
answer: **$5\pi$**.

q: Radius 10, angle 36°.
answer: **$2\pi$**.

q: Radius 12, angle 120°.
answer: **$8\pi$**.

q: Arcs of 100° and 140°. The third arc of the circle?
answer: **120°**.

q: Arc length $\pi$ on radius 4. Central angle?
answer: **45°**.
:::
