---
id: geo-simtests
title: Proving triangles similar
prereqs: [geo-similar, geo-anglesum]
big: For triangles, two matching angles are already enough to make them similar.
recap: AA: two equal angle pairs. SAS similarity: two side pairs in the same ratio with equal angles between. SSS similarity: all three side pairs in the same ratio.
check:
  q: Triangle 1 has angles 50° and 60°. Triangle 2 has angles 50° and 70°. Are they similar?
  options: ["No", "Only if the sides are equal", "Yes", "It cannot be decided"]
  answer: 2
  why: The third angles are 70° and 60°, so both triangles have 50°, 60° and 70°.
---

## Why two angles are enough

If two angles match, the third matches too. Dilate one triangle until one side agrees, and [[geo-asa|ASA]] says they fit exactly.

| Test | Needs |
|---|---|
| **AA** | two pairs of equal angles |
| **SAS~** | two pairs of sides in one ratio, equal angle between |
| **SSS~** | three pairs of sides in one ratio |

:::widget geo
title: Same angles, any size
view: -1 12 -1 8
s: k | Size of the outer triangle | 1 | 2 | 0.25 | 1.5
pt: A = 0, 0 ; sw
pt: B = 5, 0 ; s
pt: C = 1.5, 3.5 ; w
pt: D = 5 * k, 0 ; s
pt: E = 1.5 * k, 3.5 * k ; n
poly: A D E ; warm
poly: A B C
seg: A D
seg: A E
seg: B C ; cv
seg: D E ; sec
ang: A B C ; {angle(A,B,C):0}°
ang: A D E ; {angle(A,D,E):0}°
read: AD ÷ AB = {dist(A,D) / dist(A,B):2} and DE ÷ BC = <b>{dist(D,E) / dist(B,C):2}</b>
caption: The sides are parallel, the angles match and every ratio agrees.
:::

:::example
title: AB is parallel to DE, and lines AE and BD cross at C. Show triangle ABC ~ triangle EDC.

1. Angle A = angle E. *Alternate interior angles.*
   why: AB and DE are parallel.
   uses: [geo-parallel]

2. Angle ACB = angle ECD. *Vertical angles.*
   why: The lines cross at C.
   uses: [geo-pairs]

3. **Triangle ABC ~ triangle EDC** by AA.
   why: Two pairs of angles match.
   uses: []
:::

:::practice
q: Sides 2, 3, 4 and sides 6, 9, 12. Similar?
answer: Every ratio is 3: **yes, by SSS similarity**.
:::

:::problems
q: Two right triangles each have a 30° angle. Similar?
answer: **Yes, by AA.**

q: Sides 4, 5, 6 and 8, 10, 13. Similar?
answer: $13 \div 6$ is not 2: **no**.

q: Sides 6 and 9 around 40°, and 8 and 12 around 40°. Similar?
answer: Both ratios are $\dfrac{4}{3}$: **yes, SAS similarity**.

q: Are all equilateral triangles similar?
answer: **Yes.**

q: In the figure, if AB = 5 and AD = 10, and BC = 4, find DE.
answer: $k = 2$: **8**.

q: Is SSA a similarity test?
answer: **No.**
:::
