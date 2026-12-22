---
id: geo-chords
title: Chords and the center
prereqs: [geo-arcs, geo-perpbis, geo-pythag]
big: A line from the center that meets a chord at 90° cuts the chord exactly in half.
recap: The perpendicular from the center bisects a chord. Equal chords are equally far from the center. So r² = d² + (half chord)².
check:
  q: A circle of radius 5 has a chord 3 from the center. How long is the chord?
  options: ["8", "4", "10", "6"]
  answer: 0
  why: Half the chord is the root of 25 − 9 = 16, which is 4. The whole chord is 8.
---

## The hidden right triangle

The center is equally far from both ends of a chord. So it lies on the chord's [[geo-perpbis|perpendicular bisector]].

:::widget geo
title: Slide the chord away from the center
view: -6 6 -4.2 4.2
s: d | Distance from center | 0 | 3.5 | 0.5 | 2
let: h = sqrt(3.6^2 - d^2)
pt: O = 0, 0 ; n
pt: A = -h, -d ; sw
pt: B = h, -d ; se
pt: M = 0, -d ; s
circle: O 3.6 ; dim
seg: A B ; sec
seg: O M
seg: O B
right: O M B
read: Radius 3.6, distance {d}, half chord {h:2}, chord <b>{2 * h:2}</b>
caption: The farther from the center, the shorter the chord.
:::

$$r^2 = d^2 + \left(\tfrac{c}{2}\right)^2$$

Also: equal chords are equally far from the center and cut off equal arcs.

To find the center of a broken plate, draw two chords and their perpendicular bisectors. They cross at the center.

:::example
title: A chord 24 long is 5 from the center. Find the radius.

1. Half the chord is 12.
   why: The perpendicular from the center bisects it.
   uses: []

2. $r = \sqrt{5^2 + 12^2} = 13$.
   why: A right triangle.
   uses: [geo-pythag]

3. **r = 13.**
   why: Check: $25 + 144 = 169$.
   uses: []
:::

:::practice
q: Radius 10, chord 16. Distance from the center?
answer: $\sqrt{100 - 64} =$ **6**.
:::

:::problems
q: Radius 13, distance 12. Chord?
answer: **10**.

q: Chord 8, distance 3. Radius?
answer: **5**.

q: Radius 17, chord 30. Distance?
answer: **8**.

q: Distance 0. What is the chord?
answer: A **diameter**.

q: Radius 6, chord 6. Distance?
answer: $\sqrt{36 - 9} =$ **$3\sqrt{3}$**.

q: Two chords are both 4 from the center. One is 9 long. The other?
answer: **9**.
:::
