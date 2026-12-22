---
id: pre-diffq
title: The difference quotient
prereqs: [pre-average, algebra:alg-multiply]
big: The difference quotient is the average rate of change from $x$ to a point a small step $h$ away.
recap: The difference quotient of $f$ is $\dfrac{f(x + h) - f(x)}{h}$. The $h$ is the step between the two inputs. To simplify it, put $x + h$ in for every $x$, subtract $f(x)$, and cancel the $h$.
check:
  q: If $f(x) = x^2$, what is $f(x + h)$?
  options: ["$x^2 + 2xh + h^2$", "$x^2 + h^2$", "$x^2 + h$", "$x^2h^2$"]
  answer: 0
  why: Put $x + h$ in place of $x$: $(x + h)^2 = x^2 + 2xh + h^2$. Writing $x^2 + h^2$ loses the middle term. Writing $x^2 + h$ adds $h$ to the output, not to the input.
---

## Naming the second point

[[pre-average|Average rate of change]] uses two inputs, $a$ and $b$. There is another way to name them. Call the first input $x$. Call the *step* to the second one $h$. Then the second input is $x + h$.

The change in input is then $(x + h) - x = h$. So the formula becomes

$$\frac{f(x + h) - f(x)}{h}$$

This is the {{diffq|difference quotient}}. It is not a new idea. It is rise over run, with the run called $h$.

**Why rename it?** Because now the size of the step has its own letter. You can work out the rate for *every* step at once, then ask what happens as the step gets small. That question is where calculus begins.

## What happens to $x^2$

Look at the rate near $x = 3$ for $f(x) = x^2$.

| step $h$ | $f(3 + h)$ | rate |
|---|---|---|
| 1 | 16 | 7 |
| 0.5 | 12.25 | 6.5 |
| 0.1 | 9.61 | 6.1 |
| 0.01 | 9.0601 | 6.01 |

*Notice: as the step shrinks, the rate settles toward 6.*

Now do it once for every $x$ and every $h$.

$$\frac{(x + h)^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h$$

Put in $x = 3$ and you get $6 + h$. That one short formula makes the whole table.

:::widget graph
title: Shrink the step
x: -1 5
y: -4 18
fn: x^2 ; cv
s: b | Step h | 0.1 | 1 | 0.1 | 1
seg: 3 - 1.6, 9 - 1.6 * (6 + b), 3 + 1.4, 9 + 1.4 * (6 + b) ; sec
dot: 3, 9
dot: 3 + b, (3 + b)^2
read: The slope is 6 + h = <b>{6 + b}</b>
caption: The left dot stays at x = 3. Slide the step down and watch the slope head for 6.
:::

## The three steps

1. **Replace.** Write $f(x + h)$ by putting $(x + h)$ wherever you see $x$. Use brackets.
2. **Subtract.** Take away all of $f(x)$. Everything without an $h$ should cancel.
3. **Cancel.** Every term left has an $h$ in it. Take the $h$ out as a common factor and cancel it with the bottom.

If terms without $h$ are still there after step 2, there is a slip. Go back and check the brackets.

## Fractions and roots

With $\dfrac{1}{x}$, step 2 needs a common denominator. With $\sqrt{x}$, you multiply the top and bottom by the {{conjugate|conjugate}} to clear the root. The goal is the same each time: free an $h$ on the top so it can cancel.

When the step shrinks to nothing, this fraction becomes the [[calculus:derivative|derivative]].

:::example
title: Simplify the difference quotient of $f(x) = 3x^2 - 5x$.

1. Replace: $f(x + h) = 3(x + h)^2 - 5(x + h) = 3x^2 + 6xh + 3h^2 - 5x - 5h$.
   why: Each $x$ becomes $(x + h)$. Then multiply out.
   uses: [algebra:alg-multiply]

2. Subtract $f(x) = 3x^2 - 5x$. What is left is $6xh + 3h^2 - 5h$.
   why: The terms without $h$ cancel, as they should.
   uses: []

3. Take out the $h$: $\dfrac{h(6x + 3h - 5)}{h}$.
   why: Each term has a factor of $h$.
   uses: []

4. Cancel: **$6x + 3h - 5$**.
   why: The step $h$ is not zero, so dividing by it is allowed.
   uses: [pre-average]
:::

:::practice
q: Simplify the difference quotient of $f(x) = 4x + 7$.
answer: $f(x + h) - f(x) = 4x + 4h + 7 - 4x - 7 = 4h$. Divide by $h$: **4**. A line has the same rate for every step.
:::

:::problems
q: If $f(x) = 2x - 1$, write $f(x + h)$.
answer: $2(x + h) - 1 =$ **$2x + 2h - 1$**.

q: If $f(x) = x^2 + x$, write $f(x + h)$ multiplied out.
answer: $(x + h)^2 + (x + h) =$ **$x^2 + 2xh + h^2 + x + h$**.

q: Simplify the difference quotient of $f(x) = 2x - 1$.
answer: $\dfrac{2h}{h} =$ **2**.

q: Simplify the difference quotient of $f(x) = 9$.
answer: $f(x + h) = 9$ too, so $\dfrac{9 - 9}{h} =$ **0**. A constant never changes.

q: Simplify the difference quotient of $f(x) = x^2 + 4$.
answer: $\dfrac{x^2 + 2xh + h^2 + 4 - x^2 - 4}{h} =$ **$2x + h$**.

q: Simplify the difference quotient of $f(x) = 5x^2$.
answer: $\dfrac{10xh + 5h^2}{h} =$ **$10x + 5h$**.

q: Simplify the difference quotient of $f(x) = x^2 + x$.
answer: $\dfrac{2xh + h^2 + h}{h} =$ **$2x + h + 1$**.

q: Simplify the difference quotient of $f(x) = 3 - x^2$.
answer: $\dfrac{3 - (x^2 + 2xh + h^2) - 3 + x^2}{h} = \dfrac{-2xh - h^2}{h} =$ **$-2x - h$**.

q: Use $(x + h)^3 = x^3 + 3x^2h + 3xh^2 + h^3$ to simplify the difference quotient of $f(x) = x^3$.
answer: $\dfrac{3x^2h + 3xh^2 + h^3}{h} =$ **$3x^2 + 3xh + h^2$**.

q: Simplify the difference quotient of $f(x) = \dfrac{1}{x}$.
answer: $\dfrac{1}{x + h} - \dfrac{1}{x} = \dfrac{x - (x + h)}{x(x + h)} = \dfrac{-h}{x(x + h)}$. Divide by $h$: **$\dfrac{-1}{x(x + h)}$**.

q: Simplify the difference quotient of $f(x) = \sqrt{x}$ by multiplying top and bottom by $\sqrt{x + h} + \sqrt{x}$.
answer: The top becomes $(x + h) - x = h$. So the fraction is $\dfrac{h}{h(\sqrt{x + h} + \sqrt{x})} =$ **$\dfrac{1}{\sqrt{x + h} + \sqrt{x}}$**.

q: The difference quotient of $x^2$ is $2x + h$. What is the average rate of change from $x = 5$ to $x = 5.2$?
answer: $x = 5$ and $h = 0.2$: $2(5) + 0.2 =$ **10.2**.
:::
