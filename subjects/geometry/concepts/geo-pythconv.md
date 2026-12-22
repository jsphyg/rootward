---
id: geo-pythconv
title: Is it a right angle?
prereqs: [geo-pythag, geo-converse]
big: If the three sides fit a² + b² = c², the triangle has a right angle, and if not, the numbers show whether it is acute or obtuse.
recap: With c the longest side: $c^2 = a^2 + b^2$ means right, $c^2 < a^2 + b^2$ means acute, $c^2 > a^2 + b^2$ means obtuse.
check:
  q: A triangle has sides 4, 5 and 8. What kind is it?
  options: ["Right", "Obtuse", "Acute", "It is not a triangle"]
  answer: 1
  why: 4 + 5 = 9 is more than 8, so it closes. 64 is more than 16 + 25 = 41, so the big angle is over 90°.
---

## The builder's trick

Measure 3 along one wall and 4 along the other. If the gap between the marks is 5, the corner is square. This uses the [[geo-converse|converse]] of the Pythagorean theorem, which also happens to be true.

## Three outcomes

Let $c$ be the **longest** side.

:::widget geo
title: Stretch the third side
view: -6 7 -1 6
s: t | Angle between the 3 and the 4 | 30 | 150 | 5 | 90 | °
pt: C = 0, 0 ; s
pt: A = 4, 0 ; se
pt: B = 3 * cos(t), 3 * sin(t) ; n
poly: A B C
seg: C A
seg: C B
seg: A B ; sec
ang: A C B ; {t:0}°
read: c² = {dist(A,B)^2:1} against 3² + 4² = 25. Third side <b>{dist(A,B):2}</b>.
caption: Open past 90° and c² passes 25.
:::

| Compare | Triangle |
|---|---|
| $c^2 = a^2 + b^2$ | right |
| $c^2 < a^2 + b^2$ | acute |
| $c^2 > a^2 + b^2$ | obtuse |

Check first that it is a triangle at all, using the [[geo-inequality|triangle inequality]].

:::example
title: Classify the triangle with sides 7, 8 and 10.

1. Longest side 10, so $c^2 = 100$.
   why: Test against the biggest.
   uses: []

2. $7^2 + 8^2 = 113$.
   why: The other two squared.
   uses: []

3. $100 < 113$, so it is **acute**.
   why: The biggest angle is under 90°.
   uses: []
:::

:::practice
q: Sides 8, 15, 17.
answer: $64 + 225 = 289$, which is $17^2$: **right**.
:::

:::problems
q: Sides 6, 8, 10.
answer: **Right.**

q: Sides 5, 5, 5.
answer: $25 < 50$: **acute**.

q: Sides 2, 3, 4.
answer: $16 > 13$: **obtuse**.

q: Sides 9, 12, 15.
answer: **Right.**

q: Sides 10, 11, 12.
answer: $144 < 221$: **acute**.

q: Sides 3, 3, 5.
answer: $25 > 18$: **obtuse**.

q: Legs 7 and 24 of a right angle. The third side?
answer: **25**.
:::
