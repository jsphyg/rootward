---
id: geo-parallel
title: Parallel lines and a transversal
prereqs: [geo-pairs]
big: When one line cuts across two others, it makes eight angles whose pairs have names.
recap: Parallel lines lie in one plane and never meet. A transversal crosses them. Corresponding angles are in matching spots, alternate interior angles are inside on opposite sides, and same-side interior angles are inside on the same side.
check:
  q: Two angles are between the two lines and on opposite sides of the transversal. What are they called?
  options: ["Corresponding angles", "Alternate interior angles", "Same-side interior angles", "Vertical angles"]
  answer: 1
  why: Interior means between the two lines. Alternate means on opposite sides of the cutting line.
---

## The cast

{{parallel|Parallel}} lines never meet, like the two rails of a track. We write $m \parallel n$.

A line that crosses both is a {{transversal|transversal}}. It makes four angles at each crossing.

:::widget geo
title: Eight angles
view: 0 10 0 7
pt: A = 0.5, 5 ; -
pt: B = 9.5, 5 ; -
pt: C = 0.5, 2 ; -
pt: D = 9.5, 2 ; -
line: A B
line: C D
pt: P = 6, 5 ; -
pt: Q = 4, 2 ; -
line: Q P ; sec
text: 6.9, 5.45 ; 1
text: 5.5, 5.45 ; 2
text: 5.2, 4.55 ; 3
text: 6.5, 4.55 ; 4
text: 4.9, 2.45 ; 5
text: 3.5, 2.45 ; 6
text: 3.2, 1.55 ; 7
text: 4.5, 1.55 ; 8
caption: Angles 3, 4, 5 and 6 are inside. Angles 1, 2, 7 and 8 are outside.
:::

| Pair name | Where they sit | Examples |
|---|---|---|
| corresponding | same spot at each crossing | 1 and 5, 2 and 6 |
| alternate interior | inside, opposite sides | 3 and 5, 4 and 6 |
| alternate exterior | outside, opposite sides | 1 and 7, 2 and 8 |
| same-side interior | inside, same side | 4 and 5, 3 and 6 |

The names describe **position**. They do not yet say anything about size.

:::example
title: In the figure, what kind of pair is angle 3 and angle 7?

1. Angle 3 is below the top line, on the left of the transversal.
   why: Find the spot of the first angle.
   uses: []

2. Angle 7 is below the bottom line, on the left.
   why: Find the spot of the second.
   uses: []

3. Same spot at each crossing, so they are **corresponding angles**.
   why: That is the definition.
   uses: []
:::

:::practice
q: In the figure, name the kind of pair: angles 2 and 8.
answer: Both are outside, on opposite sides: **alternate exterior**.
:::

:::problems
q: Angles 4 and 8?
answer: Same spot at each crossing: **corresponding**.

q: Angles 4 and 6?
answer: Inside, opposite sides: **alternate interior**.

q: Angles 3 and 6?
answer: Inside, same side: **same-side interior**.

q: Angles 1 and 3?
answer: Across one crossing: **vertical angles**.

q: Angles 1 and 2?
answer: They form a straight line: **supplementary neighbors**.

q: How many angles does a transversal make with two lines?
answer: Four at each crossing: **8**.

q: What symbol means "is parallel to"?
answer: **∥**.
:::
