---
id: geo-trig
title: A first look at sine, cosine and tangent
prereqs: [geo-similar, geo-pythag]
big: In right triangles with the same angle, the ratios of the sides are always the same, and those ratios have names.
recap: For an acute angle in a right triangle: sine = opposite ÷ hypotenuse, cosine = adjacent ÷ hypotenuse, tangent = opposite ÷ adjacent.
check:
  q: A right triangle has legs 3 and 4 and hypotenuse 5. What is the sine of the angle across from the side 3?
  options: ["$\tfrac{4}{5}$", "$\tfrac{3}{4}$", "$\tfrac{3}{5}$", "$\tfrac{5}{3}$"]
  answer: 2
  why: Sine is the opposite side over the hypotenuse. 4/5 is the cosine and 3/4 the tangent.
---

## The ratios do not depend on size

All right triangles with a 30° angle are [[geo-similar|similar]]. So "side across ÷ hypotenuse" is the same for every one of them: one half.

Name the sides from the angle you care about: **opposite** across from it, **adjacent** beside it, and the hypotenuse.

:::widget geo
title: Change the angle, then the size
view: -1 11 -1 7.5
s: t | Angle | 15 | 70 | 5 | 30 | °
s: c | Hypotenuse | 3 | 8 | 0.5 | 6
pt: A = 0, 0 ; sw
pt: B = c * cos(t), 0 ; s
pt: C = c * cos(t), c * sin(t) ; n
poly: A B C
seg: A B
seg: B C ; sec
seg: C A
right: A B C
ang: B A C ; {t:0}°
read: sin = {dist(B,C):2} ÷ {c} = <b>{sin(t):3}</b>, cos = <b>{cos(t):3}</b>, tan = <b>{tan(t):3}</b>
caption: The size slider changes the sides but none of the three ratios.
:::

A memory aid: **SOH CAH TOA**.

This is the doorway to Precalculus, which goes much further with these: [[precalculus:pre-ratios|sine, cosine and tangent]].

:::example
title: A ramp makes 20° with the ground and is 10 m long. How high does it rise? (sin 20° ≈ 0.342)

1. The height is opposite the angle and the ramp is the hypotenuse.
   why: Name the sides first.
   uses: []

2. $\sin 20° = \dfrac{h}{10}$, so $h = 10 \times 0.342$.
   why: Sine links opposite and hypotenuse.
   uses: []

3. **About 3.42 m.**
   why: Multiply.
   uses: []
:::

:::practice
q: Legs 5 and 12, hypotenuse 13. Find the tangent of the angle across from 5.
answer: **$\tfrac{5}{12}$**.
:::

:::problems
q: Opposite 8, hypotenuse 17. Sine?
answer: **$\tfrac{8}{17}$**.

q: Adjacent 15, hypotenuse 17. Cosine?
answer: **$\tfrac{15}{17}$**.

q: Opposite 7, adjacent 7. Tangent?
answer: **1**.

q: Which ratio uses adjacent and hypotenuse?
answer: **Cosine.**

q: A 30° angle, hypotenuse 12. Opposite side?
answer: Sine is one half: **6**.

q: tan 50° ≈ 1.192. Adjacent is 10. Opposite?
answer: **About 11.92**.
:::
