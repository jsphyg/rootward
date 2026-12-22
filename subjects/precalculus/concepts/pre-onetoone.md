---
id: pre-onetoone
title: One-to-one functions
prereqs: [algebra:alg-inverse]
big: A function can be run backwards only if no two inputs share an output.
recap: A function is one-to-one if different inputs always give different outputs. Any horizontal line then crosses its graph at most once. Only one-to-one functions have an inverse. If a function is not one-to-one, you can keep just a part of its domain that is.
check:
  q: Which function is not one-to-one?
  options: ["$f(x) = x^3$", "$f(x) = x^2$", "$f(x) = 2x + 1$", "$f(x) = 2^x$"]
  answer: 1
  why: $x^2$ gives 9 for both 3 and $-3$. So from the output 9 you cannot tell which input was used. The other three never repeat an output.
---

## Running a machine backwards

A friend squares a number and tells you the answer is 25. What was the number?

You cannot be sure. It was 5 or $-5$. The squaring machine sends two different inputs to the same output, so there is no way to run it backwards.

Now the friend *doubles* a number and gets 26. The number was 13. No doubt at all.

Doubling is {{one-to-one|one-to-one}}: different inputs always give different outputs. Squaring is not.

## The horizontal line test

Sharing an output means having two points at the same height. So slide a level line up and down the graph.

:::widget graph
title: How many inputs give this height?
x: -4 4
y: -5 9
fn: x^2 ; cv
fn: x^3 / 6 ; tan
s: a | Height of the line | -4 | 8 | 0.5 | 4
seg: -4, a, 4, a ; sec
dot: sqrt(a), a
dot: 0 - sqrt(a), a
read: Height <b>{a}</b>: x² = {a} is true at ±{sqrt(a)}. (No value means no crossing.)
caption: The level line meets the parabola twice, so x² is not one-to-one. It meets the green dashed curve, ⅙x³, exactly once at every height.
:::

- If some level line crosses the graph **more than once**, the function is not one-to-one.
- If every level line crosses **at most once**, it is.

The vertical line test asks a different question. It asks whether a graph is a function at all. The horizontal line test asks whether the function can be *undone*.

## Fixing a function by cutting it

Squaring can be repaired. Use only the inputs that are 0 or more. On that half, no output repeats. Now it has an inverse: the square root.

This is called {{restrict|restricting the domain}}. It explains something you may have wondered about. $\sqrt{25}$ is 5 and not $\pm 5$, because the square root undoes only the right half of $x^2$.

You could have kept the left half. People agreed on the right half so that everyone gets the same answer.

**Why this matters for trigonometry.** Sine and cosine repeat forever, so they fail the horizontal line test badly. To undo them, you must first cut out one piece. That is how the buttons $\sin^{-1}$ and $\cos^{-1}$ on a calculator were made.

## A quick shortcut

A function that is always increasing, or always decreasing, is one-to-one. It never comes back to a height it has left.

:::example
title: Cut $f(x) = (x - 2)^2 + 1$ so that it is one-to-one, then find its inverse.

1. The parabola turns at $x = 2$. Keep only $x \ge 2$.
   why: On the right of the turning point the function only increases, so no height repeats.
   uses: []

2. Write $y = (x - 2)^2 + 1$ and swap the letters: $x = (y - 2)^2 + 1$.
   why: The inverse trades inputs and outputs.
   uses: [algebra:alg-inverse]

3. Solve for $y$: $x - 1 = (y - 2)^2$, so $y - 2 = \sqrt{x - 1}$.
   why: Take the positive root, because we kept $y \ge 2$. That makes $y - 2$ zero or more.
   uses: []

4. The inverse is **$f^{-1}(x) = \sqrt{x - 1} + 2$**, for $x \ge 1$.
   why: The old outputs were 1 or more, so they are the new inputs.
   uses: []

5. Check with a number: $f(5) = 10$ and $f^{-1}(10) = \sqrt{9} + 2 = 5$. It goes back.
   why: The inverse must return the input you began with.
   uses: [algebra:alg-inverse]
:::

:::practice
q: Is $f(x) = |x|$ one-to-one? If not, cut it so that it is.
answer: **No.** $|3| = |-3|$. Keep **$x \ge 0$**, for example. There the function is $x$ itself, which never repeats.
:::

:::problems
q: Is $f(x) = 5x - 2$ one-to-one?
answer: **Yes.** It always increases.

q: Is $f(x) = 7$ one-to-one?
answer: **No.** Every input gives 7.

q: Is $f(x) = x^4$ one-to-one?
answer: **No.** $1^4 = (-1)^4 = 1$.

q: Is $f(x) = x^3 + 2$ one-to-one?
answer: **Yes.** It always increases.

q: Is $f(x) = \dfrac{1}{x}$ one-to-one?
answer: **Yes.** If $\frac{1}{a} = \frac{1}{b}$, then $a = b$.

q: The function has points $(1, 4)$, $(2, 7)$, $(3, 4)$. Is it one-to-one?
answer: **No.** The output 4 appears twice.

q: $f$ is one-to-one and $f(6) = 11$. What is $f^{-1}(11)$?
answer: **6**

q: Cut $f(x) = (x + 3)^2$ so that it is one-to-one and find the inverse.
answer: It turns at $x = -3$. Keep $x \ge -3$. Then $x + 3 = \sqrt{y}$, so the inverse is **$\sqrt{x} - 3$**.

q: Find the inverse of $f(x) = x^2 - 5$ for $x \ge 0$.
answer: $y + 5 = x^2$, so the inverse is **$\sqrt{x + 5}$**.

q: Find the inverse of $f(x) = x^2 - 5$ for $x \le 0$.
answer: Now $x$ is the negative root. The inverse is **$-\sqrt{x + 5}$**.

q: Find the inverse of $f(x) = \dfrac{2}{x - 1}$.
answer: Swap: $x = \dfrac{2}{y - 1}$. Then $y - 1 = \dfrac{2}{x}$, so the inverse is **$\dfrac{2}{x} + 1$**.

q: A vending machine gives a snack for each code. Two codes give chips. Someone tells you they got chips. Can you tell which code they pressed? What is the word for this?
answer: **No.** Two inputs share an output, so the machine is **not one-to-one**.
:::
