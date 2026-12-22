---
id: geo-proveparallel
title: Proving lines are parallel
prereqs: [geo-parangles, geo-converse]
big: The angle rules also run backwards: the right angle pair proves that two lines are parallel.
recap: If a transversal makes equal corresponding angles, equal alternate angles, or same-side interior angles adding to 180°, then the two lines are parallel.
check:
  q: Which fact shows that two lines cut by a transversal are parallel?
  options: ["A pair of alternate interior angles are equal", "A pair of vertical angles are equal", "Two angles on one straight line add to 180°", "The lines look parallel"]
  answer: 0
  why: Vertical angles and angles on a line behave that way for any two lines, so they tell you nothing. Looking parallel is not proof.
---

## Running the rule backwards

Last page: **if** parallel, **then** the angles match. The [[geo-converse|converse]] says: **if** the angles match, **then** parallel.

A converse is not automatically true. This one is, and we accept it for corresponding angles and prove the rest from it.

| If you find | then |
|---|---|
| equal corresponding angles | the lines are parallel |
| equal alternate interior angles | the lines are parallel |
| equal alternate exterior angles | the lines are parallel |
| same-side interior adding to 180° | the lines are parallel |

:::widget geo
title: Tilt the bottom line
view: 0 10 0 7
s: e | Tilt of the bottom line | -12 | 12 | 2 | 6 | °
pt: A = 0.5, 5 ; -
pt: B = 9.5, 5 ; -
pt: Q = 4.13, 2 ; -
pt: P = 5.87, 5 ; -
pt: D = 4.13 + 4.5 * cos(e), 2 + 4.5 * sin(e) ; -
pt: C = 4.13 - 3.5 * cos(e), 2 - 3.5 * sin(e) ; -
line: A B
line: C D
line: Q P ; sec
ang: B P Q ; {angle(B,P,Q):0}°
ang: D Q P ; {angle(D,Q,P):0}°
read: The inside angles add to <b>{angle(B,P,Q) + angle(D,Q,P):0}°</b>.
caption: Only at a tilt of 0 is the sum 180°, and only then do the lines never meet.
:::

## Why a carpenter cares

Draw two lines both at right angles to the edge of a board. The corresponding angles are both 90°, so the lines are parallel. No need to follow them forever.

:::example
title: Same-side interior angles are 3x and 2x + 30. For what x are the lines parallel?

1. They must add to 180: $3x + 2x + 30 = 180$.
   why: That is the condition for parallel lines.
   uses: [geo-parangles]

2. $5x = 150$, so **x = 30**.
   why: Solve.
   uses: []
:::

:::practice
q: Corresponding angles are 72° and 73°. Are the lines parallel?
answer: **No.** They would have to be exactly equal.
:::

:::problems
q: Alternate interior angles are both 58°. Parallel?
answer: **Yes.**

q: Same-side interior angles are 101° and 79°. Parallel?
answer: $101 + 79 = 180$, so **yes**.

q: Same-side interior angles are 80° and 80°. Parallel?
answer: They add to **160°**, so **no**.

q: For what x are lines parallel if corresponding angles are 2x + 10 and 70?
answer: $2x + 10 = 70$, so $x =$ **30**.

q: Two lines are each perpendicular to a third line, in one plane. What are they?
answer: **Parallel.**

q: Do equal vertical angles prove lines parallel?
answer: **No.** Vertical angles are always equal.
:::
