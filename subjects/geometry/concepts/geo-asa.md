---
id: geo-asa
title: Angle-side-angle and angle-angle-side
prereqs: [geo-sss, geo-anglesum]
big: Two angles and one matching side are also enough to prove triangles congruent.
recap: ASA: two angles and the side between them. AAS: two angles and a side not between them. Both prove congruence.
check:
  q: Which is NOT a test for congruent triangles?
  options: ["SSS", "ASA", "AAA", "AAS"]
  answer: 2
  why: Three equal angles give the same shape but not the same size.
---

## Two sight lines

Stand a known distance apart and each point at a boat. The two angles and the distance between you fix where the boat is.

- **ASA:** two angles and the {{included-side|included side}}.

:::widget geo
title: Two angles fix the third corner
view: -1 11 -1 8
s: a | Angle at A | 30 | 80 | 5 | 50 | °
s: b | Angle at B | 30 | 80 | 5 | 60 | °
let: x = 8 * tan(b) / (tan(a) + tan(b))
pt: A = 1, 0 ; sw
pt: B = 9, 0 ; se
pt: C = 1 + x, min(x * tan(a), 7) ; n
ray: A C ; dim
ray: B C ; dim
seg: A B ; cv
seg: B C
seg: C A
ang: C A B ; {a:0}°
ang: A B C ; {b:0}°
caption: The two rays can cross at only one point.
:::

## AAS follows

If two angles match, the third matches too, since all three add to 180°. So an outside side can always be turned into an ASA case.

## Why AAA fails

A small and a large equilateral triangle have the same three angles. They are not congruent.

:::example
title: AB is parallel to CD, and M is the midpoint of AD. Lines AD and BC cross at M. Prove triangle ABM ≅ triangle DCM.

1. Angle A = angle D. *Alternate interior angles.*
   why: AB and CD are parallel and AD crosses them.
   uses: [geo-parangles]

2. AM = DM. *Definition of midpoint.*
   why: M splits AD in half.
   uses: []

3. Angle AMB = angle DMC. *Vertical angles.*
   why: The two lines cross at M.
   uses: [geo-pairs]

4. **Triangle ABM ≅ triangle DCM** by ASA.
   why: The side AM lies between the two angles used.
   uses: []
:::

:::practice
q: Angle A = angle D, angle B = angle E, and BC = EF. Which test?
answer: The side is not between the angles: **AAS**.
:::

:::problems
q: Two angles and the side between them. Name the test.
answer: **ASA.**

q: Two angles and another side. Name the test.
answer: **AAS.**

q: Angles 40° and 60° in both, with the side between equal to 5 in both. Congruent?
answer: **Yes, ASA.**

q: Angles 40°, 60°, 80° in both. Congruent?
answer: **Not necessarily.**

q: Angles 40° and 60°. What is the third?
answer: **80°**.

q: Side 5 is between 40° and 60° in one triangle, and across from 40° in the other. Must they be congruent?
answer: **No.** The equal sides must be in matching places.
:::
