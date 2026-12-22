---
id: geo-perp
title: Perpendicular lines and shortest distance
prereqs: [geo-parallel]
big: Perpendicular lines meet at a right angle, and the perpendicular path is the shortest way from a point to a line.
recap: Perpendicular lines make 90° angles. The distance from a point to a line is the length of the perpendicular segment from the point to the line.
check:
  q: What is the shortest path from a point to a line?
  options: ["A segment that meets the line at 45°", "The segment to any point on the line", "The segment that meets the line at 90°", "A curved path"]
  answer: 2
  why: Any slanted path is the long side of a right triangle whose short side is the perpendicular, so it is longer.
---

## Square corners

Two lines are {{perpendicular|perpendicular}} if they meet at 90°. We write $\ell \perp m$. One right angle at the crossing forces all four to be right.

## Distance from a point to a line

You are on a beach and want to reach the water. Walking straight at it is shortest.

:::widget geo
title: Slide the landing spot
view: 0 10 0 6
s: x | Where you land | 1 | 9 | 0.5 | 8
pt: A = 0.5, 1 ; -
pt: B = 9.5, 1 ; -
pt: F = 4, 1 ; s
pt: P = 4, 5 ; n
pt: X = x, 1 ; s
line: A B
seg: P F ; dim
seg: P X ; sec
right: B F P
read: Your path is <b>{dist(P,X):2}</b>. The straight drop PF is 4.
caption: The path is shortest when X sits on F.
:::

So "the distance to a line" always means the perpendicular one.

## With parallel lines

- Two lines perpendicular to the same line are parallel.
- If a line is perpendicular to one of two parallel lines, it is perpendicular to the other.

The distance between parallel lines is the same everywhere.

:::example
title: Lines m and n are parallel, and line t is perpendicular to m. What angle does t make with n?

1. t meets m at 90°.
   why: Definition of perpendicular.
   uses: []

2. The corresponding angle at n is also 90°.
   why: The lines are parallel.
   uses: [geo-parallel]

3. So **t is perpendicular to n**.
   why: A right angle at the crossing.
   uses: []
:::

:::practice
q: Perpendicular lines make an angle of 2x + 10. Find x.
answer: $2x + 10 = 90$, so $x =$ **40**.
:::

:::problems
q: How many right angles do two perpendicular lines make?
answer: **4**.

q: In a plane, how many lines through a point are perpendicular to a given line?
answer: **Exactly one.**

q: Two lines are both perpendicular to line k. How are they related?
answer: **Parallel.**

q: Two perpendicular lines cross. An angle is split into parts of 35° and x. Find x.
answer: $90 - 35 =$ **55°**.

q: A slanted path from P to a line is 7 long. Can the distance from P to the line be 9?
answer: **No.** The distance is the shortest path, so it is at most **7**.

q: A ladder leans on level ground. Which length is the height it reaches?
answer: The **perpendicular** drop from its top to the ground.
:::
