---
id: pre-sinx
title: Why sin x is almost x
prereqs: [pre-near, pre-sector, pre-tan]
big: For small angles in radians, the sine, the angle and the tangent are nearly the same number.
recap: In radians, $\sin x \approx x$ when $x$ is small, and $\displaystyle\lim_{x \to 0} \frac{\sin x}{x} = 1$. The proof traps a slice of the circle between two triangles. This works only in radians.
check:
  q: Without a calculator, about how much is $\sin(0.03)$, with the angle in radians?
  options: ["0.0005", "0.03", "1", "0.3"]
  answer: 1
  why: For small angles in radians, the sine is almost equal to the angle. 0.0005 is what you get if the calculator is in degrees.
---

## A useful accident?

Set your calculator to radians and try some small angles.

| $x$ | $\sin x$ | $\dfrac{\sin x}{x}$ |
|---|---|---|
| 0.5 | 0.47943 | 0.95885 |
| 0.1 | 0.09983 | 0.99833 |
| 0.01 | 0.0099998 | 0.99998 |

The sine is nearly the angle itself, and it gets better as the angle shrinks. The fraction is heading for 1.

At $x = 0$ the fraction is $\frac{0}{0}$. So this is a real limit question, and there is nothing to cancel.

:::widget graph
title: A curve and a line that agree near zero
x: -3 3
y: -3 3
s: a | Angle, x in radians | 0.05 | 3 | 0.05 | 2
fn: sin(x) ; cv
fn: x ; tan
dot: a, sin(a)
seg: a, sin(a), a, a
read: x = <b>{a:2}</b> and sin x = <b>{sin(a):4}</b>. Their ratio is <b>{sin(a)/a:4}</b>.
caption: The dashed line is y = x. Near zero you cannot tell the two apart.
:::

## Why it is true: a slice in a sandwich

Draw the unit circle with a small angle $x$. Compare three areas, each one inside the next.

1. **A small triangle** inside the slice. Its area is $\frac{1}{2}\sin x$.
2. **The slice** of the circle. Its area is $\frac{1}{2}x$. (This is $\frac{1}{2}r^2\theta$ with $r = 1$, so it needs radians.)
3. **A big triangle** that sticks out, with its upright side touching the circle. Its area is $\frac{1}{2}\tan x$.

$$\frac{1}{2}\sin x < \frac{1}{2}x < \frac{1}{2}\tan x$$

Multiply by 2, divide by $\sin x$, and turn every fraction over. The signs flip, and you get

$$\cos x < \frac{\sin x}{x} < 1$$

Now let $x$ shrink to 0. The left side, $\cos x$, goes to 1. The right side *is* 1. The fraction is trapped between them. It has nowhere else to go.

$$\lim_{x \to 0} \frac{\sin x}{x} = 1$$

This kind of argument has a name, the [[calculus:squeeze-theorem|squeeze theorem]].

## Radians, please

In degrees, $\sin 1° \approx 0.01745$, which is nowhere near 1. The whole thing rests on "angle = arc length", and that is what radians are. This limit is the main reason that calculus uses radians.

## What it is good for

Engineers and scientists swap $\sin x$ for $x$ all the time. The swing of a clock's pendulum, the bend of light in a lens and the sag of a bridge all become simple if the angle is small.

:::example
title: Find $\displaystyle\lim_{x \to 0} \frac{\sin 5x}{2x}$.

1. Putting in 0 gives $\frac{0}{0}$.
   why: Not finished yet.
   uses: [pre-near]

2. Rewrite it: $\dfrac{\sin 5x}{2x} = \dfrac{5}{2} \times \dfrac{\sin 5x}{5x}$.
   why: The bottom must match the angle inside the sine. So multiply and divide by 5.
   uses: []

3. As $x \to 0$, $5x \to 0$ too, so $\dfrac{\sin 5x}{5x} \to 1$.
   why: The rule holds for any small angle, whatever it is called.
   uses: []

4. The limit is $\dfrac{5}{2} \times 1 =$ **2.5**.
   why: Check at $x = 0.01$: $\dfrac{\sin 0.05}{0.02} \approx 2.499$.
   uses: [pre-near]
:::

:::practice
q: Find $\displaystyle\lim_{x \to 0} \frac{\sin 3x}{x}$.
answer: $3 \times \dfrac{\sin 3x}{3x} \to 3 \times 1 =$ **3**.
:::

:::problems
q: Give a quick estimate of $\sin(0.02)$, in radians.
answer: **0.02**

q: Give a quick estimate of $\tan(0.04)$, in radians.
answer: The tangent is close to the angle as well: **0.04**.

q: $\displaystyle\lim_{x \to 0} \frac{\sin x}{4x}$
answer: **$\dfrac{1}{4}$**

q: $\displaystyle\lim_{x \to 0} \frac{\sin 7x}{7x}$
answer: **1**

q: $\displaystyle\lim_{x \to 0} \frac{\sin 2x}{3x}$
answer: $\dfrac{2}{3} \times 1 =$ **$\dfrac{2}{3}$**.

q: $\displaystyle\lim_{x \to 0} \frac{\tan x}{x}$
answer: It is $\dfrac{\sin x}{x} \times \dfrac{1}{\cos x} \to 1 \times 1 =$ **1**.

q: $\displaystyle\lim_{x \to 0} \frac{x}{\sin x}$
answer: The fraction upside down: **1**.

q: $\displaystyle\lim_{x \to 0} \frac{\sin^2 x}{x}$
answer: $\dfrac{\sin x}{x} \times \sin x \to 1 \times 0 =$ **0**.

q: $\displaystyle\lim_{x \to 0} \frac{\sin 4x}{\sin 2x}$
answer: Use $\sin 4x = 2\sin 2x\cos 2x$: $2\cos 2x \to$ **2**.

q: $\displaystyle\lim_{x \to 0} \frac{1 - \cos x}{x^2}$. Multiply the top and bottom by $1 + \cos x$.
answer: $\dfrac{\sin^2 x}{x^2(1 + \cos x)} \to 1 \times \dfrac{1}{2} =$ **$\dfrac{1}{2}$**.

q: How far wrong is $\sin x \approx x$ at $x = 0.2$, as a percentage of the sine?
answer: $\sin 0.2 \approx 0.19867$. The difference is about 0.00133: **about 0.67%**.

q: The moon looks about 0.0090 radians wide and is about 384,000 kilometers away. Estimate its width.
answer: For a small angle, width $\approx$ distance $\times$ angle: $384000 \times 0.009 \approx$ **3,460 kilometers**.

q: What is the limit of $\dfrac{\sin x}{x}$ as $x \to 0$ if $x$ is in degrees?
answer: One degree is $\dfrac{\pi}{180}$ radians, so it is **$\dfrac{\pi}{180}$**, about 0.01745.
:::
