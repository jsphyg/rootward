---
id: pre-period
title: Period and frequency
prereqs: [pre-coswave, pre-stretch]
big: The number multiplying $x$ sets how quickly a wave repeats.
recap: In $y = \sin(Bx)$ the wave repeats every $\dfrac{2\pi}{B}$. A bigger $B$ means a shorter period. To get a period $P$, use $B = \dfrac{2\pi}{P}$. Frequency is how many repeats fit in one unit, which is 1 divided by the period.
check:
  q: What is the period of $y = \sin(4x)$?
  options: ["$8\pi$", "$4$", "$\tfrac{\pi}{2}$", "$4\pi$"]
  answer: 2
  why: The wave finishes when 4x reaches $2\pi$, so x = $\frac{2\pi}{4} = \frac{\pi}{2}$. Multiplying by 4 gives $8\pi$, but a bigger number inside makes the wave repeat sooner.
---

## High notes and low notes

Pluck a short string and a long string. The short one makes a higher note. Its wave repeats more often each second.

In $y = \sin(2x)$, the 2 is *inside*. It speeds up the input. When $x$ has gone from 0 to $\pi$, the sine has already seen everything from 0 to $2\pi$. So a full wave is done in half the space.

:::widget graph
title: Squeeze the wave
x: 0 12.6
y: -1.4 1.4
pi: yes
h: 200
fn: sin(x) ; tan
fn: sin(a * x) ; cv
s: a | Number inside, B | 0.5 | 4 | 0.5 | 2
dot: 2 * pi / a, 0 ; one full wave
read: Period = 2π ÷ {a} = <b>{2 * pi / a}</b>. That is {2 / a}π.
caption: The dot marks the end of the first full wave. A bigger number inside brings it closer.
:::

## The rule

One cycle ends when the inside reaches $2\pi$. So solve $Bx = 2\pi$:

$$\text{period} = \frac{2\pi}{B}$$

This is the sideways squeeze from the lesson on [[pre-stretch|squeezing a graph]]. The period was $2\pi$, and every horizontal distance is divided by $B$.

| function | period |
|---|---|
| $\sin x$ | $2\pi$ |
| $\sin 2x$ | $\pi$ |
| $\sin 3x$ | $\tfrac{2\pi}{3}$ |
| $\sin\tfrac{x}{2}$ | $4\pi$ |

*Notice: B tells you how many full waves fit where one used to be.*

## Making the period you want

Real cycles rarely last $2\pi$ of anything. A day lasts 24 hours. A heartbeat lasts about 0.8 seconds. Turn the rule around:

$$B = \frac{2\pi}{\text{period}}$$

For a cycle of 24 hours: $B = \dfrac{2\pi}{24} = \dfrac{\pi}{12}$. So $\sin\left(\tfrac{\pi}{12}t\right)$ repeats once a day.

**Check it:** put in $t = 24$. You get $\tfrac{\pi}{12} \times 24 = 2\pi$. One full turn.

## Period and frequency

- The {{period|period}} is *how long one cycle takes*.
- The {{frequency|frequency}} is *how many cycles happen in one unit of time*.

Each is 1 divided by the other. A wave that takes $\tfrac{1}{5}$ of a second happens 5 times a second. Cycles per second have a name, hertz, written Hz.

:::example
title: The note A that orchestras tune to has a frequency of 440 Hz. Find its period, and write a sine wave with that frequency and amplitude 1.

1. Period: $\dfrac{1}{440} \approx 0.00227$ seconds.
   why: If 440 cycles fit in a second, each takes a 440th of it.
   uses: []

2. $B = \dfrac{2\pi}{1/440} = 880\pi$.
   why: Divide $2\pi$ by the period.
   uses: [pre-stretch]

3. The wave is **$y = \sin(880\pi t)$**, with $t$ in seconds.
   why: In one second the inside grows by $880\pi$, which is 440 full turns.
   uses: [pre-coswave]
:::

:::practice
q: Write a cosine wave with a period of 10.
answer: $B = \dfrac{2\pi}{10} = \dfrac{\pi}{5}$. **$y = \cos\left(\tfrac{\pi}{5}x\right)$**.
:::

:::problems
q: Find the period of $y = \sin(5x)$.
answer: **$\tfrac{2\pi}{5}$**

q: Find the period of $y = \cos\left(\tfrac{x}{3}\right)$.
answer: $2\pi \div \tfrac{1}{3} =$ **$6\pi$**.

q: Find the period of $y = 3\sin(2x)$.
answer: **$\pi$**. The 3 changes the height only.

q: Find the period of $y = \sin(\pi x)$.
answer: $\dfrac{2\pi}{\pi} =$ **2**.

q: Find the period of $y = \cos\left(\tfrac{\pi}{6}x\right)$.
answer: $2\pi \times \tfrac{6}{\pi} =$ **12**.

q: What number inside gives a period of $\tfrac{\pi}{4}$?
answer: $B = 2\pi \div \tfrac{\pi}{4} =$ **8**.

q: What number inside gives a period of 1?
answer: **$2\pi$**

q: What number inside gives a period of 365?
answer: $\dfrac{2\pi}{365} \approx$ **0.0172**.

q: A swing goes back and forth once every 4 seconds. What is its frequency?
answer: **$\tfrac{1}{4}$ of a cycle per second**, or 0.25 Hz.

q: A hummingbird beats its wings 50 times a second. What is the period of one beat?
answer: $\tfrac{1}{50} =$ **0.02 seconds**.

q: How many full waves does $y = \sin(6x)$ make from 0 to $2\pi$?
answer: **6**

q: Write a sine wave with amplitude 4 and period $\pi$.
answer: $B = 2$: **$y = 4\sin(2x)$**.

q: Where does the first full wave of $y = \sin(3x)$ reach its top?
answer: When $3x = \tfrac{\pi}{2}$, so at **$x = \tfrac{\pi}{6}$**.
:::
