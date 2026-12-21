---
id: alg-disc
title: The discriminant
prereqs: [alg-qformula]
big: The sign under the square root tells how many distinct real roots there are.
recap: The sign under the square root tells how many distinct real roots there are. The discriminant is b² − 4ac. Positive gives two real roots. Zero makes the two choices coincide. Negative gives a pair of nonreal roots.
check:
  q: Count distinct real roots of x² + 10x + 26 = 0.
  options: ["1", "2", "0"]
  answer: 2
  why: Compute 100 − 104 = -4. Use its sign. That gives **0**.
---

## Unit 8 · Quadratics and complex numbers

A parabola may cross the axis twice, touch it once or miss it. These are the three cases of the {{vocab-quadratic|quadratic}} formula.

## How it works

{{alg-disc|The discriminant}} — The {{vocab-discriminant|discriminant}} is b² − 4ac. Positive gives two {{vocab-real|real}} roots. Zero makes the two choices coincide. Negative gives a pair of nonreal roots.

:::example
title: Count distinct real roots of x² + 6x + 8 = 0.

1. Compute 36 − 32 = 4. Use its sign.
   why: The discriminant is b² − 4ac. Positive gives two real roots. Zero makes the two choices coincide. Negative gives a pair of nonreal roots.
   uses: [alg-qformula]

2. **2**
   why: The sign under the square root tells how many distinct real roots there are.
   uses: []
:::

:::practice
q: Count distinct real roots of x² + 8x + 16 = 0.
answer: Compute 64 − 64 = 0. Use its sign. **1**
:::

:::problems
q: Count distinct real roots of x² + 4x + 3 = 0.
answer: Compute 16 − 12 = 4. Use its sign. **2**

q: Count distinct real roots of x² + 6x + 9 = 0.
answer: Compute 36 − 36 = 0. Use its sign. **1**

q: Count distinct real roots of x² + 8x + 17 = 0.
answer: Compute 64 − 68 = -4. Use its sign. **0**

q: Count distinct real roots of x² + 10x + 24 = 0.
answer: Compute 100 − 96 = 4. Use its sign. **2**

q: Count distinct real roots of x² + 12x + 36 = 0.
answer: Compute 144 − 144 = 0. Use its sign. **1**

q: Count distinct real roots of x² + 14x + 50 = 0.
answer: Compute 196 − 200 = -4. Use its sign. **0**

q: Count distinct real roots of x² + 16x + 63 = 0.
answer: Compute 256 − 252 = 4. Use its sign. **2**

q: Count distinct real roots of x² + 18x + 81 = 0.
answer: Compute 324 − 324 = 0. Use its sign. **1**

q: Count distinct real roots of x² + 20x + 101 = 0.
answer: Compute 400 − 404 = -4. Use its sign. **0**

q: Count distinct real roots of x² + 22x + 120 = 0.
answer: Compute 484 − 480 = 4. Use its sign. **2**

q: Count distinct real roots of x² + 24x + 144 = 0.
answer: Compute 576 − 576 = 0. Use its sign. **1**

q: Count distinct real roots of x² + 30x + 226 = 0.
answer: Compute 900 − 904 = -4. Use its sign. **0**

q: Find k so x² − 8x + k has a repeated root.
answer: Set 64 − 4k = 0 and solve for **k = 16**.
:::
