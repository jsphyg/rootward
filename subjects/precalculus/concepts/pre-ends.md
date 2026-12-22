---
id: pre-ends
title: What happens far out
prereqs: [algebra:alg-asym, algebra:alg-multi]
big: Far from zero, only the fastest-growing term matters.
recap: For large $x$, keep the biggest power on the top and the biggest on the bottom, and ignore the rest. Bigger bottom: the height goes to 0. Equal: it goes to the ratio of the leading numbers. Bigger top: it runs off. Exponentials beat every power, and powers beat logs.
check:
  q: What does $\dfrac{6x^2 + 100x}{2x^2 - 5}$ get close to as $x$ grows without limit?
  options: ["0", "6", "3", "It grows without limit"]
  answer: 2
  why: Far out, only 6x² and 2x² count. Their ratio is 3. The 100x looks big, but for x = 1,000,000 it is tiny next to 6x².
---

## Zooming out

From the street, a city is a jumble of houses, cars and trees. From a plane, you see only the coastline and the big river.

Functions are like that. Close up, every term matters. From far away, only the biggest one does.

Take $y = x^2 + 100x$.

| $x$ | $x^2$ | $100x$ | share of $100x$ in the total |
|---|---|---|---|
| 10 | 100 | 1,000 | 91% |
| 1,000 | 1,000,000 | 100,000 | 9% |
| 100,000 | $10^{10}$ | $10^7$ | 0.1% |

At first $100x$ rules. In the end $x^2$ does. The highest power always wins in the end. This is the {{endbeh|end behavior}}.

## Fractions: a race between top and bottom

For $\dfrac{\text{polynomial}}{\text{polynomial}}$, keep only the leading term of each.

- **The bottom wins:** $\dfrac{5x}{x^2} \to 0$. The graph flattens onto the x-axis.
- **It is a tie:** $\dfrac{6x^2}{2x^2} \to 3$. The graph levels off at that height.
- **The top wins:** $\dfrac{x^3}{x} \to$ no limit. The height runs off.

The arrow is read "goes to". People write $x \to \infty$ for "$x$ grows without limit". The sign $\infty$ is not a number. It says that there is no end.

**Why is this allowed?** Divide every term by the highest power on the bottom:

$$\frac{6x^2 + 100x}{2x^2 - 5} = \frac{6 + \frac{100}{x}}{2 - \frac{5}{x^2}}$$

As $x$ grows, $\dfrac{100}{x}$ and $\dfrac{5}{x^2}$ fade to 0. You are left with $\dfrac{6}{2} = 3$.

## The pecking order

Some functions grow faster than any power:

$$\ln x \;<\; \sqrt{x} \;<\; x \;<\; x^2 \;<\; x^{10} \;<\; 2^x \;<\; e^x$$

This is for large enough $x$. $x^{10}$ is ahead of $2^x$ for a long time. But from about $x = 59$ on, $2^x$ wins and never looks back.

## Left and right can differ

As $x \to -\infty$, $e^x \to 0$. As $x \to \infty$, it runs off. **Always check the two ends separately.**

Some functions never settle at all. $\sin x$ goes on waving forever. It has no end value.

:::example
title: Find what $y = \dfrac{4x - 7}{\sqrt{x^2 + 3}}$ goes to at each end.

1. For large $x$, $\sqrt{x^2 + 3} \approx \sqrt{x^2} = |x|$.
   why: The 3 is tiny next to $x^2$. A square root is never negative, so it gives $|x|$, not $x$.
   uses: []

2. To the right, $x > 0$, so $\dfrac{4x}{|x|} = 4$.
   why: There $|x| = x$.
   uses: [algebra:alg-multi]

3. To the left, $x < 0$, so $\dfrac{4x}{|x|} = -4$.
   why: There $|x| = -x$.
   uses: []

4. **It goes to 4 on the right and to $-4$ on the left.**
   why: One graph can have two level asymptotes. Check: at $x = 1000$ the height is about 3.993.
   uses: [algebra:alg-asym]
:::

:::practice
q: What does $\dfrac{9x - 2}{3x^2 + 1}$ go to as $x$ grows?
answer: The bottom has the higher power: **0**.
:::

:::problems
q: As $x \to \infty$: $\dfrac{8x + 3}{2x - 1}$
answer: $\dfrac{8}{2} =$ **4**.

q: As $x \to \infty$: $\dfrac{x^2}{x^3 + 1}$
answer: **0**

q: As $x \to \infty$: $\dfrac{5 - 2x^2}{x^2 + x}$
answer: $\dfrac{-2}{1} =$ **$-2$**.

q: As $x \to \infty$: $\dfrac{x^3 - 1}{7x}$
answer: The top wins: **it grows without limit**.

q: As $x \to \infty$: $3 + \dfrac{10}{x}$
answer: **3**

q: As $x \to \infty$: $e^{-x}$
answer: **0**

q: As $x \to -\infty$: $e^{x} + 5$
answer: **5**

q: As $x \to \infty$: $\dfrac{x^{100}}{e^x}$
answer: The exponential beats every power: **0**.

q: As $x \to \infty$: $\dfrac{\ln x}{x}$
answer: Logs are slower than any power: **0**.

q: As $x \to \infty$: $\cos x$
answer: **No single value.** It goes on waving between $-1$ and 1.

q: As $x \to \infty$: $\dfrac{\sin x}{x}$
answer: The top stays between $-1$ and 1 while the bottom grows: **0**.

q: As $x \to \infty$: $\tan^{-1}x$
answer: The angle closes in on a right angle: **$\tfrac{\pi}{2}$**.

q: A drug's level in the blood after $t$ hours is $\dfrac{20t}{t^2 + 4}$. What happens in the long run?
answer: The bottom wins: **it goes to 0**.
:::
