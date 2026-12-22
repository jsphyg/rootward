---
id: geo-hl
title: Why two sides and any angle is not enough
prereqs: [geo-asa]
big: Two sides and an angle outside them can give two different triangles, except when that angle is a right angle.
recap: SSA is not a congruence test. In right triangles, a matching hypotenuse and leg (HL) is enough.
check:
  q: When do two matching sides and a non-included angle prove congruence?
  options: ["Always", "When the angle is acute", "When the angle is 90°", "When the sides are equal to the angle"]
  answer: 2
  why: With a right angle this is the hypotenuse-leg test. With an acute angle two triangles can fit.
---

## One description, two triangles

Fix an angle and a side next to it. Now swing the second side. It may hit the base line twice.

:::widget geo
title: The swinging side
view: -1 13 -2 6
s: r | Length of the swinging side | 3 | 7 | 0.5 | 4
let: h = 3
pt: A = 0, 0 ; sw
pt: C = 4, h ; n
pt: E = 12, 0 ; -
pt: P = 4 - sqrt(max(0, r^2 - h^2)), 0 ; s
pt: Q = 4 + sqrt(max(0, r^2 - h^2)), 0 ; s
seg: A E
seg: A C
circle: C r ; dim
seg: C P ; sec
seg: C Q ; sec
read: AC = 5, and the swinging side is {r}. It reaches the base at P and Q.
caption: Triangles APC and AQC share the angle at A and two side lengths, yet differ.
:::

When the swinging side is 5 or more, the left point falls at or behind A and only one triangle is left. At exactly 3 it touches once, at a right angle.

## The right triangle exception

In a right triangle the side across from the right angle is the {{hypotenuse|hypotenuse}}. The other two are {{leg|legs}}.

**HL:** if the hypotenuses match and one pair of legs matches, the triangles are congruent. The [[geo-pythag|Pythagorean theorem]] later shows why: the third side is forced.

:::example
title: Two right triangles each have hypotenuse 10 and a leg of 6. Are they congruent?

1. Both have a right angle, equal hypotenuses and an equal leg.
   why: These are the conditions for HL.
   uses: []

2. **Yes, by HL.**
   why: The third side must be 8 in both.
   uses: []
:::

:::practice
q: Which tests work for every triangle?
answer: **SSS, SAS, ASA and AAS.**
:::

:::problems
q: Does HL work for triangles with no right angle?
answer: **No.**

q: What is the side across from the right angle called?
answer: **Hypotenuse.**

q: Is SSA a valid test?
answer: **No.**

q: Right triangles with equal legs 3 and 4. Which test?
answer: The right angle is between them: **SAS**.

q: Right triangles with hypotenuse 13 and leg 5. Which test?
answer: **HL.**

q: In the figure, what is the shortest swinging side that reaches the base?
answer: The height, **3**.
:::
