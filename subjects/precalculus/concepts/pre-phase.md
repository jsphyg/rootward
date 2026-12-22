---
id: pre-phase
title: Sliding a wave sideways
prereqs: [pre-amp, pre-period]
big: A number subtracted from $x$ slides the wave, so it can start wherever you need it to.
recap: In $y = A\sin(B(x - C)) + D$, the wave slides $C$ to the right. $C$ is called the phase shift. If the inside is written $Bx - k$, take out the $B$ first. The shift is $\dfrac{k}{B}$, not $k$.
check:
  q: How far right is $y = \sin(2x - \pi)$ shifted from $y = \sin(2x)$?
  options: ["$\pi$", "$2\pi$", "$\tfrac{\pi}{2}$", "$\tfrac{\pi}{4}$"]
  answer: 2
  why: Take out the 2: $2x - \pi = 2(x - \tfrac{\pi}{2})$. So the shift is $\tfrac{\pi}{2}$. Reading $\pi$ straight off forgets that the shift gets squeezed too.
---

## The tide does not wait for midnight

The sea rises and falls in a wave. But high tide does not come exactly at midnight, when your clock starts. If it comes at 3 a.m., you need a wave that has its top at $t = 3$ and not at $t = 0$.

You slide it. Replace $t$ with $t - 3$. Whatever the wave did at 0, it now does at 3.

The amount of the slide is the {{phase|phase shift}}.

:::widget graph
title: Slide it
x: -3.2 9.5
y: -1.4 1.4
pi: yes
h: 200
fn: cos(x) ; tan
fn: cos(x - a) ; cv
s: a | Shift C | -3 | 6 | 0.5 | 2
dot: a, 1 ; top
read: y = cos(x − ({a})). The top that was at 0 is now at <b>{a}</b>.
caption: Subtracting moves the wave right. Subtracting a negative number, which is adding, moves it left.
:::

**Why does minus mean right?** At $x = 3$, the inside of $\cos(x - 3)$ is 0. So the wave does its starting move at 3. You have to go farther before it begins.

## The full recipe

$$y = A\sin(B(x - C)) + D$$

| letter | what it does |
|---|---|
| $A$ | how tall, from middle to top |
| $B$ | how fast: the period is $\tfrac{2\pi}{B}$ |
| $C$ | how far right it slides |
| $D$ | how high the middle is |

The same four letters work for cosine.

## The trap

Look at $y = \sin(2x - 6)$. It is tempting to say the shift is 6. Test it. The wave starts where the inside is 0:

$$2x - 6 = 0 \quad\text{so}\quad x = 3$$

The shift is 3. You can also see it by taking out the 2: $\sin(2(x - 3))$.

**So always take out $B$ before you read the shift.** Or ask, "Where is the inside zero?" That question never fails.

## More than one right answer

A wave looks the same after one full period. So a shift of 1 and a shift of $1 + \text{period}$ give the same graph. You can also swap sine for cosine with a different shift. Choose whatever is simplest.

:::example
title: Describe $y = 3\sin\left(2x + \tfrac{\pi}{3}\right) - 1$: amplitude, midline, period, shift and the first top to the right of the start.

1. The amplitude is 3 and the midline is $y = -1$.
   why: These are the outside numbers.
   uses: [pre-amp]

2. The period is $\dfrac{2\pi}{2} = \pi$.
   why: $B$ is 2.
   uses: [pre-period]

3. The inside is zero when $2x = -\dfrac{\pi}{3}$, so $x = -\dfrac{\pi}{6}$. The shift is $\dfrac{\pi}{6}$ to the **left**.
   why: That is where this wave begins its cycle.
   uses: []

4. A sine wave reaches its top a quarter of a period after its start: $-\dfrac{\pi}{6} + \dfrac{\pi}{4} = \dfrac{\pi}{12}$.
   why: Middle, top, middle, bottom: the top is the first quarter mark.
   uses: [pre-period]

5. The first top is at **$\left(\tfrac{\pi}{12}, 2\right)$**.
   why: The height is $-1 + 3 = 2$.
   uses: [pre-amp]
:::

:::practice
q: Find the shift of $y = \cos(3x - 12)$.
answer: $3x - 12 = 0$ at $x = 4$. **4 to the right.**
:::

:::problems
q: Which way and how far does $y = \sin(x - 2)$ slide?
answer: **2 to the right**

q: Which way and how far does $y = \cos(x + 1)$ slide?
answer: $x + 1 = x - (-1)$: **1 to the left**.

q: Find the shift of $y = \sin(4x - 8)$.
answer: $4(x - 2)$: **2 to the right**.

q: Find the shift of $y = \sin\left(\tfrac{1}{2}x - 3\right)$.
answer: $\tfrac{1}{2}x = 3$ at $x = 6$: **6 to the right**.

q: Find the shift of $y = \cos(2x + \pi)$.
answer: $2x = -\pi$ at $x = -\tfrac{\pi}{2}$: **$\tfrac{\pi}{2}$ to the left**.

q: Write a cosine wave with period $2\pi$ whose top is at $x = 5$.
answer: **$y = \cos(x - 5)$**

q: Write a cosine wave with amplitude 2 and period 6 whose top is at $x = 1$.
answer: $B = \tfrac{2\pi}{6} = \tfrac{\pi}{3}$: **$y = 2\cos\left(\tfrac{\pi}{3}(x - 1)\right)$**.

q: Where is the first top of $y = \cos(3(x - 2))$ to the right of 0?
answer: Tops are at 2 and every $\tfrac{2\pi}{3} \approx 2.09$ from there. Going back once gives $-0.09$, so the first is at **$x = 2$**.

q: Give the amplitude, period, shift and midline of $y = 5\sin(\pi(x - 1)) + 4$.
answer: **Amplitude 5, period 2, shift 1 to the right, midline $y = 4$**

q: What is the smallest value of $y = 5\sin(\pi(x - 1)) + 4$?
answer: $4 - 5 =$ **$-1$**.

q: Is $y = \sin(x - 2\pi)$ different from $y = \sin x$?
answer: **No.** The slide is one full period.

q: Which cosine is the same as $y = \sin x$?
answer: Sine reaches its top at $\tfrac{\pi}{2}$: **$\cos\left(x - \tfrac{\pi}{2}\right)$**.

q: What does $y = \sin(x + \pi)$ look like compared with $\sin x$?
answer: A half-turn head start flips it upside down: it is **$-\sin x$**.
:::
