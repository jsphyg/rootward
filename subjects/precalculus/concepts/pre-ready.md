---
id: pre-ready
title: Are you ready for calculus?
prereqs: [pre-instant, pre-ideq, pre-ln]
big: Calculus is two questions about curves, and you already have the tools for both.
recap: Calculus asks how steep a curve is at a point, and how much area is under it. Both answers are limits. Most mistakes in calculus are really slips in algebra or trigonometry. This page checks the skills you will use every day, and shows where to go back if one is shaky.
check:
  q: What are the two big questions of calculus?
  options: ["How to solve quadratics, and how to factor", "What $x$ is, and what $y$ is", "How steep is a curve at a point, and how much area is under it", "How to draw circles, and how to draw lines"]
  answer: 2
  why: The first leads to the derivative and the second to the integral. Both are found by letting something shrink to zero and seeing where the answer is heading.
---

## The whole of calculus on one page

You have met both of its questions.

| Question | First try | Then | Name |
|---|---|---|---|
| How steep is a curve here? | slope between two points | let the step shrink to 0 | derivative |
| How much is under the curve? | add up rectangles | let the width shrink to 0 | integral |

Both use the same trick. Do something rough. Make it finer. See where it is heading.

The great surprise of calculus is that the two questions undo each other, as adding and taking away do. That is waiting for you there.

## What it asks of you

Calculus has only a few new ideas. What trips people up is the old material, because each problem uses so much of it. Here is an honest list. If a line gives you trouble, follow its link before you go on.

**Functions**

- Break $\sqrt{x^2 + 1}$ into an inside and an outside: [[algebra:alg-compose|Composition of functions]].
- Simplify a difference quotient: [[pre-diffq|The difference quotient]].

**Trigonometry**

- Know the sine and cosine of $0, \tfrac{\pi}{6}, \tfrac{\pi}{4}, \tfrac{\pi}{3}$ and $\tfrac{\pi}{2}$ without a calculator: [[pre-exact|Exact values all the way around]].
- Solve $2\sin x = 1$ and find *all* the answers: [[pre-basiceq|Solving sin x = a]].

**Exponentials and logs**

- Solve $5e^{2t} = 30$: [[pre-ln|Growth questions with e and ln]].

**The new ideas**

- Say what a limit is in your own words: [[pre-near|Getting close: the idea of a limit]].

## Three habits that save points

1. **Use radians.** Always, unless a problem says degrees.
2. **Keep the brackets.** $-(x + h)^2$ is not $-x^2 + h^2$.
3. **Write each step on its own line.** You are looking for your own slips, and you cannot find what you did not write.

:::example
title: One problem that uses it all: for $f(x) = \sin x$, find the slope of the graph at $x = 0$.

1. The difference quotient at 0 is $\dfrac{\sin(0 + h) - \sin 0}{h} = \dfrac{\sin h}{h}$.
   why: Put $x = 0$ in, and use $\sin 0 = 0$.
   uses: [pre-diffq]

2. The slope is $\displaystyle\lim_{h \to 0} \frac{\sin h}{h}$.
   why: Slope at a point means letting the step shrink to 0.
   uses: [pre-instant]

3. That limit is 1.
   why: For a small angle in radians, the sine is almost the angle.
   uses: []

4. **The sine wave leaves the origin with slope 1**, at 45°.
   why: You have just found a derivative. It is the value of $\cos 0$, and that is no accident.
   uses: [pre-instant]
:::

:::practice
q: Find the slope of $f(x) = x^2 + 2x$ at $x = 1$ with the difference quotient.
answer: $f(1 + h) - f(1) = 4h + h^2$. Divide by $h$: $4 + h \to$ **4**.
:::

:::problems
q: If $f(x) = x^3$ and $g(x) = x - 4$, find $f(g(6))$.
answer: $g(6) = 2$ and $f(2) =$ **8**.

q: Write $\sqrt{4x + 1}$ as an outside function of an inside function.
answer: **Inside: $4x + 1$. Outside: the square root.**

q: Factor $x^3 - 9x$.
answer: **$x(x - 3)(x + 3)$**

q: Write $\dfrac{1}{\sqrt{x}}$ as a power of $x$.
answer: **$x^{-1/2}$**

q: Find $\sin\tfrac{\pi}{3}$ exactly.
answer: **$\tfrac{\sqrt{3}}{2}$**

q: Find $\cos\pi$.
answer: **$-1$**

q: Find $\tan\tfrac{\pi}{4}$.
answer: **1**

q: Solve $2\sin x - 1 = 0$ for $x$ from 0 to $2\pi$.
answer: $\sin x = \tfrac{1}{2}$: **$\tfrac{\pi}{6}$ and $\tfrac{5\pi}{6}$**.

q: Simplify $\dfrac{1 - \sin^2 x}{\cos x}$.
answer: The top is $\cos^2 x$: **$\cos x$**.

q: Solve $5e^{2t} = 30$.
answer: $e^{2t} = 6$, so $t = \dfrac{\ln 6}{2} \approx$ **0.896**.

q: Find $\ln(e^3)$.
answer: **3**

q: Find $\displaystyle\lim_{x \to 2} \frac{x^2 - 5x + 6}{x - 2}$.
answer: Cancel to get $x - 3$: **$-1$**.

q: What does $\dfrac{3x^2 + 1}{x^2 - 8}$ go to as $x$ grows?
answer: **3**

q: The line touching a curve at $(2, 5)$ has slope 3. Write its equation.
answer: $y - 5 = 3(x - 2)$: **$y = 3x - 1$**.

q: Estimate the area under $y = x^2$ from 0 to 2 with 2 rectangles and right ends.
answer: $1 + 4 =$ **5**.
:::
