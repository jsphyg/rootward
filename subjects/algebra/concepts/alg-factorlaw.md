---
id: alg-factorlaw
title: Remainder and factor theorems
prereqs: [alg-divide, alg-function, alg-zero]
big: Plugging a number into a polynomial gives the remainder after dividing by the matching linear factor.
recap: Plugging a number into a polynomial gives the remainder after dividing by the matching linear factor. In P(x) = (x − r)Q(x) + R, substituting r leaves R. A zero result means x − r divides exactly, so it is a factor.
check:
  q: Find the remainder when x² − 2x + 3 is divided by x − 5.
  options: ["3", "18", "38"]
  answer: 1
  why: Evaluate at 5. This gives 25 − 10 + 3. That gives **18**.
---

## Unit 9 · Higher polynomials and rational expressions

For P(x) = (x − 3)(x + 7) + 2, putting in 3 kills the entire {{vocab-product|product}}. Only 2 remains.

## How it works

{{alg-factorlaw|Remainder and factor theorems}} — In P(x) = (x − r)Q(x) + R, substituting r leaves R. A zero result means x − r divides exactly, so it is a {{vocab-factor|factor}}.

:::example
title: Find the remainder when x² − 2x + 4 is divided by x − 3.

1. Evaluate at 3. This gives 9 − 6 + 4.
   why: In P(x) = (x − r)Q(x) + R, substituting r leaves R. A zero result means x − r divides exactly, so it is a factor.
   uses: [alg-divide, alg-function, alg-zero]

2. **7**
   why: Plugging a number into a polynomial gives the remainder after dividing by the matching linear factor.
   uses: []
:::

:::practice
q: Find the remainder when x² − 3x + 2 is divided by x − 4.
answer: Evaluate at 4. This gives 16 − 12 + 2. **6**
:::

:::problems
q: Find the remainder when x² − 1x + 3 is divided by x − 2.
answer: Evaluate at 2. This gives 4 − 2 + 3. **5**

q: Find the remainder when x² − 1x + 4 is divided by x − 3.
answer: Evaluate at 3. This gives 9 − 3 + 4. **10**

q: Find the remainder when x² − 2x + 5 is divided by x − 4.
answer: Evaluate at 4. This gives 16 − 8 + 5. **13**

q: Find the remainder when x² − 3x + 2 is divided by x − 5.
answer: Evaluate at 5. This gives 25 − 15 + 2. **12**

q: Find the remainder when x² − 2x + 5 is divided by x − 6.
answer: Evaluate at 6. This gives 36 − 12 + 5. **29**

q: Find the remainder when x² − 4x + 3 is divided by x − 7.
answer: Evaluate at 7. This gives 49 − 28 + 3. **24**

q: Find the remainder when x² − 3x + 5 is divided by x − 8.
answer: Evaluate at 8. This gives 64 − 24 + 5. **45**

q: Find the remainder when x² − 4x + 7 is divided by x − 9.
answer: Evaluate at 9. This gives 81 − 36 + 7. **52**

q: Find the remainder when x² − 7x + 4 is divided by x − 10.
answer: Evaluate at 10. This gives 100 − 70 + 4. **34**

q: Find the remainder when x² − 5x + 6 is divided by x − 11.
answer: Evaluate at 11. This gives 121 − 55 + 6. **72**

q: Find the remainder when x² − 7x + 5 is divided by x − 12.
answer: Evaluate at 12. This gives 144 − 84 + 5. **65**

q: Find the remainder when x² − 8x + 6 is divided by x − 15.
answer: Evaluate at 15. This gives 225 − 120 + 6. **111**

q: Is x + 2 a factor of x³ + 8?
answer: Substitute −2 for a remainder of 0. **Yes**.
:::
