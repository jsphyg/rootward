---
id: pre-amp
title: Amplitude and midline
prereqs: [pre-coswave, algebra:alg-shift]
big: Two numbers set how tall a wave is and how high its middle sits.
recap: In $y = A\sin x + D$, the wave swings $|A|$ above and below its middle line, which is $y = D$. So its top is $D + |A|$ and its bottom is $D - |A|$. A negative $A$ turns the wave upside down.
check:
  q: A wave goes from a low of 2 to a high of 10. What is its amplitude?
  options: ["4", "8", "6", "10"]
  answer: 0
  why: The amplitude is half of the full swing: (10 − 2) ÷ 2 = 4. The 8 is the whole swing from bottom to top. The 6 is the height of the middle.
---

## Loud and quiet

A sound is a wave of air pressure. Turn up the volume and the wave gets taller. The note does not change, only its strength.

Multiplying a sine by a number does the same. $y = 3\sin x$ reaches 3 where $\sin x$ reached 1.

- The {{amplitude|amplitude}} is how far the wave swings from its middle. It is the size of the number in front, $|A|$.
- The {{midline|midline}} is the level line through the middle of the wave.

:::widget graph
title: Taller, higher
x: -0.5 13
y: -6 6
pi: yes
fn: sin(x) ; tan
fn: a * sin(x) + b ; cv
fn: b ; dim
s: a | Amplitude number A | -3 | 3 | 0.5 | 2
s: b | Middle D | -2 | 2 | 0.5 | 1
read: Top: {b + abs(a)}. Bottom: {b - abs(a)}. Middle: <b>{b}</b>. Amplitude: <b>{abs(a)}</b>.
caption: The dashed curve is plain sin x. The gray line is the midline.
:::

## Adding moves it up or down

$y = \sin x + 5$ is the sine wave lifted by 5. Its middle was at 0. Now it is at 5. The wave runs from 4 to 6.

Put the two together in $y = A\sin x + D$:

| | |
|---|---|
| midline | $y = D$ |
| amplitude | $\lvert A \rvert$ |
| top | $D + \lvert A \rvert$ |
| bottom | $D - \lvert A \rvert$ |

**Why is it done in this order?** The sine gives a number between $-1$ and 1. You stretch it first, then lift it. That matches the order of operations: multiply, then add.

## Going the other way

If you see a wave and want its numbers:

$$\text{middle} = \frac{\text{top} + \text{bottom}}{2} \qquad \text{amplitude} = \frac{\text{top} - \text{bottom}}{2}$$

The middle is the average. The amplitude is **half** the total swing. Forgetting to halve is the usual mistake.

## A minus sign in front

$y = -\sin x$ is the wave flipped over. It goes *down* first. Its amplitude is still 1, because an amplitude is a distance, and distances are not negative.

:::example
title: Describe $y = -4\cos x + 3$ and find its value at $x = 0$ and $x = \pi$.

1. The midline is $y = 3$ and the amplitude is 4.
   why: The added number is the middle. The amplitude is the size of the $-4$.
   uses: [algebra:alg-shift]

2. The top is $3 + 4 = 7$ and the bottom is $3 - 4 = -1$.
   why: Go one amplitude each way from the middle.
   uses: []

3. At $x = 0$: $-4(1) + 3 = -1$, the bottom.
   why: Cosine starts at its top, and the minus sign flips it to the bottom.
   uses: [pre-coswave]

4. At $x = \pi$: $-4(-1) + 3 = 7$, the top.
   why: So this wave **starts at $-1$ and rises to 7** halfway through.
   uses: [pre-coswave]
:::

:::practice
q: A wave has a top of 15 and a bottom of 3. Find its midline and amplitude.
answer: Middle: $\dfrac{15 + 3}{2} =$ **9**. Amplitude: $\dfrac{15 - 3}{2} =$ **6**.
:::

:::problems
q: What is the amplitude of $y = 7\sin x$?
answer: **7**

q: What is the amplitude of $y = -2\cos x$?
answer: The size of $-2$: **2**.

q: What is the midline of $y = \sin x - 4$?
answer: **$y = -4$**

q: Find the top and bottom of $y = 5\sin x + 2$.
answer: **7 and $-3$**

q: Find the top and bottom of $y = 0.5\cos x + 10$.
answer: **10.5 and 9.5**

q: A wave has midline $y = 20$ and amplitude 8. What are its highest and lowest values?
answer: **28 and 12**

q: A wave goes between $-6$ and 6. What is its amplitude?
answer: $\dfrac{6 - (-6)}{2} =$ **6**.

q: Write a sine wave with amplitude 3 and midline $y = 1$.
answer: **$y = 3\sin x + 1$**

q: Write a cosine wave with top 10 and bottom 4.
answer: Middle 7, amplitude 3: **$y = 3\cos x + 7$**.

q: Find $y = 2\sin x + 5$ at $x = \tfrac{3\pi}{2}$.
answer: $2(-1) + 5 =$ **3**.

q: The temperature in a room swings between 66 and 72 degrees. What are the midline and the amplitude?
answer: **69 and 3**

q: Does $y = 2\sin x + 3$ ever touch the x-axis?
answer: Its bottom is $3 - 2 = 1$. **No.**

q: Does changing the amplitude change where a wave with midline 0 crosses the x-axis?
answer: **No.** Where the sine is 0, any multiple of it is still 0.
:::
