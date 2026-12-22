---
id: pre-partial
title: Partial fractions
prereqs: [algebra:alg-ratsum, algebra:alg-eliminate]
big: A complicated fraction can be split back into the simple fractions it was made from.
recap: Factor the bottom. Write one simple fraction with an unknown top for each factor. Multiply everything by the whole bottom, then put in the values of $x$ that make a factor zero. Each one gives you one unknown at once.
check:
  q: Which split of $\dfrac{5}{x(x + 5)}$ is right?
  options: ["$\dfrac{1}{x} - \dfrac{1}{x + 5}$", "$\dfrac{1}{x} + \dfrac{1}{x + 5}$", "$\dfrac{5}{x} + \dfrac{5}{x + 5}$", "$\dfrac{5}{x} - \dfrac{1}{x + 5}$"]
  answer: 0
  why: Put it back together: (x + 5 − x) over x(x + 5) is 5 over x(x + 5). It matches. With a plus sign, the top would be 2x + 5.
---

## Unmixing

You know how to add fractions:

$$\frac{2}{x - 1} + \frac{3}{x + 2} = \frac{5x + 1}{(x - 1)(x + 2)}$$

Now run it backwards. Someone gives you the right-hand side. Can you find the two pieces?

It is like tasting a soup and working out what went in. The pieces are easier to work with than the mixture. In calculus, you can find the area under each piece right away, but not under the mixture.

## The method

Take $\dfrac{5x + 1}{(x - 1)(x + 2)}$.

**Step 1.** One unknown for each factor:

$$\frac{5x + 1}{(x - 1)(x + 2)} = \frac{A}{x - 1} + \frac{B}{x + 2}$$

**Step 2.** Multiply both sides by the whole bottom:

$$5x + 1 = A(x + 2) + B(x - 1)$$

**Step 3.** This must hold for *every* $x$. So choose easy ones.

- $x = 1$ makes the $B$ part vanish: $6 = 3A$, so $A = 2$.
- $x = -2$ makes the $A$ part vanish: $-9 = -3B$, so $B = 3$.

Done. This is called {{pfrac|partial fractions}}.

## But $x = 1$ was forbidden!

True, the original fraction has no value at $x = 1$. But the equation in step 2 has no fractions left. Its two sides are the same polynomial. If they agree everywhere else, they agree at 1 as well.

## Three warnings

1. **The top must have a lower degree than the bottom.** If it does not, do the long division first and split the remainder.
2. **A repeated factor needs a fraction for each power.** For $(x - 1)^2$, use $\dfrac{A}{x - 1} + \dfrac{B}{(x - 1)^2}$.
3. **A quadratic that will not factor**, such as $x^2 + 1$, needs $Bx + C$ on top, not only a number.

:::example
title: Split $\dfrac{x + 7}{x^2 - x - 6}$ into partial fractions.

1. Factor: $x^2 - x - 6 = (x - 3)(x + 2)$.
   why: The factors on the bottom tell you the bottoms of the pieces.
   uses: []

2. $\dfrac{x + 7}{(x - 3)(x + 2)} = \dfrac{A}{x - 3} + \dfrac{B}{x + 2}$, so $x + 7 = A(x + 2) + B(x - 3)$.
   why: Multiply by the common bottom.
   uses: [algebra:alg-ratsum]

3. $x = 3$: $10 = 5A$, so $A = 2$.
   why: The $B$ part is multiplied by zero.
   uses: []

4. $x = -2$: $5 = -5B$, so $B = -1$.
   why: The $A$ part is multiplied by zero.
   uses: [algebra:alg-eliminate]

5. **$\dfrac{2}{x - 3} - \dfrac{1}{x + 2}$**.
   why: Check at $x = 0$: the original gives $-\frac{7}{6}$, and the pieces give $-\frac{2}{3} - \frac{1}{2} = -\frac{7}{6}$.
   uses: [algebra:alg-ratsum]
:::

:::practice
q: Split $\dfrac{4}{(x - 1)(x + 3)}$.
answer: $4 = A(x + 3) + B(x - 1)$. At 1: $A = 1$. At $-3$: $B = -1$. **$\dfrac{1}{x - 1} - \dfrac{1}{x + 3}$**.
:::

:::problems
q: Split $\dfrac{1}{x(x + 1)}$.
answer: **$\dfrac{1}{x} - \dfrac{1}{x + 1}$**

q: Split $\dfrac{3x}{(x - 1)(x + 2)}$.
answer: At 1: $3 = 3A$. At $-2$: $-6 = -3B$. **$\dfrac{1}{x - 1} + \dfrac{2}{x + 2}$**.

q: Split $\dfrac{2}{x^2 - 1}$.
answer: **$\dfrac{1}{x - 1} - \dfrac{1}{x + 1}$**

q: Split $\dfrac{7x - 1}{(x + 1)(x - 3)}$.
answer: At $-1$: $-8 = -4A$, so $A = 2$. At 3: $20 = 4B$, so $B = 5$. **$\dfrac{2}{x + 1} + \dfrac{5}{x - 3}$**.

q: Split $\dfrac{x + 4}{x^2 + 2x}$.
answer: $x + 4 = A(x + 2) + Bx$. At 0: $A = 2$. At $-2$: $2 = -2B$. **$\dfrac{2}{x} - \dfrac{1}{x + 2}$**.

q: Split $\dfrac{10}{(x - 5)(x + 5)}$.
answer: **$\dfrac{1}{x - 5} - \dfrac{1}{x + 5}$**

q: What must you do first with $\dfrac{x^2}{(x - 1)(x + 1)}$?
answer: The degrees are equal: **do the long division first**.

q: Finish it: $\dfrac{x^2}{x^2 - 1} = 1 + \dfrac{1}{x^2 - 1}$. Split the last part.
answer: $\dfrac{1}{x^2 - 1}$ splits into halves. In all: **$1 + \dfrac{1}{2(x - 1)} - \dfrac{1}{2(x + 1)}$**.

q: What form do you use for $\dfrac{3x + 1}{(x - 2)^2}$?
answer: One for each power: **$\dfrac{A}{x - 2} + \dfrac{B}{(x - 2)^2}$**.

q: Find $A$ and $B$ for that one.
answer: $3x + 1 = A(x - 2) + B$. At 2: $B = 7$. The $x$ terms give $A = 3$. **$A = 3$, $B = 7$**.

q: What form do you use for $\dfrac{x + 5}{x(x^2 + 4)}$?
answer: $x^2 + 4$ will not factor: **$\dfrac{A}{x} + \dfrac{Bx + C}{x^2 + 4}$**.

q: Add these using the split $\dfrac{1}{n(n + 1)} = \dfrac{1}{n} - \dfrac{1}{n + 1}$: $\dfrac{1}{1 \times 2} + \dfrac{1}{2 \times 3} + \dfrac{1}{3 \times 4} + \dfrac{1}{4 \times 5}$
answer: Almost everything cancels, leaving $1 - \dfrac{1}{5} =$ **$\dfrac{4}{5}$**.
:::
