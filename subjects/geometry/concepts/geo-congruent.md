---
id: geo-congruent
title: Same shape and same size
prereqs: [geo-triangle]
big: Two figures are congruent when one can be laid exactly on top of the other.
recap: Congruent triangles have all three pairs of sides equal and all three pairs of angles equal. The order of letters in the statement says which corners match.
check:
  q: Triangle ABC ≅ triangle DEF. Which side matches BC?
  options: ["DE", "DF", "AB", "EF"]
  answer: 3
  why: B and C are the second and third letters, so they match E and F.
---

## An exact copy

Two cookies from one cutter are {{congruent|congruent}}. You may slide, turn or flip one to lay it on the other. We write $\cong$.

## Letters carry the match

$\triangle ABC \cong \triangle DEF$ says A goes with D, B with E, C with F. So $AB = DE$, $BC = EF$, $CA = FD$, and the angles match too.

:::widget geo
title: A copy that slides and turns
view: -1 13 -1 7
s: t | Turn the copy | 0 | 360 | 15 | 40 | °
pt: A = 0, 0 ; sw
pt: B = 4, 0 ; se
pt: C = 1, 3 ; n
pt: D = 9, 3 ; -
pt: E = 9 + 4 * cos(t), 3 + 4 * sin(t) ; -
pt: F = 9 + 1 * cos(t) - 3 * sin(t), 3 + 1 * sin(t) + 3 * cos(t) ; -
poly: A B C
poly: D E F ; warm
seg: A B ; cv
seg: B C
seg: C A
seg: D E ; cv
seg: E F
seg: F D
read: AB = {dist(A,B)} and its copy = {dist(D,E)}. BC = {dist(B,C)} and its copy = {dist(E,F)}.
caption: Turning never changes a length or an angle. The teal sides are partners.
:::

Six facts make a congruence. The next pages show that three well chosen ones are enough.

:::example
title: Triangle PQR ≅ triangle XYZ. PQ = 6, angle Q = 50° and angle R = 70°. Find XY, angle Y and angle X.

1. XY matches PQ, so XY = 6.
   why: First two letters with first two letters.
   uses: []

2. Angle Y matches angle Q: 50°.
   why: Second letter with second letter.
   uses: []

3. Angle P = 60°, so **angle X = 60°**, XY = 6 and angle Y = 50°.
   why: $180 - 50 - 70 = 60$, and X matches P.
   uses: [geo-anglesum]
:::

:::practice
q: Are two triangles with the same three angles always congruent?
answer: **No.** One may be a bigger copy of the other.
:::

:::problems
q: ABC ≅ DEF. Which angle matches angle C?
answer: **Angle F.**

q: ABC ≅ DEF and DF = 9. Find AC.
answer: **9**.

q: ABC ≅ DEF, angle A = 45°. Find angle D.
answer: **45°**.

q: ABC ≅ DEF, AB = 2x + 1 and DE = 11. Find x.
answer: $2x + 1 = 11$, $x =$ **5**.

q: Is every square congruent to every other square?
answer: **No.** Sizes differ.

q: Congruent triangles: one has perimeter 30. The other?
answer: **30**.
:::
