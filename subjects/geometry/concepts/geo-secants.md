---
id: geo-secants
title: Angles made by crossing lines
prereqs: [geo-inscribed, geo-tangent]
big: Angles made by two lines meeting a circle are half the sum or half the difference of the arcs.
recap: Vertex inside: half the sum of the arcs. Vertex outside: half the difference. Vertex on the circle (tangent and chord): half the arc.
check:
  q: Two chords cross inside a circle, cutting arcs of 50° and 90°. What is the angle?
  options: ["20°", "70°", "140°", "45°"]
  answer: 1
  why: Inside the circle, take half the sum: (50 + 90) ÷ 2 = 70.
---

## Where is the vertex?

| Vertex | Angle |
|---|---|
| at the center | the arc |
| on the circle | half the arc |
| inside | half the **sum** of the two arcs |
| outside | half the **difference** of the two arcs |

A {{secant|secant}} is a line cutting a circle twice.

:::widget geo
title: Chords crossing inside
view: -6 6 -4.2 4.2
s: a | Right arc | 20 | 140 | 10 | 60 | °
s: b | Left arc | 20 | 140 | 10 | 100 | °
pt: A = 3.6 * cos(a / 2), 3.6 * sin(a / 2) ; ne
pt: B = 3.6 * cos(-a / 2), 3.6 * sin(-a / 2) ; se
pt: C = 3.6 * cos(180 - b / 2), 3.6 * sin(180 - b / 2) ; nw
pt: D = 3.6 * cos(180 + b / 2), 3.6 * sin(180 + b / 2) ; sw
pt: O = 0, 0 ; -
circle: O 3.6 ; dim
arc: O 3.6 -a/2 a/2
arc: O 3.6 180-b/2 180+b/2
seg: A D
seg: B C
read: Angle at the crossing = ({a:0} + {b:0}) ÷ 2 = <b>{(a + b) / 2:0}°</b>
caption: The crossing angle is the average of the two arcs it faces.
:::

**Why the sum:** draw a chord joining two ends. The crossing angle is an [[geo-exterior|exterior angle]] of the triangle, equal to two [[geo-inscribed|inscribed angles]]. Outside the circle the same idea gives a subtraction.

:::example
title: Two secants from an outside point cut arcs of 110° (far) and 30° (near). Find the angle.

1. The vertex is outside, so subtract.
   why: Check where the vertex is first.
   uses: []

2. $(110 - 30) \div 2 =$ **40°**.
   why: Half the difference.
   uses: []
:::

:::practice
q: A tangent and a chord meet on the circle, cutting an arc of 130°. Angle?
answer: **65°**.
:::

:::problems
q: Inside, arcs 40° and 80°.
answer: **60°**.

q: Outside, arcs 100° and 40°.
answer: **30°**.

q: On the circle, arc 56°.
answer: **28°**.

q: Inside, angle 75°, one arc 90°. The other?
answer: $150 - 90 =$ **60°**.

q: Outside, angle 25°, near arc 30°. Far arc?
answer: **80°**.

q: Two tangents cut arcs of 240° and 120°. Angle?
answer: **60°**.
:::
