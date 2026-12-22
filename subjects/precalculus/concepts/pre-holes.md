---
id: pre-holes
title: Holes and slanted asymptotes
prereqs: [algebra:alg-asym, algebra:alg-divide]
big: If a factor cancels, the graph has a hole. If the top is one degree higher than the bottom, the graph follows a slanted line.
recap: Factor the top and the bottom. A factor that cancels leaves a hole at that $x$. A factor left on the bottom gives a vertical asymptote. If the degree on top is exactly one more, divide: the quotient is the slanted asymptote.
check:
  q: What happens to $y = \dfrac{(x - 2)(x + 1)}{x - 2}$ at $x = 2$?
  options: ["There is a vertical asymptote", "The graph crosses the x-axis", "There is a hole at $(2, 3)$", "The graph has a corner"]
  answer: 2
  why: The factor x − 2 cancels, leaving y = x + 1. So the graph is a line with one missing point. The line would have height 3 at x = 2, and that is where the hole is.
---

## One missing point

Look at

$$y = \frac{x^2 - 4}{x - 2}$$

Put in 2 and you get $\frac{0}{0}$. That is not a number. So the function has no value at 2.

Now look *near* 2.

| $x$ | 1.9 | 1.99 | 2 | 2.01 | 2.1 |
|---|---|---|---|---|---|
| $y$ | 3.9 | 3.99 | nothing | 4.01 | 4.1 |

Nothing wild happens. The heights head calmly for 4. Only the one point is missing.

Factoring explains it: $\dfrac{(x - 2)(x + 2)}{x - 2} = x + 2$ for every $x$ except 2. The graph is the line $y = x + 2$ with a {{hole|hole}} at $(2, 4)$.

:::widget graph
title: A line with one point missing
x: -3 5
y: -2 7
s: a | Input, x | -2 | 4.5 | 0.25 | 0
fn: (x^2 - 4)/(x - 2) ; cv
hole: 2, 4
dot: a, (a^2 - 4)/(a - 2)
read: At x = <b>{a:2}</b> the height is <b>{(a^2 - 4)/(a - 2):2}</b>
caption: Move the point across x = 2. At exactly 2 it vanishes, because the rule gives no value there.
:::

## Hole or wall?

If the bottom is zero, one of two things happens.

- **The factor cancels.** The top is zero too. You get a *hole*.
- **The factor stays.** The top is not zero. You divide by something tiny, so the height shoots off. You get a *vertical asymptote*, a wall.

So always factor first.

To find the height of a hole, cancel the factor and put the $x$ into what is left.

## Slanted asymptotes

Take $y = \dfrac{x^2 + 1}{x}$. Divide: $y = x + \dfrac{1}{x}$.

If $x$ is 100, then $\frac{1}{x}$ is only 0.01. So far out, the graph is nearly the line $y = x$. That line is a {{slant|slant asymptote}}.

**The rule.** If the degree on top is *exactly one more* than on the bottom, there is a slanted asymptote. To find it, do the long division and throw away the remainder part.

:::widget graph
title: Hugging a slanted line
x: -6 6
y: -8 8
s: a | Input, x | 0.25 | 6 | 0.25 | 1
fn: (x^2 + 1)/x ; cv
fn: x ; tan
dot: a, (a^2 + 1)/a
seg: a, a, a, (a^2 + 1)/a
read: The gap between the curve and the line is <b>{1/a:3}</b>
caption: Near zero there is a wall. Far out, the gap to the dashed line shrinks to almost nothing.
:::

**Why does the remainder not matter?** Its bottom has a higher degree than its top. So it fades to 0 as $x$ grows.

:::example
title: Describe the graph of $y = \dfrac{x^2 - x - 6}{x^2 - 9}$: holes, walls and what happens far out.

1. Factor: $\dfrac{(x - 3)(x + 2)}{(x - 3)(x + 3)}$.
   why: You cannot tell holes from walls until both are factored.
   uses: [algebra:alg-asym]

2. $x - 3$ cancels, so there is a hole at $x = 3$. Its height is $\dfrac{3 + 2}{3 + 3} = \dfrac{5}{6}$.
   why: Put 3 into what is left, $\dfrac{x + 2}{x + 3}$.
   uses: []

3. $x + 3$ stays on the bottom, so $x = -3$ is a vertical asymptote.
   why: There the bottom is zero and the top is $-1$.
   uses: [algebra:alg-asym]

4. Far out, the height goes to $\dfrac{1}{1} = 1$.
   why: The degrees are equal, so compare the leading numbers.
   uses: [algebra:alg-asym]

5. **Hole at $\left(3, \tfrac{5}{6}\right)$, wall at $x = -3$, level asymptote $y = 1$.**
   why: These three facts are enough for a good sketch.
   uses: []
:::

:::practice
q: Find the slanted asymptote of $y = \dfrac{x^2 + 3x + 5}{x + 1}$.
answer: Dividing gives $x + 2$ with remainder 3. So it is **$y = x + 2$**.
:::

:::problems
q: Where is the hole in $y = \dfrac{x(x - 5)}{x - 5}$?
answer: What is left is $y = x$: **$(5, 5)$**.

q: Where is the hole in $y = \dfrac{x^2 - 1}{x + 1}$?
answer: What is left is $x - 1$: **$(-1, -2)$**.

q: Hole or wall at $x = 4$: $y = \dfrac{x + 1}{x - 4}$?
answer: Nothing cancels: **a wall**.

q: Hole or wall at $x = 1$: $y = \dfrac{x - 1}{(x - 1)^2}$?
answer: One factor cancels but one is left on the bottom: **a wall**.

q: Where is the hole in $y = \dfrac{x^2 + 5x + 6}{x^2 - 4}$?
answer: $x + 2$ cancels, leaving $\dfrac{x + 3}{x - 2}$: **$\left(-2, -\tfrac{1}{4}\right)$**.

q: Where is the wall of that same graph?
answer: **$x = 2$**

q: Does $y = \dfrac{x^3}{x^2 + 1}$ have a slanted asymptote?
answer: The top is one degree higher. **Yes.** Dividing gives $y = x$.

q: Does $y = \dfrac{x^4}{x^2 + 1}$ have one?
answer: The top is two degrees higher. **No.**

q: Find the slanted asymptote of $y = \dfrac{2x^2 - 3}{x}$.
answer: $2x - \dfrac{3}{x}$: **$y = 2x$**.

q: Find the slanted asymptote of $y = \dfrac{x^2}{x - 3}$.
answer: The quotient is $x + 3$, with remainder 9: **$y = x + 3$**.

q: Does $y = \dfrac{3x + 1}{x - 2}$ have a level or a slanted asymptote?
answer: The degrees are equal: **level**, $y = 3$.

q: A small factory's cost per chair is $y = \dfrac{x^2 + 400}{x}$ dollars for $x$ chairs. What does the cost follow when $x$ is very large?
answer: $x + \dfrac{400}{x}$: it follows **$y = x$**.

q: Write a rule whose graph is the line $y = x + 1$ with a hole at $x = 4$.
answer: Multiply the top and bottom by $x - 4$: **$y = \dfrac{(x + 1)(x - 4)}{x - 4}$**.
:::
