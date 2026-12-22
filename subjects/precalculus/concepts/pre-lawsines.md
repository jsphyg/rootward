---
id: pre-lawsines
title: The law of sines
prereqs: [pre-triarea]
big: In any triangle, each side divided by the sine of the angle across from it gives the same number.
recap: $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$, where each side is across from the angle with the same letter. Use it when you know one side and the angle across from it, plus one more side or angle.
check:
  q: In a triangle, side $a = 10$ is across from a 30° angle. How long is the side across from a 90° angle?
  options: ["30", "5", "17.3", "20"]
  answer: 3
  why: $\frac{10}{\sin 30°} = 20$, so the side is 20 × sin 90° = 20. Tripling the side because the angle tripled gives 30, but sides follow the sines, not the angles.
---

## Big angle, big side

In any triangle, the longest side is across from the biggest angle. Is there an exact rule?

It is not that double the angle means double the side. Look at a 30°–60°–90° triangle: its sides are 1, 1.73 and 2. The angles go 1, 2, 3, but the sides do not.

The sides follow the **sines**.

$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$$

Check: $\dfrac{1}{0.5} = 2$, $\dfrac{1.73}{0.866} \approx 2$, $\dfrac{2}{1} = 2$. The same number each time.

**The letters pair up.** Side $a$ is across from angle $A$. Side $b$ is across from angle $B$.

## Why it is true

Write the triangle's area in two ways:

$$\tfrac{1}{2}bc\sin A = \tfrac{1}{2}ac\sin B$$

Cancel $\tfrac{1}{2}c$ from both sides: $b\sin A = a\sin B$. Now divide by $\sin A\sin B$:

$$\frac{b}{\sin B} = \frac{a}{\sin A}$$

The third pair follows in the same way.

## When to use it

You need one complete pair: **a side and the angle across from it.** Then one more fact finds everything.

- **Two angles and any side.** Always safe. If you know two angles, you know the third.
- **Two sides and an angle across from one of them.** Be careful. There may be two different triangles. That is the next lesson.

You use only two of the three fractions at a time. Pick the complete pair and the pair that holds what you want.

## Measuring across a river

You are on one bank and want the distance to a tree on the other. Walk 100 meters along your bank. Measure the angle to the tree from each end. Now you have two angles and the side between them. That is enough, and nobody gets wet.

Geometry has more on this: [[geometry:geo-triangle|kinds of triangles]].

:::example
title: From two points 100 meters apart on a river bank, a tree on the far side is seen at angles of 65° and 72° to the bank. How far is the tree from the first point, where the angle is 65°?

1. The third angle, at the tree, is $180 - 65 - 72 = 43$ degrees.
   why: The 100-meter side is across from the tree, so we need that angle.
   uses: []

2. The distance from the first point is across from the 72° angle.
   why: That line does not touch the second point's corner. So it is opposite it.
   uses: []

3. $\dfrac{d}{\sin 72°} = \dfrac{100}{\sin 43°}$.
   why: One complete pair, and the pair with the unknown.
   uses: [pre-triarea]

4. $d = \dfrac{100\sin 72°}{\sin 43°} \approx \dfrac{95.11}{0.6820} \approx 139.5$. **About 139 meters.**
   why: It is longer than 100, which fits: 72° is bigger than 43°.
   uses: []
:::

:::practice
q: $A = 50°$, $B = 60°$ and $a = 8$. Find $b$.
answer: $b = \dfrac{8\sin 60°}{\sin 50°} \approx$ **9.0**.
:::

:::problems
q: $A = 30°$, $a = 5$, $B = 90°$. Find $b$.
answer: $\dfrac{5}{0.5} \times 1 =$ **10**.

q: $A = 45°$, $a = 6$, $B = 60°$. Find $b$ exactly.
answer: $\dfrac{6 \times \sqrt{3}/2}{\sqrt{2}/2} = \dfrac{6\sqrt{3}}{\sqrt{2}} =$ **$3\sqrt{6}$**, about 7.3.

q: $A = 40°$, $B = 75°$, $a = 12$. Find $b$.
answer: $\dfrac{12\sin 75°}{\sin 40°} \approx$ **18.0**.

q: For the last triangle, find $C$ and $c$.
answer: $C = 65°$, and $c = \dfrac{12\sin 65°}{\sin 40°} \approx$ 16.9. **$C = 65°$ and $c \approx 16.9$**.

q: $B = 110°$, $C = 25°$, $b = 20$. Find $c$.
answer: $\dfrac{20\sin 25°}{\sin 110°} \approx$ **9.0**.

q: $A = 80°$, $B = 30°$, $c = 15$. Find $a$.
answer: First $C = 70°$. $a = \dfrac{15\sin 80°}{\sin 70°} \approx$ **15.7**.

q: A triangle has angles 50°, 60° and 70°. Which side is longest?
answer: **The one across from 70°.**

q: Two lifeguards 200 meters apart see a swimmer at angles of 48° and 57° from the shoreline between them. How far is the swimmer from the first, at 48°?
answer: The third angle is 75°. The distance is across from 57°: $\dfrac{200\sin 57°}{\sin 75°} \approx$ **173.7 meters**.

q: Can you use the law of sines if you know only the three sides?
answer: **No.** You have no angle, so there is no complete pair. You need the law of cosines.

q: Can you use it if you know two sides and the angle between them?
answer: **Not at first.** The angle is not across from either known side, so there is no complete pair.

q: In a triangle, $\dfrac{a}{\sin A} = 14$ and $B = 38°$. Find $b$.
answer: $14\sin 38° \approx$ **8.6**.

q: A 20-meter pole leans at 80° to the ground. A cable from its top meets the ground at 35°, on the side the pole leans toward. The pole, the cable and the ground form a triangle with angles 80° and 35°. How long is the cable?
answer: The cable is across from 80° and the pole is across from 35°: $\dfrac{20\sin 80°}{\sin 35°} \approx$ **34.3 meters**.
:::
