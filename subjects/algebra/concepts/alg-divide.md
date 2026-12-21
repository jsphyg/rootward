---
id: alg-divide
title: Polynomial long division
prereqs: [alg-multiply]
big: Long division removes the highest power one step at a time.
recap: Long division removes the highest power one step at a time. Match leading terms, multiply back and subtract the whole product. Stop when the remainder has smaller degree than the divisor. The original equals divisor times quotient plus remainder.
check:
  q: Divide x² + 7x + 13 by x + 2. Give quotient and remainder.
  options: ["x + 5, remainder 3", "x + 2, remainder 3", "x + 5, remainder 0"]
  answer: 0
  why: Subtract x(x + 2) to leave 5x + 13. Subtract 5(x + 2). That gives **x + 5, remainder 3**.
---

## Unit 9 · Higher polynomials and rational expressions

Divide x² + 5x + 7 by x + 2. First take x copies of the divisor. Subtracting leaves 3x + 7. Three more copies leave 1.

## How it works

{{alg-divide|Polynomial long division}} — Match leading terms, multiply back and subtract the whole {{vocab-product|product}}. Stop when the remainder has smaller {{vocab-degree|degree}} than the divisor. The original equals divisor times quotient plus remainder.

:::example
title: Divide x² + 5x + 10 by x + 2. Give quotient and remainder.

1. Subtract x(x + 2) to leave 3x + 10. Subtract 3(x + 2).
   why: Match leading terms, multiply back and subtract the whole product. Stop when the remainder has smaller degree than the divisor. The original equals divisor times quotient plus remainder.
   uses: [alg-multiply]

2. **x + 3, remainder 4**
   why: Long division removes the highest power one step at a time.
   uses: []
:::

:::practice
q: Divide x² + 7x + 14 by x + 3. Give quotient and remainder.
answer: Subtract x(x + 3) to leave 4x + 14. Subtract 4(x + 3). **x + 4, remainder 2**
:::

:::problems
q: Divide x² + 3x + 5 by x + 1. Give quotient and remainder.
answer: Subtract x(x + 1) to leave 2x + 5. Subtract 2(x + 1). **x + 2, remainder 3**

q: Divide x² + 4x + 7 by x + 1. Give quotient and remainder.
answer: Subtract x(x + 1) to leave 3x + 7. Subtract 3(x + 1). **x + 3, remainder 4**

q: Divide x² + 6x + 13 by x + 2. Give quotient and remainder.
answer: Subtract x(x + 2) to leave 4x + 13. Subtract 4(x + 2). **x + 4, remainder 5**

q: Divide x² + 8x + 17 by x + 3. Give quotient and remainder.
answer: Subtract x(x + 3) to leave 5x + 17. Subtract 5(x + 3). **x + 5, remainder 2**

q: Divide x² + 8x + 17 by x + 2. Give quotient and remainder.
answer: Subtract x(x + 2) to leave 6x + 17. Subtract 6(x + 2). **x + 6, remainder 5**

q: Divide x² + 11x + 31 by x + 4. Give quotient and remainder.
answer: Subtract x(x + 4) to leave 7x + 31. Subtract 7(x + 4). **x + 7, remainder 3**

q: Divide x² + 11x + 29 by x + 3. Give quotient and remainder.
answer: Subtract x(x + 3) to leave 8x + 29. Subtract 8(x + 3). **x + 8, remainder 5**

q: Divide x² + 13x + 43 by x + 4. Give quotient and remainder.
answer: Subtract x(x + 4) to leave 9x + 43. Subtract 9(x + 4). **x + 9, remainder 7**

q: Divide x² + 17x + 74 by x + 7. Give quotient and remainder.
answer: Subtract x(x + 7) to leave 10x + 74. Subtract 10(x + 7). **x + 10, remainder 4**

q: Divide x² + 16x + 61 by x + 5. Give quotient and remainder.
answer: Subtract x(x + 5) to leave 11x + 61. Subtract 11(x + 5). **x + 11, remainder 6**

q: Divide x² + 19x + 89 by x + 7. Give quotient and remainder.
answer: Subtract x(x + 7) to leave 12x + 89. Subtract 12(x + 7). **x + 12, remainder 5**

q: Divide x² + 23x + 126 by x + 8. Give quotient and remainder.
answer: Subtract x(x + 8) to leave 15x + 126. Subtract 15(x + 8). **x + 15, remainder 6**

q: Divide x³ − 1 by x − 1.
answer: Subtract x², x and 1 multiples of the divisor in order to get **x² + x + 1 with remainder 0**.
:::
