---
id: pre-anytri
title: Solving any triangle
prereqs: [pre-ambiguous, pre-lawcos]
big: Look at which three facts you have, and they tell you which tool to pick up.
recap: With a right angle, use sine, cosine or tangent. With a side and the angle across from it, use the law of sines. With two sides and the angle between, or three sides, use the law of cosines first. Three angles alone fix the shape but not the size.
check:
  q: You know all three sides of a triangle and no angles. Which tool comes first?
  options: ["The law of sines", "Tangent", "The law of cosines", "The area formula"]
  answer: 2
  why: The law of sines needs a side and the angle across from it, and you have no angles. The law of cosines gives an angle from three sides. Tangent needs a right angle.
---

## Three facts are enough

A triangle has six parts: three sides and three angles. If you know three of them, and at least one is a side, you can usually find the rest. Finding them all is called *solving* the triangle.

The hard part is not the arithmetic. It is choosing the first tool.

## Which tool?

Name what you know in order, walking around the triangle. S is a side, A is an angle.

| You know | Name | Start with |
|---|---|---|
| a right angle | | sin, cos, tan |
| two angles and a side | AAS or ASA | third angle, then law of sines |
| two sides, angle *between* | SAS | law of cosines |
| three sides | SSS | law of cosines |
| two sides, angle *not* between | SSA | law of sines, check for two |
| three angles | AAA | not enough: no size |

**The question that sorts most of them:** do I have a side *and* the angle across from it? If yes, the law of sines. If no, the law of cosines.

## Finishing safely

After the first step you have more facts, so you have a choice. Two habits keep you out of trouble.

- **Find the biggest angle first**, or find angles with the law of *cosines*. A cosine tells sharp from wide. A sine does not.
- **Find the last angle by subtracting from 180°.**

If you find an angle with the law of sines, look for the *smaller* ones. Only the biggest angle of a triangle can be wide.

## Three quick checks

1. Do the angles add to 180°?
2. Is the longest side across from the biggest angle?
3. Is each side shorter than the other two together?

:::example
title: A hiker walks 5 km, turns 50° to the left and walks 3 km more. How far is the hiker from the start, and through what angle should they turn to walk straight back?

1. Turning by 50° makes an angle of $180 - 50 = 130$ degrees *inside* the triangle.
   why: If you did not turn at all, the inside angle would be 180°.
   uses: []

2. Two sides, 5 and 3, with the angle between them: law of cosines.
   why: SAS has no complete pair.
   uses: [pre-lawcos]

3. $d^2 = 25 + 9 - 30\cos 130° \approx 53.28$, so $d \approx 7.30$ km.
   why: The cosine of 130° is negative, so the distance is longer than $\sqrt{34}$.
   uses: [pre-lawcos]

4. The angle at the hiker is across from the 5: $\sin H = \dfrac{5\sin 130°}{7.30} \approx 0.525$, so $H \approx 31.7°$.
   why: Now there is a complete pair. The wide angle, 130°, is already used, so $H$ is sharp.
   uses: [pre-ambiguous]

5. The hiker must turn $180 - 31.7 = 148.3$ degrees. **About 7.3 km away, and a turn of about 148°.**
   why: Turning is measured from the way you are facing, not from the way you came.
   uses: []
:::

:::practice
q: A triangle has $a = 6$, $b = 8$ and $c = 11$. Which law comes first, and what is the biggest angle?
answer: Three sides: the law of cosines. $\dfrac{36 + 64 - 121}{96} = -0.21875$, so the angle is **about 102.6°**.
:::

:::problems
q: Two angles and the side between them. Which tool?
answer: Find the third angle, then **the law of sines**.

q: Two sides and the angle between them. Which tool?
answer: **The law of cosines**

q: Two sides and an angle across from one of them. Which tool?
answer: **The law of sines**, and check for a second triangle.

q: Angles 40°, 60° and 80°. Can you find the sides?
answer: **No.** Every scaled copy has the same angles.

q: $A = 62°$, $B = 48°$, $c = 25$. Find $a$.
answer: $C = 70°$. $a = \dfrac{25\sin 62°}{\sin 70°} \approx$ **23.5**.

q: $a = 9$, $b = 14$, $C = 55°$. Find $c$.
answer: $81 + 196 - 252\cos 55° \approx 132.5$: **about 11.5**.

q: For the last triangle, find the smallest angle.
answer: It is across from the 9: $\sin A = \dfrac{9\sin 55°}{11.51} \approx 0.640$, so **about 39.8°**.

q: Sides 20, 21 and 29. What kind of triangle is it?
answer: $400 + 441 = 841 = 29^2$. **A right triangle.**

q: Two planes leave an airport at the same time with 100° between their courses. One flies 500 km/h, the other 600 km/h. How far apart are they after 2 hours?
answer: $1000^2 + 1200^2 - 2400000\cos 100° \approx 2856756$: **about 1,690 km**.

q: From a point on level ground, the top of a hill is at 25°. From 300 meters closer it is at 40°. What is the straight-line distance from the near point to the top?
answer: The angle at the top is $40 - 25 = 15$ degrees. $\dfrac{300\sin 25°}{\sin 15°} \approx$ **489.9 meters**.

q: How high is that hill?
answer: $489.9\sin 40° \approx$ **315 meters**.

q: A triangle has sides 7 and 10 and area 28. Find the two possible angles between them.
answer: $\sin C = \dfrac{28}{35} = 0.8$: **about 53.1° or 126.9°**.
:::
