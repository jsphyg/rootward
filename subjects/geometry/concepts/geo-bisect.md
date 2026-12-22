---
id: geo-bisect
title: Cutting in half: midpoints and bisectors
prereqs: [geo-segments, geo-angles, algebra:alg-twostep]
big: To bisect something is to cut it into two equal halves.
recap: A midpoint cuts a segment into two equal pieces. An angle bisector is a ray that cuts an angle into two equal angles.
check:
  q: M is the midpoint of AB and AM = 9. How long is AB?
  options: ["9", "18", "4.5", "81"]
  answer: 1
  why: The midpoint makes two equal pieces, so AB is twice AM.
---

## The middle of a segment

The {{midpoint|midpoint}} of a segment is the point that splits it into two congruent pieces. On a number line, average the two ends:

$$m = \frac{a + b}{2}$$

## The middle of an angle

An {{bisector|angle bisector}} is a ray from the vertex that makes two equal angles.

:::widget geo
title: The bisector follows the angle
view: -5 5 -1 4.6
s: t | Whole angle | 20 | 160 | 10 | 80 | °
pt: B = 0, 0 ; s
pt: C = 4, 0 ; s
pt: A = 4 * cos(t), 4 * sin(t) ; ne
pt: D = 4 * cos(t / 2), 4 * sin(t / 2) ; ne
ray: B C
ray: B A
ray: B D ; sec
ang: A B D ; {t / 2:0}°
ang: D B C ; {t / 2:0}°
caption: The orange ray always splits the opening into two equal parts.
:::

**A warning about drawings.** Do not assume something is a midpoint because it looks like one. It has to be stated, marked or proved.

:::example
title: M is the midpoint of AB. AM = 4x − 3 and MB = 2x + 7. Find AB.

1. Set the halves equal: $4x - 3 = 2x + 7$.
   why: That is what midpoint means.
   uses: [geo-segments]

2. Solve: $2x = 10$, so $x = 5$.
   why: Collect x on one side.
   uses: [algebra:alg-twostep]

3. Each half is $17$, so **AB = 34**.
   why: $4(5) - 3 = 17$, and there are two halves.
   uses: []
:::

:::practice
q: A ray bisects an angle of 134°. How big is each half?
answer: $134 \div 2 =$ **67°**.
:::

:::problems
q: Find the midpoint of 2 and 14 on a number line.
answer: $\dfrac{2 + 14}{2} =$ **8**.

q: Find the midpoint of −9 and 3.
answer: $\dfrac{-9 + 3}{2} =$ **−3**.

q: M is the midpoint of AB and AB = 25. Find AM.
answer: $25 \div 2 =$ **12.5**.

q: A bisector makes a half of 41°. Find the whole angle.
answer: $2 \times 41 =$ **82°**.

q: The halves of a bisected angle are 5x and 3x + 14. Find one half.
answer: $5x = 3x + 14$, so $x = 7$ and a half is **35°**.

q: The midpoint of a segment is 10 and one end is 4. Find the other end.
answer: The end is 6 below, so the other is 6 above: **16**.

q: A right angle is bisected. What is each half?
answer: **45°**.
:::
