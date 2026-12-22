---
id: geo-solids
title: Solids, faces and nets
prereqs: [geo-arearect]
big: A solid takes up space, and a net is the flat pattern that folds into it.
recap: A polyhedron has flat faces, edges where faces meet and vertices where edges meet. For a simple one, V − E + F = 2.
check:
  q: How many faces does a box (rectangular prism) have?
  options: ["8", "6", "12", "4"]
  answer: 1
  why: Top, bottom and four sides. 8 counts the corners and 12 the edges.
---

## Flat shapes to solid ones

| Solid | Built from |
|---|---|
| {{prism|prism}} | two matching ends joined by rectangles (in a right prism) |
| cylinder | two circles and a curved side |
| {{pyramid|pyramid}} | one base and triangles meeting at a point |
| cone | a circle and a curved side meeting at a point |
| sphere | every point at one distance from a center |

A **face** is a flat side, an **edge** is where two faces meet, a **vertex** is a corner.

## Nets

Cut a cereal box along some edges and open it flat. That is its {{net|net}}.

:::widget geo
title: The net of a box
view: -1 15 -1 9
s: h | Height of the box | 1 | 2.5 | 0.5 | 2
pt: A = 3, h ; -
pt: B = 8, h ; -
pt: C = 8, h + 3 ; -
pt: D = 3, h + 3 ; -
pt: E = 3, 0 ; -
pt: F = 8, 0 ; -
pt: G = 8, 2 * h + 3 ; -
pt: H = 3, 2 * h + 3 ; -
pt: I = 3 - h, h ; -
pt: J = 3 - h, h + 3 ; -
pt: K = 8 + h, h ; -
pt: L = 8 + h, h + 3 ; -
pt: M = 13 + h, h ; -
pt: N = 13 + h, h + 3 ; -
poly: A B C D ; warm
poly: E F B A
poly: D C G H
poly: I A D J
poly: K M N L ; warm
seg: E F
seg: F G
seg: G H
seg: H E
seg: I M
seg: J N
seg: I J
seg: M N
seg: A B ; dim
seg: D C ; dim
seg: A D ; dim
seg: B C ; dim
seg: K L ; dim
read: Box 5 by 3 by {h}: six rectangles with total area <b>{2 * (15 + 5 * h + 3 * h)}</b>
caption: Fold along the dashed lines.
:::

## Euler's count

Count vertices, edges and faces of a box: $8 - 12 + 6 = 2$. It works for every solid with flat faces and no holes.

:::example
title: A pyramid has a square base. Count V, E and F.

1. V: four base corners and the tip, 5.
   why: Count the points.
   uses: []

2. E: four around the base and four up, 8.
   why: Count the lines.
   uses: []

3. F: the base and four triangles, 5. **5 − 8 + 5 = 2**.
   why: Euler's count checks the work.
   uses: []
:::

:::practice
q: A solid has 12 edges and 6 vertices. How many faces?
answer: $6 - 12 + F = 2$, so $F =$ **8**.
:::

:::problems
q: Edges of a cube?
answer: **12**.

q: Vertices of a cube?
answer: **8**.

q: Faces of a triangular prism?
answer: **5**.

q: Vertices of a triangular prism?
answer: **6**.

q: Faces of a pyramid with a triangle base?
answer: **4**.

q: What shape is the curved side of a can, unrolled?
answer: A **rectangle**.

q: V = 10 and F = 7. E?
answer: **15**.
:::
