---
id: geo-symmetry
title: Symmetry
prereqs: [geo-rigid]
big: A shape is symmetric if some flip or turn leaves it looking exactly the same.
recap: Line symmetry: a fold line gives two matching halves. Rotational symmetry: a turn of less than 360° matches the shape. A regular n-sided shape has n lines of symmetry and matches every 360°/n.
check:
  q: How many lines of symmetry does a square have?
  options: ["2", "1", "8", "4"]
  answer: 3
  why: Two go through the middles of opposite sides and two through opposite corners.
---

## Looks the same after the move

- **Line symmetry:** a flip over a line matches the shape to itself. A butterfly has one such line.
- **Rotational symmetry:** a turn of less than a full circle matches it. A pinwheel has this, often with no line symmetry at all.

## Regular shapes

A {{regular-polygon|regular polygon}} has all sides and all angles equal.

:::widget geo
title: Count the fold lines
view: -5 5 -3.6 3.6
s: n | Number of sides | 3 | 8 | 1 | 5
pt: O = 0, 0 ; -
circle: O 3 ; dim
ngon: O 3 n ; lines
read: A regular shape with {n:0} sides has <b>{n:0} fold lines</b> and matches itself every {360 / n:1}° of turn.
caption: More sides mean more ways to match. A circle has endlessly many.
:::

| Shape | Fold lines | Turns that match |
|---|---|---|
| equilateral triangle | 3 | 120°, 240° |
| square | 4 | 90°, 180°, 270° |
| rectangle (not square) | 2 | 180° |
| parallelogram (general) | 0 | 180° |

:::example
title: What is the smallest turn that matches a regular hexagon?

1. A hexagon has 6 equal corners around its center.
   why: One turn must carry each corner onto the next.
   uses: []

2. $360 \div 6 =$ **60°**.
   why: Share the full turn equally.
   uses: []
:::

:::practice
q: How many fold lines has a rectangle that is not a square?
answer: **2**. The diagonals are not fold lines.
:::

:::problems
q: Fold lines of an equilateral triangle?
answer: **3**.

q: Fold lines of a regular octagon?
answer: **8**.

q: Smallest matching turn of a regular pentagon?
answer: $360 \div 5 =$ **72°**.

q: Fold lines of a circle?
answer: **Endlessly many.**

q: Does the letter S have rotational symmetry?
answer: **Yes, at 180°.**

q: A regular shape matches every 45°. How many sides?
answer: $360 \div 45 =$ **8**.
:::
