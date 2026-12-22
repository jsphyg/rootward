---
id: geo-parangles
title: Equal angles on parallel lines
prereqs: [geo-parallel, algebra:alg-both]
big: When the two lines are parallel, the eight angles come in only two sizes.
recap: If lines are parallel: corresponding angles are equal, alternate angles are equal, and same-side interior angles add to 180°.
check:
  q: Parallel lines are cut by a transversal. One same-side interior angle is 70°. What is the other?
  options: ["70°", "20°", "290°", "110°"]
  answer: 3
  why: Same-side interior angles add to 180°, so the other is 110°. They are not equal unless both are 90°.
---

## Slide one crossing onto the other

If the lines are parallel, the transversal hits both at the same slant. Slide the top crossing down and it lands exactly on the bottom one.

We **accept** this as a postulate: corresponding angles are equal.

:::widget geo
title: Change the slant
view: 0 10 0 7
s: t | Angle of the transversal | 40 | 140 | 5 | 60 | °
pt: A = 0.5, 5 ; -
pt: B = 9.5, 5 ; -
pt: C = 0.5, 2 ; -
pt: D = 9.5, 2 ; -
pt: P = 5 + 1.5 * cos(t) / sin(t), 5 ; -
pt: Q = 5 - 1.5 * cos(t) / sin(t), 2 ; -
line: A B
line: C D
line: Q P ; sec
ang: B P Q ; {180 - t:0}°
ang: D Q P ; {t:0}°
ang: C Q P ; {180 - t:0}°
read: Inside, same side: {180 - t:0}° + {t:0}° = <b>180°</b>. Inside, opposite sides: {180 - t:0}° = {180 - t:0}°.
caption: There are only two sizes, and they add to 180°.
:::

## What follows

| Pair | If the lines are parallel |
|---|---|
| corresponding | equal |
| alternate interior | equal |
| alternate exterior | equal |
| same-side interior | add to 180° |

**Proof for alternate interior.** Angle 3 equals angle 1 (vertical angles). Angle 1 equals angle 5 (corresponding). So angle 3 equals angle 5.

**These only work for parallel lines.** Check that first.

:::example
title: Lines are parallel. Alternate interior angles are 5x − 12 and 3x + 24. Find them.

1. $5x - 12 = 3x + 24$.
   why: Alternate interior angles are equal.
   uses: [geo-parallel]

2. $2x = 36$, so $x = 18$.
   why: Collect x on one side.
   uses: [algebra:alg-both]

3. Each angle is **78°**.
   why: $5(18) - 12 = 78$.
   uses: []
:::

:::practice
q: Same-side interior angles are x and x + 40. Find x.
answer: $2x + 40 = 180$, so $x =$ **70°**.
:::

:::problems
q: A corresponding angle is 64°. Find its partner.
answer: **64°**.

q: An alternate exterior angle is 115°. Find its partner.
answer: **115°**.

q: A same-side interior angle is 95°. Find its partner.
answer: $180 - 95 =$ **85°**.

q: One of the eight angles is 30°. How many of the eight are 150°?
answer: **4**.

q: Corresponding angles are 4x and 2x + 50. Find x.
answer: $2x = 50$, so $x =$ **25**.

q: Same-side interior angles are 2x and 3x. Find both.
answer: $5x = 180$, so $x = 36$: **72° and 108°**.

q: One angle is 90°. What are the other seven?
answer: **All 90°**.
:::
