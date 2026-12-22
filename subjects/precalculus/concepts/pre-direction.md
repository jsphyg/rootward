---
id: pre-direction
title: From parts back to length and direction
prereqs: [pre-component, pre-arctan]
big: Pythagoras gives the length of an arrow, and arctangent gives its angle, once you check which way it points.
recap: For $\langle a, b \rangle$, the length is $\sqrt{a^2 + b^2}$ and the direction has $\tan\theta = \dfrac{b}{a}$. A calculator's $\tan^{-1}$ only gives angles on the right-hand side. If $a$ is negative, add 180°.
check:
  q: What is the direction of $\langle -1, 1 \rangle$?
  options: ["−45°", "135°", "45°", "225°"]
  answer: 1
  why: The arrow points left and up. The slope is −1, and the calculator says −45°, which points right and down. Add 180° to turn it around: 135°.
---

## Undoing the split

You added two pushes and got $\langle -3, 4 \rangle$. That is correct, but it does not tell you much. How strong is the total push, and which way does it go?

- **How strong:** the length, $\sqrt{9 + 16} = 5$.
- **Which way:** the angle whose slope is $\dfrac{4}{-3}$.

$$|\mathbf{v}| = \sqrt{a^2 + b^2} \qquad \tan\theta = \frac{b}{a}$$

## The trap with the angle

$\tan^{-1}\left(\dfrac{4}{-3}\right) \approx -53.1°$. That arrow points down and to the *right*. But $\langle -3, 4 \rangle$ points up and to the *left*.

The calculator was given only the slope, $-\tfrac{4}{3}$. It cannot see that the minus belonged to the 3 and not the 4. Two opposite arrows have the same slope.

**So look at the signs.**

| across | what to do |
|---|---|
| positive | keep the calculator's angle (add 360° if you want it positive) |
| negative | add 180° |
| zero | the arrow is straight up (90°) or straight down (270°) |

Here: $-53.1° + 180° = 126.9°$.

## A way that is hard to get wrong

1. Sketch the arrow.
2. Find the sharp angle with the x-axis, ignoring all signs: $\tan^{-1}\left(\tfrac{4}{3}\right) \approx 53.1°$. This is the reference angle.
3. Use the sketch to turn it into the real angle. Second quadrant: $180° - 53.1° = 126.9°$.

:::example
title: Find the length and direction of $\langle -5, -8 \rangle$.

1. Length: $\sqrt{25 + 64} = \sqrt{89} \approx 9.43$.
   why: The parts are the legs of a right triangle.
   uses: []

2. $\tan^{-1}\left(\dfrac{-8}{-5}\right) = \tan^{-1}(1.6) \approx 58.0°$.
   why: The two minus signs cancel, so the calculator thinks the arrow points up and right.
   uses: [pre-arctan]

3. The across part is negative, so add 180°: $58.0 + 180 = 238.0$ degrees.
   why: The arrow really points down and left, in Quadrant III.
   uses: [pre-arctan]

4. **Length about 9.43, direction about 238.0°.**
   why: Check by splitting again: $9.43\cos 238° \approx -5.0$ and $9.43\sin 238° \approx -8.0$.
   uses: [pre-component]
:::

:::practice
q: Find the length and direction of $\langle 6, -6 \rangle$.
answer: Length $\sqrt{72} =$ **$6\sqrt{2}$**. The slope is $-1$ and it points right and down: $-45°$, or **315°**.
:::

:::problems
q: Find the direction of $\langle 1, \sqrt{3} \rangle$.
answer: $\tan^{-1}(\sqrt{3}) =$ **60°**.

q: Find the direction of $\langle 0, 7 \rangle$.
answer: Straight up: **90°**.

q: Find the direction of $\langle -4, 0 \rangle$.
answer: Straight left: **180°**.

q: Find the length and direction of $\langle 3, 4 \rangle$.
answer: **5**, at $\tan^{-1}\left(\tfrac{4}{3}\right) \approx$ **53.1°**.

q: Find the length and direction of $\langle -3, -4 \rangle$.
answer: **5**, at $53.1 + 180 \approx$ **233.1°**.

q: Find the direction of $\langle -\sqrt{3}, 1 \rangle$.
answer: Reference angle 30°, Quadrant II: **150°**.

q: Find the length and direction of $\langle 12, -5 \rangle$.
answer: **13**, at about $-22.6°$, which is **about 337.4°**.

q: Find the length and direction of $\langle -7, 2 \rangle$.
answer: $\sqrt{53} \approx$ **7.28**. Reference about 15.9°, Quadrant II: **about 164.1°**.

q: A robot moves $\langle 30, 40 \rangle$ cm. How far, and at what angle?
answer: **50 cm** at **about 53.1°**.

q: A vector has parts $\langle 5, 0 \rangle$. What is its direction?
answer: **0°**

q: Two vectors, $\langle 2, 5 \rangle$ and $\langle -2, -5 \rangle$, give the same $\tan^{-1}$. How do their directions compare?
answer: They point opposite ways: **180° apart**.

q: What bearing (clockwise from north) has the direction $\langle 1, 1 \rangle$?
answer: Its angle is 45°, halfway between north and east: **45°**.
:::
