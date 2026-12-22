---
id: pre-stretch
title: Squeezing a graph sideways
prereqs: [algebra:alg-shift]
big: Multiplying the input by a number bigger than 1 squeezes the graph toward the y-axis.
recap: The graph of $f(2x)$ is the graph of $f(x)$ squeezed to half its width, because it reaches every value twice as soon. In general $f(bx)$ divides every horizontal distance by $b$. If $b$ is less than 1, that makes the graph wider.
check:
  q: The graph of $f$ has a peak at $x = 6$. Where is the peak of $f(3x)$?
  options: ["$x = 18$", "$x = 3$", "$x = 9$", "$x = 2$"]
  answer: 3
  why: The peak happens when the number going into $f$ is 6. So $3x = 6$ and $x = 2$. Multiplying to get 18 is the common slip: a bigger multiplier makes things happen sooner, not later.
---

## Playing a song at double speed

A song has its loudest moment at 60 seconds. You play it at double speed. When does the loudest moment come now?

At 30 seconds. Everything happens twice as soon, so every time is cut in half.

That is the whole idea of $f(2x)$. The 2 is inside, with the input, so it speeds the input up. The graph is squeezed to half its width.

| | $f(x)$ | $f(2x)$ | $f\left(\tfrac{1}{2}x\right)$ |
|---|---|---|---|
| peak happens at | 60 | 30 | 120 |
| song lasts | 200 | 100 | 400 |

*Notice: the number inside does the opposite of what you might expect. A 2 halves the width. A ½ doubles it.*

## Why it goes the "wrong" way

Suppose $f$ has its peak when its input is 6. In $f(3x)$, the machine receives $3x$, not $x$. For the peak you need $3x = 6$. So $x$ only has to be 2.

In general, whatever happened at $x = p$ now happens when $bx = p$. That is at $x = \dfrac{p}{b}$. So you *divide* every horizontal distance by $b$.

:::widget graph
title: Speed up the input
x: -6 6
y: -1.5 5
fn: 4 / (1 + (x - 2)^2) ; tan
fn: 4 / (1 + (a * x - 2)^2) ; cv
s: a | Number inside, b | 0.5 | 4 | 0.25 | 1
dot: 2 / a, 4
read: The peak was at x = 2. Now it is at 2 ÷ {a} = <b>{2 / a}</b>. Its height is still 4.
caption: The dashed curve is the original. Heights never change, because the number inside only affects left and right.
:::

## Inside and outside

Compare the two places for a number.

- **Outside**, $3f(x)$: multiplies the *output*. The graph gets 3 times taller.
- **Inside**, $f(3x)$: multiplies the *input*. The graph gets 3 times narrower.

One changes heights. The other changes widths. A negative number inside, $f(-x)$, flips the graph left to right.

## Squeeze first, then slide

When both a stretch and a shift are inside, take out the number first. $f(2x - 6)$ is $f(2(x - 3))$. Now you can read it: squeeze to half the width, then slide 3 to the right. It is not a slide of 6.

**Check it.** The start of $f$, at input 0, needs $2x - 6 = 0$. That gives $x = 3$. The slide is 3.

This one step causes more mistakes with waves than anything else. The number inside a sine sets how fast the wave repeats, so you will use it often.

:::example
title: The graph of $f$ starts at $x = 0$, peaks at $x = 4$ with height 5, and ends at $x = 10$. Describe $y = 2f\left(\tfrac{1}{3}x\right)$.

1. The number inside is $\tfrac{1}{3}$. Divide each $x$ value by $\tfrac{1}{3}$, which is the same as multiplying by 3.
   why: $\tfrac{1}{3}x = 4$ when $x = 12$. Things happen later, because the input is slowed down.
   uses: [algebra:alg-shift]

2. The new graph starts at 0, peaks at $x = 4 \times 3 = 12$ and ends at $x = 10 \times 3 = 30$.
   why: Every horizontal distance from the y-axis is scaled the same way.
   uses: []

3. The number outside is 2. The peak's height is $2 \times 5 = 10$.
   why: Outside numbers change the outputs.
   uses: [algebra:alg-shift]

4. The new peak is at **$(12, 10)$**.
   why: Width and height are handled separately.
   uses: []
:::

:::practice
q: The graph of $f$ crosses the x-axis at $x = 8$. Where does $f(4x)$ cross it?
answer: $4x = 8$, so at **$x = 2$**.
:::

:::problems
q: $f$ has a point at $(6, 1)$. What point does $f(2x)$ have?
answer: $2x = 6$ gives $x = 3$. The height stays: **$(3, 1)$**.

q: $f$ has a point at $(6, 1)$. What point does $f\left(\tfrac{1}{2}x\right)$ have?
answer: $\tfrac{1}{2}x = 6$ gives $x = 12$: **$(12, 1)$**.

q: $f$ has a point at $(6, 1)$. What point does $2f(x)$ have?
answer: The outside 2 doubles the height: **$(6, 2)$**.

q: A graph is 10 units wide. How wide is $f(5x)$?
answer: $10 \div 5 =$ **2**.

q: A graph is 10 units wide. How wide is $f(0.4x)$?
answer: $10 \div 0.4 =$ **25**.

q: $f$ has a point at $(-9, 4)$. What point does $f(3x)$ have?
answer: $3x = -9$ gives $x = -3$: **$(-3, 4)$**.

q: $f$ has a point at $(5, 2)$. What point does $f(-x)$ have?
answer: $-x = 5$ gives $x = -5$: **$(-5, 2)$**. The graph is flipped left to right.

q: Rewrite $f(3x + 12)$ so that you can read the slide.
answer: Take out the 3: **$f(3(x + 4))$**. Squeeze to a third of the width, then slide 4 to the left.

q: $f$ has its peak at $x = 0$. Where is the peak of $f(2x - 10)$?
answer: $2x - 10 = 0$ gives **$x = 5$**.

q: $f$ has a point at $(8, 3)$. What point does $5f(4x)$ have?
answer: $4x = 8$ gives $x = 2$, and the height is $5 \times 3$: **$(2, 15)$**.

q: $f(x)$ repeats every 12 units. How often does $f(3x)$ repeat?
answer: Every $12 \div 3 =$ **4** units.

q: You want a graph that repeats every 12 units to repeat every 30 units. What number goes inside?
answer: $12 \div b = 30$, so $b = \dfrac{12}{30} =$ **0.4**.
:::
