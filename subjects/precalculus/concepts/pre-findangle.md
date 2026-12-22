---
id: pre-findangle
title: Finding a missing angle
prereqs: [pre-ratios, algebra:alg-inverse]
big: If you know two sides of a right triangle, an inverse trig button gives you the angle.
recap: Sine turns an angle into a ratio, and $\sin^{-1}$ turns the ratio back into the angle. Pick the one that matches the two sides you know. $\tan^{-1}$ uses opposite and adjacent. The raised $-1$ means "undo". It does not mean "one over".
check:
  q: In a right triangle the opposite side is 5 and the adjacent side is 5. What is the angle?
  options: ["1°", "45°", "30°", "0.017°"]
  answer: 1
  why: $\tan\theta = \frac{5}{5} = 1$, and $\tan^{-1}(1) = 45°$. The 1 is the ratio, not the angle. 0.017 is $\tan 1°$, which runs the wrong way.
---

## The question turned around

Until now you knew the angle and looked for a side. Often it is the other way. A ramp rises 1 meter over 12 meters of ground. What is its angle?

You know that $\tan\theta = \dfrac{1}{12} \approx 0.0833$. You need the angle that *has* that tangent.

| angle | tan |
|---|---|
| 3° | 0.0524 |
| 4° | 0.0699 |
| 5° | 0.0875 |
| 6° | 0.1051 |

*Notice: 0.0833 sits between 4° and 5°, closer to 5°.*

You could search a table like that by hand, and people did for centuries. A calculator does it with one key: $\tan^{-1}(0.0833) \approx 4.76°$.

## The undo buttons

- $\sin^{-1}$: give it opposite ÷ hypotenuse, get the angle.
- $\cos^{-1}$: give it adjacent ÷ hypotenuse, get the angle.
- $\tan^{-1}$: give it opposite ÷ adjacent, get the angle.

They are {{inverse-trig|inverse trig functions}}. They are also called arcsin, arccos and arctan.

On most calculators you press *2nd* or *shift*, then sin, cos or tan.

**The $-1$ is not a power.** $\sin^{-1}(0.5)$ is the angle 30°. It is not $\dfrac{1}{\sin 0.5}$. This is the same $-1$ you saw in $f^{-1}$, the sign for an inverse function.

## What goes in and what comes out

This is worth saying twice. Ordinary trig: **angle in, ratio out**. Inverse trig: **ratio in, angle out**.

So $\sin^{-1}(40°)$ makes no sense. And $\sin^{-1}(1.3)$ gives an error, because no right triangle has a leg longer than its hypotenuse.

## Which one should I use?

Look at the two sides you know, and pick the ratio that uses them. If you know all three, any of the three works. Use the two sides you were *given*. A side you worked out may already be rounded.

:::example
title: A right triangle has legs 7 and 10. Find both sharp angles and the hypotenuse.

1. For the angle $A$ across from the 7: $\tan A = \dfrac{7}{10} = 0.7$.
   why: You know the opposite and the adjacent.
   uses: [pre-ratios]

2. $A = \tan^{-1}(0.7) \approx 35.0°$.
   why: The inverse turns the ratio into the angle.
   uses: [algebra:alg-inverse]

3. The other angle is $B \approx 90 - 35.0 = 55.0$ degrees.
   why: The two sharp angles add to 90°.
   uses: []

4. The hypotenuse is $\sqrt{49 + 100} = \sqrt{149} \approx 12.2$.
   why: The Pythagorean theorem uses only the sides you were given.
   uses: []

5. The angles are **about 35.0° and 55.0°, and the hypotenuse is about 12.2**.
   why: Check: the longer leg, 10, is across from the bigger angle.
   uses: []
:::

:::practice
q: A 5-meter ladder has its foot 1.4 meters from the wall. What angle does it make with the ground?
answer: Adjacent 1.4, hypotenuse 5. $\cos^{-1}(0.28) \approx$ **73.7°**.
:::

:::problems
q: Find $\theta$ if $\sin\theta = 0.5$ and $\theta$ is a sharp angle.
answer: $\sin^{-1}(0.5) =$ **30°**.

q: Find $\theta$ if $\cos\theta = 0.2$ and $\theta$ is a sharp angle.
answer: $\cos^{-1}(0.2) \approx$ **78.5°**.

q: Find $\theta$ if $\tan\theta = 3$ and $\theta$ is a sharp angle.
answer: $\tan^{-1}(3) \approx$ **71.6°**.

q: Opposite 8, hypotenuse 11. Find the angle.
answer: $\sin^{-1}\left(\tfrac{8}{11}\right) \approx$ **46.7°**.

q: Adjacent 9, hypotenuse 10. Find the angle.
answer: $\cos^{-1}(0.9) \approx$ **25.8°**.

q: Opposite 2, adjacent 15. Find the angle.
answer: $\tan^{-1}\left(\tfrac{2}{15}\right) \approx$ **7.6°**.

q: Find the smallest angle of the 3, 4, 5 triangle.
answer: It is across from the shortest side. $\sin^{-1}(0.6) \approx$ **36.9°**.

q: A road has a 12% grade: it rises 12 for every 100 along the flat. Find its angle.
answer: $\tan^{-1}(0.12) \approx$ **6.8°**.

q: Someone says $\cos^{-1}(0.5) = \dfrac{1}{\cos 0.5}$. What is the right value?
answer: The $-1$ means inverse. The angle whose cosine is 0.5 is **60°**.

q: Why does $\cos^{-1}(1.4)$ give an error?
answer: **A cosine is a leg divided by the hypotenuse, so it can never be more than 1.**

q: A boat is pulled by a 20-meter rope tied to a dock 3 meters above the deck. What angle does the rope make with the level?
answer: Opposite 3, hypotenuse 20. $\sin^{-1}(0.15) \approx$ **8.6°**.

q: A line on a graph has slope 1. What angle does it make with the x-axis? What about slope 2?
answer: Slope is up over across, which is a tangent. $\tan^{-1}(1) =$ **45°** and $\tan^{-1}(2) \approx$ **63.4°**. Doubling the slope does not double the angle.
:::
