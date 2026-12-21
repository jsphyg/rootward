---
id: alg-qformula
title: Quadratic formula
prereqs: [alg-complete, alg-simpleroot]
big: A single rule solves every quadratic once you know its three coefficients.
recap: A single rule solves every quadratic once you know its three coefficients. Take both square root choices and subtract b/(2a). The result is $x=\frac{-b\pm\sqrt{b²-4ac}}{2a}$. The whole numerator shares the denominator.
check:
  q: Use the formula for x² − 7x + 10 = 0.
  options: ["4 and 10", "2 and 5", "−5 and −2"]
  answer: 1
  why: Here b is −7. The expression under the root is 49 − 40 = 9. Compute (7 ± 3)/2. That gives **2 and 5**.
---

## Unit 8 · Quadratics and complex numbers

For ax² + bx + c = 0 with a nonzero, divide by a and complete the square. This gives (x + b/(2a))² = (b² − 4ac)/(4a²).

## How it works

{{alg-qformula|Quadratic formula}} — Take both square root choices and subtract b/(2a). The result is $x=\frac{-b\pm\sqrt{b²-4ac}}{2a}$. The whole {{vocab-numerator|numerator}} shares the {{vocab-denominator|denominator}}.

:::example
title: Use the formula for x² − 5x + 6 = 0.

1. Here b is −5. The expression under the root is 25 − 24 = 1. Compute (5 ± 1)/2.
   why: Take both square root choices and subtract b/(2a). The result is $x=\frac{-b\pm\sqrt{b²-4ac}}{2a}$. The whole numerator shares the denominator.
   uses: [alg-complete, alg-simpleroot]

2. **2 and 3**
   why: A single rule solves every quadratic once you know its three coefficients.
   uses: []
:::

:::practice
q: Use the formula for x² − 7x + 12 = 0.
answer: Here b is −7. The expression under the root is 49 − 48 = 1. Compute (7 ± 1)/2. **3 and 4**
:::

:::problems
q: Use the formula for x² − 3x + 2 = 0.
answer: Here b is −3. The expression under the root is 9 − 8 = 1. Compute (3 ± 1)/2. **1 and 2**

q: Use the formula for x² − 4x + 3 = 0.
answer: Here b is −4. The expression under the root is 16 − 12 = 4. Compute (4 ± 2)/2. **1 and 3**

q: Use the formula for x² − 6x + 8 = 0.
answer: Here b is −6. The expression under the root is 36 − 32 = 4. Compute (6 ± 2)/2. **2 and 4**

q: Use the formula for x² − 8x + 15 = 0.
answer: Here b is −8. The expression under the root is 64 − 60 = 4. Compute (8 ± 2)/2. **3 and 5**

q: Use the formula for x² − 8x + 12 = 0.
answer: Here b is −8. The expression under the root is 64 − 48 = 16. Compute (8 ± 4)/2. **2 and 6**

q: Use the formula for x² − 11x + 28 = 0.
answer: Here b is −11. The expression under the root is 121 − 112 = 9. Compute (11 ± 3)/2. **4 and 7**

q: Use the formula for x² − 11x + 24 = 0.
answer: Here b is −11. The expression under the root is 121 − 96 = 25. Compute (11 ± 5)/2. **3 and 8**

q: Use the formula for x² − 13x + 36 = 0.
answer: Here b is −13. The expression under the root is 169 − 144 = 25. Compute (13 ± 5)/2. **4 and 9**

q: Use the formula for x² − 17x + 70 = 0.
answer: Here b is −17. The expression under the root is 289 − 280 = 9. Compute (17 ± 3)/2. **7 and 10**

q: Use the formula for x² − 16x + 55 = 0.
answer: Here b is −16. The expression under the root is 256 − 220 = 36. Compute (16 ± 6)/2. **5 and 11**

q: Use the formula for x² − 19x + 84 = 0.
answer: Here b is −19. The expression under the root is 361 − 336 = 25. Compute (19 ± 5)/2. **7 and 12**

q: Use the formula for x² − 23x + 120 = 0.
answer: Here b is −23. The expression under the root is 529 − 480 = 49. Compute (23 ± 7)/2. **8 and 15**

q: Solve 2x² + 3x − 1 = 0.
answer: The discriminant is 9 + 8 = 17. Divide the full numerator by 4 for **(−3 ± √17)/4**.
:::
