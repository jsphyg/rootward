---
id: pre-sumtan
title: Tangent of a sum
prereqs: [pre-sumcos, pre-tan]
big: The tangent of a sum can be built from the two tangents alone.
recap: $\tan(a + b) = \dfrac{\tan a + \tan b}{1 - \tan a\tan b}$. For a difference, both signs change. It also gives the angle between two lines from their slopes.
check:
  q: $\tan a = 1$ and $\tan b = 2$. What is $\tan(a + b)$?
  options: ["$-3$", "3", "1", "$-1$"]
  answer: 0
  why: The top is 1 + 2 = 3. The bottom is 1 − 1 × 2 = −1. So the answer is −3. Adding the tangents gives 3, which leaves out the bottom.
---

## Two slopes, one after the other

A ramp has a slope of $\tfrac{1}{2}$. On top of it you put a second ramp whose slope, measured from the first one, is $\tfrac{1}{3}$. How steep is the second ramp compared with level ground?

It is not $\tfrac{1}{2} + \tfrac{1}{3} = \tfrac{5}{6}$. Slopes do not add. *Angles* do. What we want is the tangent of a sum of two angles.

$$\tan(a + b) = \frac{\tan a + \tan b}{1 - \tan a\tan b}$$

$$\frac{\tfrac{1}{2} + \tfrac{1}{3}}{1 - \tfrac{1}{2} \times \tfrac{1}{3}} = \frac{5/6}{5/6} = 1$$

The slope is exactly 1. The two angles add to exactly 45°.

## Where it comes from

Tangent is sine over cosine, so

$$\tan(a + b) = \frac{\sin a\cos b + \cos a\sin b}{\cos a\cos b - \sin a\sin b}$$

Now divide every piece by $\cos a\cos b$. The first piece on top becomes $\tan a$. The second becomes $\tan b$. The bottom becomes $1 - \tan a\tan b$.

**Why divide by that?** Because it turns every sine into a tangent and makes the cosines vanish.

## For a difference

$$\tan(a - b) = \frac{\tan a - \tan b}{1 + \tan a\tan b}$$

Both signs change. The top follows your sign. The bottom does the opposite.

## When the bottom is zero

If $\tan a\tan b = 1$, the bottom is 0 and there is no answer. That happens when $a + b$ is 90°, where the tangent has no value. The formula knows.

## The angle between two lines

A line's slope is the tangent of its angle with the x-axis. So if two lines have slopes $m_1$ and $m_2$, the angle $\theta$ between them has

$$\tan\theta = \frac{m_2 - m_1}{1 + m_1 m_2}$$

If the answer is negative, drop the minus sign to get the sharp angle.

:::example
title: Find the sharp angle between the lines $y = 3x + 1$ and $y = \tfrac{1}{2}x - 4$.

1. The slopes are 3 and $\dfrac{1}{2}$. They are the tangents of the two lines' angles.
   why: The added numbers move a line up or down but do not turn it.
   uses: [pre-tan]

2. $\tan\theta = \dfrac{3 - \tfrac{1}{2}}{1 + 3 \times \tfrac{1}{2}} = \dfrac{2.5}{2.5} = 1$.
   why: The angle between them is the difference of the two angles.
   uses: [pre-sumcos]

3. $\theta = \tan^{-1}(1) =$ **45°**.
   why: Check: $\tan^{-1}(3) \approx 71.6°$ and $\tan^{-1}(0.5) \approx 26.6°$. The difference is 45°.
   uses: []
:::

:::practice
q: Find $\tan 75°$ exactly, using $45 + 30$ and $\tan 30° = \tfrac{1}{\sqrt{3}}$.
answer: $\dfrac{1 + \frac{1}{\sqrt{3}}}{1 - \frac{1}{\sqrt{3}}} = \dfrac{\sqrt{3} + 1}{\sqrt{3} - 1}$. Multiply the top and bottom by $\sqrt{3} + 1$: $\dfrac{4 + 2\sqrt{3}}{2} =$ **$2 + \sqrt{3}$**.
:::

:::problems
q: $\tan a = 2$ and $\tan b = 3$. Find $\tan(a + b)$.
answer: $\dfrac{5}{1 - 6} =$ **$-1$**.

q: $\tan a = 2$ and $\tan b = 3$. Find $\tan(b - a)$.
answer: $\dfrac{3 - 2}{1 + 6} =$ **$\tfrac{1}{7}$**.

q: $\tan a = \tfrac{1}{4}$ and $\tan b = \tfrac{3}{5}$. Find $\tan(a + b)$.
answer: $\dfrac{\tfrac{5}{20} + \tfrac{12}{20}}{1 - \tfrac{3}{20}} = \dfrac{17/20}{17/20} =$ **1**.

q: Find $\tan 15°$ exactly, using $45 - 30$.
answer: $\dfrac{1 - \frac{1}{\sqrt{3}}}{1 + \frac{1}{\sqrt{3}}} = \dfrac{\sqrt{3} - 1}{\sqrt{3} + 1} =$ **$2 - \sqrt{3}$**.

q: Work out $\dfrac{\tan 25° + \tan 20°}{1 - \tan 25°\tan 20°}$ exactly.
answer: $\tan 45° =$ **1**.

q: Work out $\dfrac{\tan 100° - \tan 40°}{1 + \tan 100°\tan 40°}$ exactly.
answer: $\tan 60° =$ **$\sqrt{3}$**.

q: Simplify $\tan(x + \pi)$ with the rule.
answer: $\dfrac{\tan x + 0}{1 - 0} =$ **$\tan x$**.

q: Write $\tan\left(x + \tfrac{\pi}{4}\right)$ in terms of $\tan x$.
answer: **$\dfrac{\tan x + 1}{1 - \tan x}$**

q: Find the angle between lines with slopes 2 and $\tfrac{1}{3}$.
answer: $\dfrac{2 - \tfrac{1}{3}}{1 + \tfrac{2}{3}} = \dfrac{5/3}{5/3} = 1$: **45°**.

q: Find the sharp angle between lines with slopes 1 and 4.
answer: $\dfrac{3}{5} = 0.6$, and $\tan^{-1}(0.6) \approx$ **31.0°**.

q: Two lines have slopes 2 and $-\tfrac{1}{2}$. What happens in the formula, and why?
answer: The bottom is $1 + 2 \times (-\tfrac{1}{2}) = 0$, so there is no tangent. **The lines are at a right angle.**

q: $\tan(a + b) = 3$ and $\tan a = 1$. Find $\tan b$.
answer: $b = (a + b) - a$, so $\tan b = \dfrac{3 - 1}{1 + 3} =$ **$\tfrac{1}{2}$**.
:::
