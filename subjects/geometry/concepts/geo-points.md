---
id: geo-points
title: Points, lines and planes
prereqs: []
big: A point is a spot, a line is a straight path that never ends, and a plane is a flat surface that never ends.
recap: A point marks a place and has no size. A line runs straight forever both ways. A segment is the piece of a line between two points. A ray starts at one point and runs forever one way.
check:
  q: Which of these has two endpoints?
  options: ["A line", "A ray", "A segment", "A plane"]
  answer: 2
  why: A segment stops at both ends. A ray stops at only one end. A line and a plane do not stop at all.
---

## Three ideas everything is built from

Every shape in this course is made of points, lines and flat surfaces.

- A **point** is a location. It has no width. We name it with a capital letter, like $A$.
- A **line** is straight and goes on forever in both directions.
- A {{plane|plane}} is flat, like a tabletop that goes on forever.

A dot on paper has some size. The point it stands for has none.

## Pieces of a line

| Name | What it is | Written |
|---|---|---|
| segment | from one point to another, then stop | $\overline{AB}$ |
| ray | start at one point, go forever one way | $\overrightarrow{AB}$ |
| line | forever both ways | $\overleftrightarrow{AB}$ |

:::widget geo
title: Segment, ray and line
view: 0 10 0 6
pt: A = 3, 5 ; n
pt: B = 6, 5 ; n
seg: A B ; cv
pt: C = 3, 3 ; n
pt: D = 6, 3 ; n
ray: C D ; sec
pt: E = 3, 1 ; n
pt: F = 6, 1 ; n
line: E F ; ln
text: 1, 5 ; segment
text: 1, 3 ; ray
text: 1, 1.45 ; line
caption: The ray keeps going past D. The line keeps going past both points.
:::

## One rule we accept

Through two different points there is exactly **one** straight line. This is why a builder stretches a string between two nails to get a straight edge.

Points on the same line are called {{collinear|collinear}}.

:::example
title: Points P, Q and R are on one line, in that order. How many different segments do they make?

1. List every pair of points: PQ, QR and PR.
   why: Each segment is fixed by its two ends.
   uses: []

2. There are **3 segments**.
   why: PQ and QP are the same segment, so count it once.
   uses: []
:::

:::practice
q: A flashlight beam starts at the bulb and keeps going. Which is it most like?
answer: A **ray**. It has one starting point and runs one way.
:::

:::problems
q: How many endpoints does a line have?
answer: **None.**

q: How many endpoints does a ray have?
answer: **One**, the point where it starts.

q: Are rays $\overrightarrow{AB}$ and $\overrightarrow{BA}$ the same?
answer: **No.** They start at different points and run opposite ways.

q: Are segments $\overline{AB}$ and $\overline{BA}$ the same?
answer: **Yes.** They have the same two ends.

q: How many lines pass through two different points?
answer: **Exactly one.**

q: How many lines pass through one point?
answer: **As many as you like.** Turn a line around the point.

q: Four points sit at the corners of a square. How many segments join them in pairs?
answer: Four sides and two diagonals: **6**.
:::
