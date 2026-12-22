---
id: geo-inscribed
title: Angles with their corner on the circle
prereqs: [geo-arcs, geo-isosceles]
big: An angle with its vertex on the circle is half the central angle that cuts off the same arc.
recap: Inscribed angle = half its arc. Angles cutting off the same arc are equal. An angle in a semicircle is 90°.
check:
  q: An inscribed angle cuts off an arc of 100°. How big is the angle?
  options: ["100°", "200°", "50°", "80°"]
  answer: 2
  why: An inscribed angle is half its arc.
---

## Stand anywhere on the rim

An {{inscribed-angle|inscribed angle}} has its vertex on the circle. Move the vertex around: the angle does not change.

:::widget geo
title: Move the viewer
view: -6 6 -4.2 4.2
s: a | Arc size | 40 | 180 | 10 | 100 | °
s: p | Where the vertex is | 110 | 250 | 10 | 180 | °
let: h = a / 2
pt: O = 0, 0 ; -
pt: A = 3.6 * cos(-h), 3.6 * sin(-h) ; se
pt: B = 3.6 * cos(h), 3.6 * sin(h) ; ne
pt: P = 3.6 * cos(p), 3.6 * sin(p) ; w
circle: O 3.6 ; dim
arc: O 3.6 -h h
seg: O A ; dim
seg: O B ; dim
seg: P A
seg: P B
ang: A P B ; {angle(A,P,B):0}°
ang: A O B ; {a:0}°
read: Center angle {a:0}°, rim angle <b>{angle(A,P,B):0}°</b>: half.
caption: Only the arc size matters, not where you stand.
:::

## Why

Take the case where one side of the angle is a diameter. The radius to the other end makes an [[geo-isosceles|isosceles triangle]] with two equal angles $x$. The central angle is its exterior angle, $x + x = 2x$. Other positions are two such pieces added or subtracted.

## Two gifts

- An angle in a **semicircle** is $\tfrac{1}{2} \times 180 = 90°$.
- A four-sided shape with its corners on a circle has **opposite angles adding to 180°**.

:::example
title: AB is a diameter, C is on the circle, AC = 6 and BC = 8. Find the radius.

1. Angle C = 90°.
   why: It stands on a diameter.
   uses: []

2. $AB = \sqrt{36 + 64} = 10$.
   why: Pythagorean theorem.
   uses: []

3. The radius is **5**.
   why: Half the diameter.
   uses: []
:::

:::practice
q: An inscribed angle is 35°. Its arc?
answer: **70°**.
:::

:::problems
q: Arc 80°. Inscribed angle?
answer: **40°**.

q: Central angle 150°. Inscribed angle on the same arc?
answer: **75°**.

q: Inscribed angle 90°. Arc?
answer: **180°**.

q: Two inscribed angles share an arc. One is 27°. The other?
answer: **27°**.

q: Opposite angle to 100° in a four-sided shape on a circle?
answer: **80°**.

q: An equilateral triangle sits on a circle. Each arc?
answer: **120°**.
:::
