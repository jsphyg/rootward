---
id: pre-ambiguous
title: When two triangles fit
prereqs: [pre-lawsines, pre-findangle]
big: Two sides and an angle that is not between them can fit two different triangles, or one, or none.
recap: If you know sides $a$ and $b$ and the angle $A$ across from $a$, use the law of sines to get $\sin B$. If it is more than 1, there is no triangle. Otherwise $B$ may be the calculator's angle or 180° minus it. Keep each one that leaves room for a positive third angle.
check:
  q: The law of sines gives $\sin B = 0.8$ in a triangle where $A = 40°$. How many triangles are possible?
  options: ["2", "1", "0", "Too many to count"]
  answer: 0
  why: B could be about 53.1° or 126.9°. With A = 40°, both leave a positive third angle: 86.9° and 13.1°. So both triangles exist.
see: [geometry:geo-hl]
---

## A swinging side

You have a 9 cm stick fixed at 40° to a line. From its far end hangs a second stick that can swing. Its other end must touch the line. Does that make a triangle?

It depends on how long the second stick is.

:::widget anytri
mode: ssa
caption: Start short and make the side longer. First it misses the line, then it touches in two places, then in only one.
:::

- **Too short:** it never reaches the line. No triangle.
- **Just long enough to touch:** one right triangle.
- **A bit longer:** it touches in **two** places. Two triangles fit the same facts.
- **Longer than the fixed stick:** one of the two places is now behind the corner. One triangle.

So "two sides and an angle not between them" is called the {{ambiguous|ambiguous case}}. The facts may not decide the triangle.

## What the algebra does

Say $A = 40°$, $b = 9$ and $a = 7$. The law of sines gives

$$\sin B = \frac{b\sin A}{a} = \frac{9\sin 40°}{7} \approx 0.826$$

Your calculator says $B \approx 55.7°$. But another angle has the same sine: $180° - 55.7° = 124.3°$.

**The button gives only the sharp angle. You must check the wide one yourself.**

| | first triangle | second triangle |
|---|---|---|
| $A$ | 40° | 40° |
| $B$ | 55.7° | 124.3° |
| $C$ | 84.3° | 15.7° |

Both add to 180° with nothing negative. So both are real.

## The routine

1. Find $\sin B$. **More than 1?** Stop. No triangle.
2. Let $B_1$ be the calculator's angle and $B_2 = 180° - B_1$.
3. For each, find $C = 180° - A - B$. **Zero or negative?** Throw that one out.
4. Finish each triangle that is left.

**A shortcut:** if the side across from the known angle is the *longer* of the two, there is exactly one triangle.

:::example
title: $A = 35°$, $a = 10$ and $b = 7$. Find all possible triangles.

1. $\sin B = \dfrac{7\sin 35°}{10} \approx 0.4015$.
   why: Use the complete pair $a$ and $A$.
   uses: [pre-lawsines]

2. $B_1 \approx 23.7°$ and $B_2 \approx 156.3°$.
   why: Two angles share this sine.
   uses: [pre-findangle]

3. With $B_1$: $C = 180 - 35 - 23.7 = 121.3$ degrees. Good.
   why: It is positive.
   uses: []

4. With $B_2$: $180 - 35 - 156.3 = -11.3$. Impossible.
   why: The two angles alone are already more than 180°.
   uses: []

5. There is one triangle, with $c = \dfrac{10\sin 121.3°}{\sin 35°} \approx 14.9$. **$B \approx 23.7°$, $C \approx 121.3°$, $c \approx 14.9$.**
   why: This fits the shortcut: $a = 10$ is longer than $b = 7$.
   uses: [pre-lawsines]
:::

:::practice
q: $A = 30°$, $a = 4$ and $b = 10$. How many triangles?
answer: $\sin B = \dfrac{10 \times 0.5}{4} = 1.25$, more than 1: **none**.
:::

:::problems
q: $\sin B = 0.5$. Which two angles could $B$ be?
answer: **30° or 150°**

q: $A = 50°$ and $\sin B = 0.9$. How many triangles?
answer: $B \approx 64.2°$ or $115.8°$. With 50°, both leave room: **2**.

q: $A = 70°$ and $\sin B = 0.9$. How many triangles?
answer: $70 + 115.8 = 185.8$ is too much. **1**

q: $A = 30°$, $a = 5$, $b = 10$. How many triangles?
answer: $\sin B = 1$, so $B = 90°$ exactly. **1**, a right triangle.

q: $A = 45°$, $a = 12$, $b = 8$. How many triangles?
answer: The side across from the known angle is the longer one: **1**.

q: $A = 120°$, $a = 5$, $b = 7$. How many triangles?
answer: The biggest angle must face the longest side, and 5 is shorter than 7: **0**.

q: $A = 42°$, $a = 9$, $b = 12$. Find both possible values of $B$.
answer: $\sin B = \dfrac{12\sin 42°}{9} \approx 0.892$: **about 63.1° and 116.9°**. Both leave room.

q: For the last problem, find the two possible values of $C$.
answer: $180 - 42 - 63.1$ and $180 - 42 - 116.9$: **about 74.9° and 21.1°**.

q: And the two possible lengths of $c$?
answer: $\dfrac{9\sin 74.9°}{\sin 42°} \approx 13.0$ and $\dfrac{9\sin 21.15°}{\sin 42°} \approx 4.9$. **About 13.0 and 4.9.**

q: $A = 25°$ and $b = 20$. How short can $a$ be and still make a triangle?
answer: It must reach the line: $20\sin 25° \approx$ **8.45**.

q: You know two *angles* and one side. Can there be two triangles?
answer: **No.** The third angle is fixed, so the shape is fixed, and the side sets the size.

q: Why does a wide angle $B$ need checking by hand?
answer: **Because $\sin^{-1}$ only gives angles up to 90°.** It never offers the wide one with the same sine.
:::
