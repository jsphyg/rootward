---
id: geo-cpctc
title: Using congruence to prove more
prereqs: [geo-asa, geo-proof]
big: Once two triangles are proved congruent, all their other matching parts are equal too.
recap: Matching parts of congruent triangles are equal (often written CPCTC). Prove the triangles congruent first, then claim the parts.
check:
  q: You want to prove two segments equal. What is a common plan?
  options: ["Show they are matching sides of congruent triangles", "Measure them on the drawing", "Show the triangles have equal angles only", "Assume they are equal and work backwards"]
  answer: 0
  why: Congruent triangles have all matching parts equal. Measuring and assuming are not proof.
---

## The two-step move

1. Prove two triangles congruent, with SSS, SAS, ASA, AAS or HL.
2. Then say that any other pair of matching parts is equal.

The reason is written {{cpctc|CPCTC}}: corresponding parts of congruent triangles are congruent.

**Order matters.** You cannot use CPCTC to help prove the congruence itself.

## A river without a bridge

To find the width AB across a river: walk to a point C, keep going the same distance to D, and do the same from B to E. Now ED, on dry land, equals AB.

:::widget geo
title: Measure the river from one bank
view: -6 6 -4.5 4.5
s: w | Where the tree is | 1 | 4 | 0.5 | 3
pt: A = -2, w ; nw
pt: B = 2, w ; ne
pt: C = 0, 0 ; e
pt: D = 2, -w ; se
pt: E = -2, -w ; sw
poly: A B C
poly: D E C ; warm
seg: A D
seg: B E
seg: A B ; sec
seg: E D ; sec
read: AB = {dist(A,B)} and ED = <b>{dist(E,D)}</b>
caption: C is the midpoint of both crossing lines, so the two triangles match by SAS.
:::

:::example
title: In the river figure, C is the midpoint of AD and of BE. Prove AB = DE.

1. AC = DC and BC = EC. *Definition of midpoint.*
   why: Two side pairs.
   uses: []

2. Angle ACB = angle DCE. *Vertical angles.*
   why: The angle between those sides.
   uses: [geo-pairs]

3. Triangle ACB ≅ triangle DCE. *SAS.*
   why: Congruence comes first.
   uses: [geo-sss]

4. So **AB = DE**. *CPCTC.*
   why: They are matching sides.
   uses: []
:::

:::practice
q: After proving triangle PQS ≅ triangle RQS, what can you say about angle P and angle R?
answer: **They are equal**, by CPCTC.
:::

:::problems
q: What does CPCTC let you conclude?
answer: **Matching sides and angles are equal.**

q: Can you use it before proving congruence?
answer: **No.**

q: ABC ≅ DEF by SSS. Is angle B = angle E?
answer: **Yes.**

q: In the river figure, if ED = 4, how wide is AB?
answer: **4**.

q: AB = AC and M is the midpoint of BC. Which test gives ABM ≅ ACM?
answer: **SSS.**

q: In that figure, the two angles at M are equal and on a line. How big are they?
answer: **90°** each.
:::
