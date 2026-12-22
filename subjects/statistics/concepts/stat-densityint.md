---
id: stat-densityint
title: (calc) Density curves as integrals
prereqs: [stat-density, calculus:definite-integral]
big: ""The area under the curve from a to b" is a definite integral. Now you can write it down."
recap: "For a density *f*, the chance that X is between *a* and *b* is $\int_a^b f(x)\,dx$. The integral over all values is 1. The expected value is $\int x f(x)\,dx$: the sum Σ x·P(X = x), with the bars made infinitely thin."
check:
  q: X has density f. What does the integral of f from 2 to 5 give you?
  options: ["The average of X between 2 and 5", "The height of the curve at 5", "The chance that X is between 2 and 5", "Always 1"]
  answer: 2
  why: The integral is the area over that range, and area is probability. It is 1 only when the range covers every possible value.
---

**This page uses calculus.** You can skip it and lose nothing later. If you know definite integrals, it ties the two subjects together.

## The same picture, a new notation

A density curve gives probability as area. A definite integral *is* the area under a curve. So:

$$P(a \le X \le b) = \int_a^b f(x)\,dx$$

The two rules for a density become:

$$f(x) \ge 0 \qquad \text{and} \qquad \int_{\text{all } x} f(x)\,dx = 1$$

Read $f(x)\,dx$ as a thin strip: the height times a tiny width. It is the tiny chance of landing in that strip. The integral adds up all the strips.

This also explains why one exact value has chance 0. It is $\int_a^a f(x)\,dx$, and a region with no width has no area.

## Finding a missing constant

Many densities come with an unknown number in front. The total area pins it down.

Say $f(x) = kx$ for $x$ from 0 to 4. The region is a triangle with base 4 and height $4k$.

$$\int_0^4 kx\,dx = \tfrac12 \cdot 4 \cdot 4k = 8k = 1 \quad\Rightarrow\quad k = \tfrac18$$

## The expected value

For a list of values, E(X) adds up value × chance. For a curve, the chance of a thin strip is $f(x)\,dx$. So the sum turns into an integral:

$$E(X) = \int_{\text{all } x} x\,f(x)\,dx$$

It is still the long-run average, and still the balance point of the shape.

## The variance

In the same way:

$$\mathrm{Var}(X) = \int_{\text{all } x} (x-\mu)^2 f(x)\,dx$$

Every formula you had with Σ and P(X = x) has a twin with ∫ and $f(x)\,dx$.

:::example
title: A bus comes at a random moment in the next 10 minutes. Its density is f(x) = 1/10 from 0 to 10. Find P(3 ≤ X ≤ 5) and E(X) with integrals.

1. $P(3 \le X \le 5) = \int_3^5 \tfrac{1}{10}\,dx$
   why: Probability is the area over the range you ask about.
   uses: [stat-density]

2. The region is a rectangle, 2 wide and 1/10 high, so the answer is **0.2**.
   why: The integral of a constant is width times height.
   uses: [calculus:definite-integral]

3. $E(X) = \int_0^{10} x \cdot \tfrac{1}{10}\,dx$
   why: Weight each value x by its density.
   uses: [stat-density]

4. The region under $y = x/10$ from 0 to 10 is a triangle with base 10 and height 1, so $E(X) = \tfrac12 \cdot 10 \cdot 1 =$ **5 minutes**.
   why: The average wait is halfway along, as the symmetry of the flat curve suggests.
   uses: [calculus:definite-integral]
:::

:::practice
q: f(x) = x/8 for x from 0 to 4. Find P(X ≤ 2).
answer: $\int_0^2 \tfrac{x}{8}\,dx$ is a triangle with base 2 and height 2/8 = 1/4. ½ × 2 × ¼ = **1/4**.
:::

:::problems
q: Write "the chance that X is more than 1 but at most 6" as an integral of its density f.
answer: $\int_1^6 f(x)\,dx$. Including or leaving out an endpoint changes nothing.

q: f(x) = k for x from 0 to 20. Find k.
answer: A rectangle: 20k = 1, so **k = 1/20**.

q: The integral of f from 0 to 3 is 0.35, and X is never negative. Find P(X > 3).
answer: The whole area is 1. 1 − 0.35 = **0.65**.

q: The integral of f from 0 to 5 is 0.8, and from 0 to 2 it is 0.3. Find P(2 ≤ X ≤ 5).
answer: Areas over touching ranges add, so subtract: 0.8 − 0.3 = **0.5**.

q: f(x) = kx for x from 0 to 6. Find k.
answer: ½ × 6 × 6k = 18k = 1, so **k = 1/18**.

q: With that f, find P(X ≥ 3).
answer: P(X ≤ 3) = ½ × 3 × 3/18 = 1/4. So P(X ≥ 3) = **3/4**.

q: f(x) = 1/6 for x from 0 to 6. Find E(X) with an integral.
answer: $\int_0^6 \tfrac{x}{6}\,dx$ is a triangle with base 6 and height 1. ½ × 6 × 1 = **3**.

q: A classmate finds that the integral of a density over all values is 1.2. What does that tell you?
answer: **It is not a density**, or there is a mistake. The total chance must be exactly 1.

q: Explain in one sentence why f(x) can be larger than 1 but the integral of f over any range cannot.
answer: f(x) is a height, and the integral is an area that is **part of a total area of 1**.
:::
