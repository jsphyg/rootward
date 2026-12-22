---
id: pre-waveeq
title: Writing the equation of a wave
prereqs: [pre-phase]
big: Read four things off a picture of a wave, and you can write its equation.
recap: Find the top and the bottom. The middle is their average, and the amplitude is half their difference. Measure the period from one top to the next, and use $B = \dfrac{2\pi}{\text{period}}$. If you use cosine, the shift is the $x$ of any top.
check:
  q: A wave has a top at $x = 3$ and its next bottom at $x = 8$. What is its period?
  options: ["10", "5", "11", "2.5"]
  answer: 0
  why: From a top to the next bottom is only half a cycle. So the period is 2 × 5 = 10.
---

## From picture to formula

You are given a wave and asked for its equation. It looks hard, but it is four small questions, one for each letter of

$$y = A\cos(B(x - C)) + D$$

**Use cosine.** Its cycle starts at the top, and tops are the easiest points to spot. With sine you would have to find a place where the wave crosses its middle going up.

## The four questions

1. **Where is the middle?** $D = \dfrac{\text{top} + \text{bottom}}{2}$.
2. **How far to the top?** $A = \dfrac{\text{top} - \text{bottom}}{2}$.
3. **How long is one cycle?** Measure from a top to the next top. Then $B = \dfrac{2\pi}{\text{period}}$.
4. **Where is a top?** Its $x$ value is $C$.

If all you have is a top and the next *bottom*, that is half a cycle. Double it.

:::widget graph
title: Match the dots
x: 0 13
y: 0 11
fn: a * cos(pi / 5 * (x - b)) + c ; cv
s: a | Amplitude A | 1 | 5 | 0.5 | 2
s: b | A top is at C | 0 | 9 | 0.5 | 1
s: c | Middle D | 3 | 8 | 0.5 | 4
dot: 2, 9
dot: 7, 1
dot: 12, 9
dot: 4.5, 5
read: y = {a} cos(π/5 (x − {b})) + {c}
caption: The period is already set to 10, since the tops are at 2 and 12. Find the other three numbers so the wave passes through every dot.
:::

*The answer: top 9 and bottom 1 give a middle of 5 and an amplitude of 4. A top is at 2.*

## Always check with a point

Put one point you did not use into your equation. The middle crossing is a good one. Halfway between a top and the next bottom, the wave should be at its midline.

## Different answers can both be right

Two people can write different equations for the same wave. One picks the top at $x = 2$, the other the top at $x = 12$. One uses sine. To see whether they agree, graph both or compare a few values.

:::example
title: A wave has a bottom at $(1, 4)$ and the next top at $(5, 10)$. Write an equation for it.

1. $D = \dfrac{10 + 4}{2} = 7$ and $A = \dfrac{10 - 4}{2} = 3$.
   why: The middle is the average. The amplitude is half the swing.
   uses: []

2. From bottom to top is 4, which is half a cycle. The period is 8.
   why: A full cycle goes from bottom to bottom.
   uses: []

3. $B = \dfrac{2\pi}{8} = \dfrac{\pi}{4}$.
   why: One period must make the inside grow by $2\pi$.
   uses: [pre-phase]

4. A top is at $x = 5$, so $C = 5$: **$y = 3\cos\left(\tfrac{\pi}{4}(x - 5)\right) + 7$**.
   why: Cosine starts at its top.
   uses: [pre-phase]

5. Check at $x = 1$: $3\cos(-\pi) + 7 = -3 + 7 = 4$. It matches.
   why: The bottom was not used to find $C$, so it is a fair test.
   uses: []
:::

:::practice
q: A wave has tops at $(0, 6)$ and $(4, 6)$ and a bottom at $(2, -2)$. Write its equation.
answer: Middle 2, amplitude 4, period 4, so $B = \tfrac{\pi}{2}$. A top is at 0: **$y = 4\cos\left(\tfrac{\pi}{2}x\right) + 2$**.
:::

:::problems
q: A wave's top is 8 and its bottom is 2. Find $A$ and $D$.
answer: **$A = 3$, $D = 5$**

q: Tops at $x = 1$ and $x = 7$. Find the period and $B$.
answer: The period is **6** and $B = \tfrac{2\pi}{6} =$ **$\tfrac{\pi}{3}$**.

q: A top at $x = 2$ and the next bottom at $x = 5$. Find the period.
answer: $2 \times 3 =$ **6**.

q: Write a cosine with amplitude 5, middle 0, period 12 and a top at $x = 0$.
answer: **$y = 5\cos\left(\tfrac{\pi}{6}x\right)$**

q: Same wave, but with a top at $x = 4$.
answer: **$y = 5\cos\left(\tfrac{\pi}{6}(x - 4)\right)$**

q: Top at $(3, 12)$, next bottom at $(8, 2)$. Write the equation.
answer: Middle 7, amplitude 5, period 10, $B = \tfrac{\pi}{5}$: **$y = 5\cos\left(\tfrac{\pi}{5}(x - 3)\right) + 7$**.

q: Bottom at $(0, 1)$, next top at $(3, 9)$. Write the equation with a negative cosine.
answer: Middle 5, amplitude 4, period 6. It starts at a bottom, so flip it: **$y = -4\cos\left(\tfrac{\pi}{3}x\right) + 5$**.

q: A wave crosses its middle, $y = 0$, going up at $x = 0$. Its first top is at $(2, 3)$. Write it as a sine.
answer: From the middle to the top is a quarter cycle, so the period is 8 and $B = \tfrac{\pi}{4}$: **$y = 3\sin\left(\tfrac{\pi}{4}x\right)$**.

q: Write the last wave as a cosine.
answer: Its top is at 2: **$y = 3\cos\left(\tfrac{\pi}{4}(x - 2)\right)$**.

q: Use $y = 5\cos\left(\tfrac{\pi}{5}(x - 3)\right) + 7$ to find the height at $x = 5.5$.
answer: $\tfrac{\pi}{5} \times 2.5 = \tfrac{\pi}{2}$, and its cosine is 0. **7**, the middle.

q: A wave has period 20 and a top at $x = 6$. Name the tops on either side.
answer: **$x = -14$ and $x = 26$**

q: Someone writes $\cos(\pi(x - 1))$ and someone else writes $\cos(\pi(x - 3))$. Are they the same wave?
answer: The period is 2, and the shifts differ by 2. **Yes.**
:::
