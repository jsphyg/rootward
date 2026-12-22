---
id: pre-similar
title: Same shape, different size
prereqs: [pre-angle, algebra:alg-proportion]
big: Two triangles with the same angles are the same shape, so their sides are in the same ratio.
recap: Triangles with matching angles are called similar. One is a scaled copy of the other, so every side is multiplied by the same number. That means the ratio of two sides depends on the angles and not on the size.
check:
  q: A triangle has sides 3, 4 and 5. A triangle of the same shape has a shortest side of 12. How long is its longest side?
  options: ["20", "14", "15", "16"]
  answer: 0
  why: The shortest side went from 3 to 12, so everything is multiplied by 4. The longest side is 5 × 4 = 20. Adding 9 to every side gives 14, but scaling multiplies. 16 is the middle side.
same: [geometry:geo-similar]
---

## Measuring a tree with a stick

A tree casts a shadow 12 meters long. At the same moment, a 1-meter stick casts a shadow of 1.5 meters. How tall is the tree?

The sun's rays come in at the same slant for both. So the tree and its shadow make a triangle with the same angles as the stick and its shadow. One is a blown-up copy of the other.

The tree's shadow is $12 \div 1.5 = 8$ times as long. So the tree is 8 times as tall as the stick: **8 meters**. You never had to climb it.

## Similar triangles

Two triangles are {{similar|similar}} if they have the same three angles. Then one is a scaled copy of the other. Every side is multiplied by the same number, the {{scale-factor|scale factor}}.

**You need to match only two angles.** The three angles add to 180°, so the third one follows.

For right triangles it is even easier. They already share a 90° angle. So **one** more matching angle is enough.

## The fact that makes trigonometry work

Draw a right triangle with a 30° angle. Now draw a bigger one, also with 30°. Divide the side across from the 30° by the longest side, in each.

| triangle | side across from 30° | longest side | ratio |
|---|---|---|---|
| small | 1 | 2 | 0.5 |
| medium | 3.5 | 7 | 0.5 |
| large | 20 | 40 | 0.5 |

*Notice: the size changes, but the ratio stays at 0.5.*

**Why?** If you double a triangle, you double the top *and* the bottom of the fraction. The 2s cancel.

:::widget righttri
mode: similar
caption: Change the length first. The ratio does not move. Now change the angle. The ratio changes.
:::

So the ratio belongs to the **angle**, not to the triangle. Every angle has its own number. If you had a list of those numbers, you could find sides you cannot reach. That list is what the sine, cosine and tangent buttons on a calculator hold.

## Setting up a proportion

Match the sides that play the same part. Then

$$\frac{\text{side in the big one}}{\text{same side in the small one}}$$

is the same for all three pairs. Put the unknown on top if you can. It makes the last step a single multiplication.

Geometry has more on this: [[geometry:geo-similar|similar shapes]].

:::example
title: A 6-foot person stands 10 feet from a street lamp. The person's shadow is 5 feet long. How tall is the lamp?

1. There are two right triangles with the same angle at the tip of the shadow: the person with the shadow, and the lamp with the whole ground distance.
   why: They share the corner at the tip, and both have a right angle. So they are similar.
   uses: [pre-angle]

2. The big triangle's base is $10 + 5 = 15$ feet.
   why: It runs from the lamp to the tip of the shadow, not only to the person. This is the usual slip.
   uses: []

3. The scale factor is $\dfrac{15}{5} = 3$.
   why: Compare the two bases.
   uses: [algebra:alg-proportion]

4. The lamp is $6 \times 3 = 18$, so **18 feet** tall.
   why: Heights scale by the same number as bases.
   uses: [algebra:alg-proportion]
:::

:::practice
q: A right triangle has short sides 5 and 8. A similar one has 20 in place of the 5. Find its other short side.
answer: The scale factor is $20 \div 5 = 4$. $8 \times 4 =$ **32**.
:::

:::problems
q: A triangle with sides 2, 3 and 4 is scaled by 5. Find the new sides.
answer: **10, 15 and 20**

q: Two triangles have angles 40°, 60°, 80° and 40°, 80°, 60°. Are they similar?
answer: **Yes.** The angles are the same three. The order does not matter.

q: One right triangle has a 25° angle. Another right triangle has a 65° angle. Are they similar?
answer: **Yes.** The first has 90°, 25° and 65°. So does the second.

q: A 2-meter pole has a 3-meter shadow. A building has a 45-meter shadow at the same time. How tall is it?
answer: $45 \div 3 = 15$, and $2 \times 15 =$ **30 meters**.

q: On a map, 2 cm stands for 5 km. Two towns are 7 cm apart. How far apart are they really?
answer: $7 \div 2 = 3.5$, and $5 \times 3.5 =$ **17.5 km**.

q: A right triangle has a side of 4 across from its smallest angle and a hypotenuse of 10. A similar one has a hypotenuse of 25. Find its smallest side.
answer: The ratio is $4 \div 10 = 0.4$. $25 \times 0.4 =$ **10**.

q: In every right triangle with a certain angle, the side across from it is 0.6 of the hypotenuse. One of them has a hypotenuse of 35. Find that side.
answer: $0.6 \times 35 =$ **21**.

q: For the same angle, a triangle's side across is 12. Find its hypotenuse.
answer: $12 \div 0.6 =$ **20**.

q: A photo is 4 by 6 inches. You enlarge it so the short side is 10 inches. How long is the long side?
answer: $10 \div 4 = 2.5$, and $6 \times 2.5 =$ **15 inches**.

q: A triangle is scaled by 3. What happens to its angles?
answer: **Nothing.** Scaling changes lengths. The shape, and so the angles, stay the same.

q: A triangle is scaled by 3. What happens to its area?
answer: The base and the height are both 3 times as long. The area is $3 \times 3 =$ **9 times** as big.
:::
