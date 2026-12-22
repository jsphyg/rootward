---
id: pre-polar
title: Polar coordinates
prereqs: [pre-unit]
big: Polar coordinates find a point by turning first and then walking.
recap: The polar point $(r, \theta)$ means: face along the positive x-axis, turn by $\theta$, then walk $r$. The same point has many polar names, because you can add full turns. A negative $r$ means walk backwards.
check:
  q: Which polar point is the same place as $(3, 60°)$?
  options: ["$(-3, 240°)$", "$(-3, 60°)$", "$(3, -60°)$", "$(3, 240°)$"]
  answer: 0
  why: Turn to 240°, which faces exactly the opposite way, then walk 3 backwards. You end at the same place as walking 3 forwards at 60°. $(-3, 60°)$ and $(3, 240°)$ are both on the far side of the origin.
---

## Radar, not street corners

In a city you might say, "Go 3 blocks east and 4 blocks north." That is the ordinary x and y way.

A radar operator says something else: "Aircraft at 53°, distance 5 miles." Turn that way, look that far. There are no streets in the sky, and this is more natural.

That is the {{polar|polar}} way to name a point: $(r, \theta)$.

- $\theta$ says which way to **face**, measured from the positive x-axis.
- $r$ says how far to **walk**.

:::widget polar
mode: point
caption: First set the direction, then the distance. Try a negative distance and see where the point goes.
:::

The origin is called the *pole*. It is at $r = 0$, whatever the angle.

## One point, many names

With x and y, every point has exactly one name. With polar coordinates it has endless names.

**Extra turns.** Turning 60° or 420° leaves you facing the same way. So $(3, 60°)$ and $(3, 420°)$ are the same point.

**Walking backwards.** A negative $r$ means: face that way, then walk *backwards*. Facing 240° and walking 3 backwards takes you to the same place as facing 60° and walking 3 forwards.

$$(r, \theta) = (r, \theta + 360°) = (-r, \theta + 180°)$$

**Why allow negative $r$ at all?** Because it makes graphs smooth. When a formula gives a negative distance, the curve goes on through the origin to the other side, and does not stop.

## Simple shapes have simple equations

- $r = 4$: every point 4 from the center. That is a **circle**. With x and y you would write $x^2 + y^2 = 16$.
- $\theta = 30°$: every point in that direction, both ways. That is a **line** through the origin.

Things that go around a center are easy in polar form. That is the reason to have it.

:::example
title: Give three other names for the polar point $(2, 135°)$, one of them with a negative $r$ and one with a negative angle.

1. Add a full turn: **$(2, 495°)$**.
   why: $135 + 360 = 495$. You face the same way.
   uses: [pre-unit]

2. Take away a full turn: **$(2, -225°)$**.
   why: $135 - 360 = -225$. That is a clockwise turn to the same direction.
   uses: []

3. Flip the direction and walk backwards: **$(-2, 315°)$**.
   why: $135 + 180 = 315$. Facing 315° and going 2 backwards lands up and to the left.
   uses: []

4. All four are the same point.
   why: It is 2 away from the origin, up and to the left.
   uses: []
:::

:::practice
q: Name the point $(5, 200°)$ with a negative $r$ and an angle between 0° and 360°.
answer: Turn half a turn: $200 - 180 = 20$. **$(-5, 20°)$**.
:::

:::problems
q: How far from the origin is $(7, 80°)$?
answer: **7**

q: In which quadrant is $(3, 100°)$?
answer: **II**

q: In which quadrant is $(-3, 100°)$?
answer: The opposite of Quadrant II: **IV**.

q: Which axis is $(4, 90°)$ on?
answer: **The positive y-axis**

q: Which axis is $(-4, 0°)$ on?
answer: Face right and walk backwards: **the negative x-axis**.

q: Are $(2, 30°)$ and $(2, 390°)$ the same point?
answer: The angles differ by a full turn. **Yes.**

q: Are $(2, 30°)$ and $(-2, 30°)$ the same point?
answer: **No.** They are on opposite sides of the origin.

q: Are $(6, 310°)$ and $(-6, 130°)$ the same point?
answer: $130 + 180 = 310$. **Yes.**

q: What shape is $r = 7$?
answer: **A circle of radius 7 around the origin**

q: What shape is $\theta = 90°$?
answer: **The y-axis**, both halves, since $r$ may be negative.

q: Write the point $(3, -45°)$ with an angle between 0° and 360°.
answer: **$(3, 315°)$**

q: A lighthouse sees a ship at $(8, 30°)$ and another at $(6, 120°)$, distances in miles. How far apart are the ships?
answer: The directions differ by 90°, so use Pythagoras: $\sqrt{64 + 36} =$ **10 miles**.
:::
