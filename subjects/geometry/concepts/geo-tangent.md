---
id: geo-tangent
title: Tangent lines
prereqs: [geo-circle, geo-perp, geo-pythag]
big: A tangent touches a circle at one point and meets the radius there at a right angle.
recap: A tangent is perpendicular to the radius at the touching point. Two tangents from one outside point are equal in length.
check:
  q: A tangent from point P touches a circle of radius 5 at T. P is 13 from the center. How long is PT?
  options: ["8", "18", "13", "12"]
  answer: 3
  why: The radius meets the tangent at 90°, so PT is the root of 169 − 25 = 144.
---

## Just touching

A {{tangent|tangent}} line meets a circle at exactly one point, like a road under a wheel.

That point is the closest point of the line to the center. The shortest path to a line is [[geo-perp|perpendicular]]. So the radius meets the tangent at **90°**.

:::widget geo
title: Two tangents from one point
view: -5 11 -4.2 4.2
s: d | Distance of P from center | 3.5 | 9 | 0.5 | 6
let: a = acos(3 / d)
pt: O = 0, 0 ; w
pt: P = d, 0 ; e
pt: T = 3 * cos(a), 3 * sin(a) ; n
pt: U = 3 * cos(a), -3 * sin(a) ; s
circle: O 3 ; dim
seg: P T ; sec
seg: P U ; sec
seg: O T
seg: O U
seg: O P ; dim
right: O T P
right: O U P
read: PT = {dist(P,T):2} and PU = <b>{dist(P,U):2}</b>
caption: The two tangents are always equal.
:::

**Why equal:** the two triangles share OP, have equal radii and right angles. That is [[geo-hl|HL]].

:::example
title: How far can you see from 2 m above a calm sea? (Earth's radius is about 6,371,000 m.)

1. Your sight line is a tangent, meeting the radius at 90°.
   why: It just grazes the water.
   uses: []

2. $d = \sqrt{6371002^2 - 6371000^2} \approx 5048$.
   why: The center, your eye and the horizon make a right triangle.
   uses: [geo-pythag]

3. **About 5 km.**
   why: 5048 m.
   uses: []
:::

:::practice
q: Two tangents from P. One is 3x − 2, the other x + 8. Find x.
answer: $2x = 10$, **x = 5**.
:::

:::problems
q: Angle between a tangent and the radius there?
answer: **90°**.

q: Radius 8, tangent 15. Distance to the center?
answer: **17**.

q: Center distance 10, tangent 8. Radius?
answer: **6**.

q: One tangent from P is 9. The other?
answer: **9**.

q: Tangents from P make 40° with each other. Angle at the center between the radii?
answer: $360 - 90 - 90 - 40 =$ **140°**.

q: A circle fits in a triangle with sides 3, 4, 5. Each side is what to it?
answer: A **tangent**.
:::
