---
id: pre-model
title: Tides, daylight and other cycles
prereqs: [pre-waveeq]
big: Anything that rises and falls on a regular schedule can be described with one cosine.
recap: Find the high value, the low value, the length of one full cycle and the time of a high. Those four facts give $D$, $A$, $B$ and $C$ in $y = A\cos(B(t - C)) + D$. Then put in a time to get a prediction. A model like this is a smooth approximation of the real thing.
check:
  q: The water in a harbor is highest, 12 feet, at 2 a.m. and lowest, 4 feet, at 8 a.m. How long is one full cycle?
  options: ["6 hours", "8 hours", "24 hours", "12 hours"]
  answer: 3
  why: From high to low takes 6 hours, and that is half of a cycle. A full cycle, from high to high, takes 12 hours.
---

## When can the boat leave?

A harbor is 12 feet deep at high tide, at 2 a.m. It is 4 feet deep at low tide, at 8 a.m. Your boat needs 6 feet of water. Can you leave at 10 a.m.?

A table of highs and lows cannot tell you. But a wave can fill in every moment between them.

Let $t$ be the hours after midnight.

1. **Middle:** $\dfrac{12 + 4}{2} = 8$.
2. **Amplitude:** $\dfrac{12 - 4}{2} = 4$.
3. **Period:** high to low is 6 hours, so the period is 12 and $B = \dfrac{2\pi}{12} = \dfrac{\pi}{6}$.
4. **A high:** at $t = 2$.

$$d(t) = 4\cos\left(\tfrac{\pi}{6}(t - 2)\right) + 8$$

At 10 a.m.: $4\cos\left(\tfrac{8\pi}{6}\right) + 8 = 4(-0.5) + 8 = 6$ feet. Just enough.

:::widget graph
title: Water in the harbor
x: 0 24
xstep: 4
y: 0 14
fn: 4 * cos(pi / 6 * (x - 2)) + 8 ; cv
fn: 6 ; dim
s: a | Hours after midnight | 0 | 24 | 0.5 | 10
dot: a, 4 * cos(pi / 6 * (a - 2)) + 8
read: Depth: <b>{4 * cos(pi / 6 * (a - 2)) + 8} feet</b>
caption: The gray line is the 6 feet the boat needs. Slide to find when it is safe.
:::

## The words in the problem are the letters

| In the story | In the formula |
|---|---|
| average level | $D$ |
| how far above average it gets | $A$ |
| time for one full cycle | $B = \tfrac{2\pi}{\text{period}}$ |
| time of a high | $C$ |

Most of the work is reading. Write the highs and lows as points, $(2, 12)$ and $(8, 4)$. Then it is the same job as the last lesson.

## Say what $t$ means

Decide what $t = 0$ stands for, and write it down. "Hours after midnight" and "days after January 1" are good choices. Many wrong answers come from mixing two starting times.

## A model is not the world

Real tides are not a perfect cosine. The Sun and the Moon both pull on the sea, and the gap between high tides is nearer 12 hours and 25 minutes. Wind matters too. The {{model|model}} is still useful. It is close, and it is easy to work with. Never bet your boat on a depth that is only *just* enough.

:::example
title: A city has 15 hours of daylight on its longest day, June 21, and 9.4 hours on its shortest, December 21. Write a model, with $t$ in days after January 1, and use it for March 1.

1. $D = \dfrac{15 + 9.4}{2} = 12.2$ and $A = \dfrac{15 - 9.4}{2} = 2.8$.
   why: The average and half the difference.
   uses: [pre-waveeq]

2. The cycle is one year: $B = \dfrac{2\pi}{365}$.
   why: The seasons repeat every 365 days.
   uses: []

3. June 21 is 171 days after January 1, so $C = 171$.
   why: That is when the top happens. Counting: 31 + 28 + 31 + 30 + 31 + 20.
   uses: [pre-waveeq]

4. $L(t) = 2.8\cos\left(\dfrac{2\pi}{365}(t - 171)\right) + 12.2$.
   why: Put the four numbers in place.
   uses: []

5. March 1 is $t = 59$. The inside is $\dfrac{2\pi}{365}(-112) \approx -1.928$, and its cosine is about $-0.350$.
   why: Use radians on the calculator.
   uses: []

6. $L(59) \approx 2.8(-0.350) + 12.2 \approx 11.2$. **About 11.2 hours.**
   why: Early March is a bit below the average of 12.2, which is sensible.
   uses: []
:::

:::practice
q: A Ferris wheel is 2 meters off the ground at its lowest and 42 at its highest. It takes 8 minutes to go around, and you get on at the bottom. Write your height after $t$ minutes.
answer: Middle 22, amplitude 20, $B = \tfrac{2\pi}{8} = \tfrac{\pi}{4}$. You start at the bottom, so flip the cosine: **$h = -20\cos\left(\tfrac{\pi}{4}t\right) + 22$**.
:::

:::problems
q: On that wheel, how high are you after 4 minutes?
answer: $-20\cos\pi + 22 = 20 + 22 =$ **42 meters**, the top.

q: How high are you after 2 minutes?
answer: $-20\cos\tfrac{\pi}{2} + 22 =$ **22 meters**.

q: How high are you after 1 minute?
answer: $-20\cos\tfrac{\pi}{4} + 22 \approx -14.1 + 22 \approx$ **7.9 meters**.

q: A day's temperature is lowest, 50°F, at 4 a.m. and highest, 74°F, at 4 p.m. Find the middle, the amplitude and the period.
answer: **Middle 62, amplitude 12, period 24 hours**

q: Write that temperature as a cosine of $t$ hours after midnight.
answer: The high is at $t = 16$: **$T = 12\cos\left(\tfrac{\pi}{12}(t - 16)\right) + 62$**.

q: What does the model give for 8 a.m.?
answer: $12\cos\left(-\tfrac{8\pi}{12}\right) + 62 = 12(-0.5) + 62 =$ **56**°F.

q: A weight on a spring bounces between 10 cm and 30 cm above a table, once every 2 seconds. It starts at the top. Write its height.
answer: Middle 20, amplitude 10, $B = \pi$: **$h = 10\cos(\pi t) + 20$**.

q: A person's blood pressure is modeled by $p = 100 + 20\cos(2.5\pi t)$, with $t$ in seconds. What are the highest and lowest values?
answer: **120 and 80**

q: In that model, how many heartbeats are there each minute?
answer: The period is $\dfrac{2\pi}{2.5\pi} = 0.8$ seconds. $60 \div 0.8 =$ **75**.

q: High tide is 9 feet at 1 p.m. and the next low is 1 foot at 7 p.m. Write the depth $t$ hours after noon.
answer: Middle 5, amplitude 4, period 12, high at $t = 1$: **$d = 4\cos\left(\tfrac{\pi}{6}(t - 1)\right) + 5$**.

q: How deep is it at 3 p.m.?
answer: $4\cos\tfrac{\pi}{3} + 5 = 2 + 5 =$ **7 feet**.

q: A shop's sales are highest in December and lowest in June, every year. If $t$ is months after December, is $S = A\cos\left(\tfrac{\pi}{6}t\right) + D$ a sensible model?
answer: **Yes.** It has a period of 12 months and its top at $t = 0$. Real sales will also have ups and downs that the model misses.
:::
