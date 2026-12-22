---
id: geo-segments
title: Measuring segments
prereqs: [geo-points]
big: The length of a segment is the distance between its two ends, and the lengths of its pieces add up to the whole.
recap: On a number line, the distance between two points is the difference of their numbers, taken as positive. If B is between A and C, then AB + BC = AC.
check:
  q: Point B is between A and C. AB = 7 and AC = 19. What is BC?
  options: ["12", "26", "7", "13"]
  answer: 0
  why: The two pieces add to the whole, so BC = 19 − 7 = 12. Adding 19 and 7 treats AC as a piece.
---

## Reading a length off a ruler

Put a segment next to a ruler. One end sits at 2 and the other at 9. The length is $9 - 2 = 7$.

You do not need to start at zero. Subtract the two readings and drop any minus sign:

$$AB = |b - a|$$

Writing $AB$ with no bar means the **length** of the segment, a number.

## Pieces add up

If $B$ is between $A$ and $C$, then

$$AB + BC = AC$$

:::widget geo
title: Slide the point B
view: 0 12 0 3
s: b | Position of B | 2 | 10 | 0.5 | 5
pt: A = 1, 1.5 ; s
pt: C = 11, 1.5 ; s
pt: B = b, 1.5 ; n
seg: A C ; ln
tick: A B 1
read: AB + BC = {dist(A,B)} + {dist(B,C)} = <b>{dist(A,C)}</b>
caption: The two pieces change, but their total stays 10.
:::

Two segments with the same length are {{congruent|congruent}}. On drawings, matching small tick marks show this.

:::example
title: M, N and P are on a line, with N between the others. MN = x, NP = x + 4 and MP = 18. Find x.

1. Write the pieces adding to the whole: $x + (x + 4) = 18$.
   why: N is between M and P.
   uses: []

2. Combine: $2x + 4 = 18$, so $x =$ **7**.
   why: Take 4 from both sides, then halve.
   uses: []
:::

:::practice
q: A number line has A at −3 and B at 5. What is AB?
answer: $5 - (-3) =$ **8**.
:::

:::problems
q: Points at 4 and 15. Find the distance.
answer: $15 - 4 =$ **11**.

q: Points at −8 and −2. Find the distance.
answer: $-2 - (-8) =$ **6**.

q: Points at 7 and −5. Find the distance.
answer: $7 - (-5) =$ **12**.

q: B is between A and C. AB = 3.5 and BC = 6. Find AC.
answer: $3.5 + 6 =$ **9.5**.

q: B is between A and C. AC = 30 and BC = 11. Find AB.
answer: $30 - 11 =$ **19**.

q: B is between A and C, AB = 2x, BC = 5 and AC = 17. Find x.
answer: $2x + 5 = 17$, so $x =$ **6**.

q: B is between A and C, AB = 3x, BC = x and AC = 24. Find AB.
answer: $4x = 24$, so $x = 6$ and $AB =$ **18**.

q: A point is 6 units from 2 on a number line. Where can it be?
answer: At $2 + 6 =$ **8** or at $2 - 6 =$ **−4**.
:::
