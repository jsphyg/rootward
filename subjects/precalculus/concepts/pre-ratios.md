---
id: pre-ratios
title: Sine, cosine and tangent
prereqs: [pre-similar, pre-pythag]
big: Sine, cosine and tangent are three names for ratios of sides in a right triangle.
recap: For an angle $\theta$ in a right triangle, $\sin\theta$ is opposite over hypotenuse, $\cos\theta$ is adjacent over hypotenuse, and $\tan\theta$ is opposite over adjacent. The word SOH CAH TOA holds all three. Each ratio depends only on the angle.
check:
  q: A right triangle has sides 8, 15 and 17. The angle $\theta$ is across from the side of length 8. What is $\cos\theta$?
  options: ["$\tfrac{8}{17}$", "$\tfrac{8}{15}$", "$\tfrac{17}{15}$", "$\tfrac{15}{17}$"]
  answer: 3
  why: The hypotenuse is 17. The side next to the angle is 15. Cosine is adjacent over hypotenuse. $\tfrac{8}{17}$ is the sine and $\tfrac{8}{15}$ is the tangent. $\tfrac{17}{15}$ is upside down.
same: [geometry:geo-trig]
---

## Three sides, three names

Pick one of the two sharp angles in a right triangle. Call it $\theta$. The sides now get names that depend on where you are standing.

- **Hypotenuse:** the longest side, across from the right angle. It never changes its name.
- **{{opposite|Opposite}}:** the side across from $\theta$. It does not touch $\theta$.
- **{{adjacent|Adjacent}}:** the short side that touches $\theta$. Adjacent means "next to".

If you move to the other sharp angle, opposite and adjacent swap.

## Three ratios

In the lesson before this one, you saw that a ratio of two sides depends only on the angle. There are three ratios people use most, so each has a name.

$$\sin\theta = \frac{\text{opposite}}{\text{hypotenuse}} \qquad \cos\theta = \frac{\text{adjacent}}{\text{hypotenuse}} \qquad \tan\theta = \frac{\text{opposite}}{\text{adjacent}}$$

They are called {{sine|sine}}, {{cosine|cosine}} and {{tangent|tangent}}. On a calculator they are the *sin*, *cos* and *tan* keys.

A nonsense word helps people remember: **SOH CAH TOA**. Sine is Opposite over Hypotenuse. Cosine is Adjacent over Hypotenuse. Tangent is Opposite over Adjacent.

:::widget righttri
mode: ratios
caption: Tilt the triangle and all three ratios change. Resize it and none of them do.
:::

## What the numbers feel like

| angle | sin | cos | tan |
|---|---|---|---|
| 10° | 0.17 | 0.98 | 0.18 |
| 45° | 0.71 | 0.71 | 1 |
| 80° | 0.98 | 0.17 | 5.67 |

*Notice: sine grows as the triangle stands up. Cosine shrinks. Tangent starts small and gets huge.*

- Sine and cosine of a sharp angle are always **between 0 and 1**. The top of the fraction is a short side, and the bottom is the longest side.
- Tangent can be **any** positive number. It compares the two short sides, and either can be longer.
- Tangent is steepness. $\tan 45° = 1$ because you go up as much as across.

## They are linked

Divide sine by cosine. The hypotenuse cancels:

$$\frac{\sin\theta}{\cos\theta} = \frac{\text{opp}/\text{hyp}}{\text{adj}/\text{hyp}} = \frac{\text{opp}}{\text{adj}} = \tan\theta$$

And the sine of one sharp angle is the cosine of the other. Look at the table: $\sin 10°$ and $\cos 80°$ are both 0.17. The side opposite one angle is adjacent to the other.^[n-cosine]

## One warning

$\sin 30°$ is one number. The word *sin* alone means nothing, just as a square root sign with nothing under it means nothing. So you can never cancel or divide by "sin".

:::example
title: A right triangle has legs 5 and 12. The angle $\theta$ is across from the 5. Find all three ratios.

1. The hypotenuse is $\sqrt{25 + 144} = 13$.
   why: Two of the three ratios need it.
   uses: [pre-pythag]

2. Name the sides: opposite is 5, adjacent is 12, hypotenuse is 13.
   why: Naming before dividing prevents most mistakes.
   uses: []

3. $\sin\theta = \dfrac{5}{13}$ and $\cos\theta = \dfrac{12}{13}$.
   why: SOH and CAH.
   uses: []

4. $\tan\theta = \dfrac{5}{12}$.
   why: TOA. As a check, $\frac{5}{13} \div \frac{12}{13} = \frac{5}{12}$.
   uses: [pre-similar]
:::

:::practice
q: In the same triangle, find the sine, cosine and tangent of the *other* sharp angle.
answer: Now opposite is 12 and adjacent is 5. **$\sin = \tfrac{12}{13}$, $\cos = \tfrac{5}{13}$, $\tan = \tfrac{12}{5}$**.
:::

:::problems
q: Sides 3, 4, 5. The angle $\theta$ is across from the 3. Find $\sin\theta$.
answer: **$\tfrac{3}{5}$**

q: Same triangle. Find $\cos\theta$ and $\tan\theta$.
answer: **$\cos\theta = \tfrac{4}{5}$, $\tan\theta = \tfrac{3}{4}$**

q: Sides 7, 24, 25. The angle $\theta$ is across from the 24. Find $\tan\theta$.
answer: Opposite 24, adjacent 7: **$\tfrac{24}{7}$**.

q: Legs 1 and 1. Find the tangent of either sharp angle.
answer: **1**. The angle is 45°.

q: Legs 2 and 3. The angle is across from the 2. Find its sine.
answer: The hypotenuse is $\sqrt{13}$. $\sin\theta = \dfrac{2}{\sqrt{13}} =$ **$\dfrac{2\sqrt{13}}{13}$**, about 0.55.

q: The hypotenuse is 10 and the side adjacent to $\theta$ is 6. Find $\sin\theta$.
answer: The opposite side is $\sqrt{100 - 36} = 8$. $\sin\theta = \tfrac{8}{10} =$ **0.8**.

q: $\sin 20° \approx 0.342$. What is $\cos 70°$?
answer: 20° and 70° are the two sharp angles of one right triangle. **About 0.342.**

q: $\sin\theta = 0.6$ and $\cos\theta = 0.8$. Find $\tan\theta$.
answer: $0.6 \div 0.8 =$ **0.75**.

q: $\sin\theta = \tfrac{5}{13}$ for a sharp angle. Find $\cos\theta$.
answer: Draw a triangle with opposite 5 and hypotenuse 13. The adjacent side is 12, so **$\cos\theta = \tfrac{12}{13}$**.

q: $\tan\theta = 2$ for a sharp angle. Find $\sin\theta$.
answer: Opposite 2, adjacent 1, hypotenuse $\sqrt{5}$. $\sin\theta = \dfrac{2}{\sqrt{5}} =$ **$\dfrac{2\sqrt{5}}{5}$**.

q: Can $\sin\theta$ be 1.2 in a right triangle?
answer: **No.** It would make a short side longer than the hypotenuse.

q: A road rises 9 meters for every 100 meters along the flat. What is the tangent of its angle?
answer: Opposite 9, adjacent 100: **0.09**. Road signs call this a 9% grade.
:::
