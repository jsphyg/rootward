---
id: geo-circle
title: The parts of a circle
prereqs: [geo-segments]
big: A circle is every point at one fixed distance from a center.
recap: Radius: center to circle. Diameter: across through the center, twice the radius. Chord: any segment joining two points on the circle.
check:
  q: A circle has a diameter of 18. What is its radius?
  options: ["36", "18", "56.5", "9"]
  answer: 3
  why: The radius is half the diameter. 56.5 is about the distance around.
---

## One distance, all around

Tie a pencil to a pin with string and go around. Every point is the same distance from the pin. That shape is a {{circle|circle}}.

:::widget geo
title: The named parts
view: -6 6 -4.2 4.2
s: t | Where the chord ends | 20 | 170 | 5 | 70 | °
pt: O = 0, 0 ; s
pt: A = 3.5, 0 ; e
pt: B = -3.5, 0 ; w
pt: C = 3.5 * cos(t), 3.5 * sin(t) ; n
circle: O 3.5
seg: B A ; ln
seg: A C ; sec
seg: O C ; dim
read: Radius 3.5, diameter AB = 7, chord AC = <b>{dist(A,C):2}</b>
caption: A chord is longest when it passes through the center.
:::

| Part | What it is |
|---|---|
| {{radius|radius}} | center to the circle |
| {{diameter|diameter}} | across through the center: $d = 2r$ |
| {{chord|chord}} | joins two points of the circle |
| arc | a piece of the circle itself |
| sector | a slice, like pizza |
| tangent | a line touching at one point |
| secant | a line cutting through at two points |

All circles are [[geo-similar|similar]] to each other.

:::example
title: A chord is as long as the radius. What triangle does it make with the center?

1. Two sides are radii, and the third equals them.
   why: Every radius has the same length.
   uses: []

2. It is **equilateral**, so the angle at the center is 60°.
   why: Three equal sides give three equal angles.
   uses: [geo-segments]
:::

:::practice
q: Radius 6. Longest possible chord?
answer: The diameter, **12**.
:::

:::problems
q: Radius 4.5. Diameter?
answer: **9**.

q: Diameter 1. Radius?
answer: **0.5**.

q: Is every diameter a chord?
answer: **Yes.**

q: Is every chord a diameter?
answer: **No.**

q: Is the center part of the circle itself?
answer: **No.** The circle is only the rim.

q: Two circles have radii 3 and 5 and the same center. Width of the ring?
answer: **2**.
:::
