---
id: alg-synthetic
title: Synthetic division
prereqs: [alg-divide]
big: For a divisor x minus a number, a short row of coefficients does the division.
recap: For a divisor x minus a number, a short row of coefficients does the division. Each multiply and add accounts for the next subtraction in long division. Include zeros for missing powers. The last entry is the remainder.
check:
  q: Use synthetic division by x − 2 on x² + 3x − 7. Find the remainder.
  options: ["5", "-7", "3"]
  answer: 2
  why: Bring down 1. Add 2 to 3 for 5. Multiply by 2 and add -7. That gives **3**.
---

## Unit 9 · Higher polynomials and rational expressions

Divide x² − 5x + 6 by x − 2. Start with 1, −5, 6. Bring down 1. Multiply by 2 and add to −5 to get −3. Repeat to get 0.

## How it works

{{alg-synthetic|Synthetic division}} — Each multiply and add accounts for the next subtraction in long division. Include zeros for missing powers. The last entry is the remainder.

:::example
title: Use synthetic division by x − 2 on x² + 1x − 2. Find the remainder.

1. Bring down 1. Add 2 to 1 for 3. Multiply by 2 and add -2.
   why: Each multiply and add accounts for the next subtraction in long division. Include zeros for missing powers. The last entry is the remainder.
   uses: [alg-divide]

2. **4**
   why: For a divisor x minus a number, a short row of coefficients does the division.
   uses: []
:::

:::practice
q: Use synthetic division by x − 3 on x² + 1x − 10. Find the remainder.
answer: Bring down 1. Add 3 to 1 for 4. Multiply by 3 and add -10. **2**
:::

:::problems
q: Use synthetic division by x − 1 on x² + 1x + 1. Find the remainder.
answer: Bring down 1. Add 1 to 1 for 2. Multiply by 1 and add 1. **3**

q: Use synthetic division by x − 1 on x² + 2x + 1. Find the remainder.
answer: Bring down 1. Add 1 to 2 for 3. Multiply by 1 and add 1. **4**

q: Use synthetic division by x − 2 on x² + 2x − 3. Find the remainder.
answer: Bring down 1. Add 2 to 2 for 4. Multiply by 2 and add -3. **5**

q: Use synthetic division by x − 3 on x² + 2x − 13. Find the remainder.
answer: Bring down 1. Add 3 to 2 for 5. Multiply by 3 and add -13. **2**

q: Use synthetic division by x − 2 on x² + 4x − 7. Find the remainder.
answer: Bring down 1. Add 2 to 4 for 6. Multiply by 2 and add -7. **5**

q: Use synthetic division by x − 4 on x² + 3x − 25. Find the remainder.
answer: Bring down 1. Add 4 to 3 for 7. Multiply by 4 and add -25. **3**

q: Use synthetic division by x − 3 on x² + 5x − 19. Find the remainder.
answer: Bring down 1. Add 3 to 5 for 8. Multiply by 3 and add -19. **5**

q: Use synthetic division by x − 4 on x² + 5x − 29. Find the remainder.
answer: Bring down 1. Add 4 to 5 for 9. Multiply by 4 and add -29. **7**

q: Use synthetic division by x − 7 on x² + 3x − 66. Find the remainder.
answer: Bring down 1. Add 7 to 3 for 10. Multiply by 7 and add -66. **4**

q: Use synthetic division by x − 5 on x² + 6x − 49. Find the remainder.
answer: Bring down 1. Add 5 to 6 for 11. Multiply by 5 and add -49. **6**

q: Use synthetic division by x − 7 on x² + 5x − 79. Find the remainder.
answer: Bring down 1. Add 7 to 5 for 12. Multiply by 7 and add -79. **5**

q: Use synthetic division by x − 8 on x² + 7x − 114. Find the remainder.
answer: Bring down 1. Add 8 to 7 for 15. Multiply by 8 and add -114. **6**

q: Divide x³ − 8 by x − 2.
answer: Start with 1, 0, 0, −8. Bring down 1 and use 2 to get 2, 4, 0. The quotient is **x² + 2x + 4**.
:::
