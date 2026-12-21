---
id: alg-det
title: Determinants and two-variable systems
prereqs: [alg-matrix, alg-eliminate]
big: A two-by-two determinant tests whether the rows give independent directions.
recap: A two-by-two determinant tests whether the rows give independent directions. Multiply the main diagonal and subtract the other product. This number is the coefficient left by cross-multiplying to eliminate a variable. A nonzero result gives one solution.
check:
  q: Find the determinant of rows [5, 2] and [1, 3].
  options: ["13", "17", "-13"]
  answer: 0
  why: Subtract 2 × 1 from 5 × 3. That gives **13**.
---

## Unit 13 · Matrices and counting

Two proportional equations give no unique crossing. For rows [1, 2] and [3, 6] the diagonal products both equal 6. Their difference is zero.

## How it works

{{alg-det|Determinants and two-variable systems}} — Multiply the main diagonal and subtract the other {{vocab-product|product}}. This number is the {{vocab-coefficient|coefficient}} left by cross-multiplying to eliminate a {{vocab-variable|variable}}. A nonzero result gives one solution.

:::example
title: Find the determinant of rows [3, 2] and [1, 4].

1. Subtract 2 × 1 from 3 × 4.
   why: Multiply the main diagonal and subtract the other product. This number is the coefficient left by cross-multiplying to eliminate a variable. A nonzero result gives one solution.
   uses: [alg-matrix, alg-eliminate]

2. **10**
   why: A two-by-two determinant tests whether the rows give independent directions.
   uses: []
:::

:::practice
q: Find the determinant of rows [4, 3] and [1, 2].
answer: Subtract 3 × 1 from 4 × 2. **5**
:::

:::problems
q: Find the determinant of rows [2, 1] and [1, 3].
answer: Subtract 1 × 1 from 2 × 3. **5**

q: Find the determinant of rows [3, 1] and [1, 4].
answer: Subtract 1 × 1 from 3 × 4. **11**

q: Find the determinant of rows [4, 2] and [1, 5].
answer: Subtract 2 × 1 from 4 × 5. **18**

q: Find the determinant of rows [5, 3] and [1, 2].
answer: Subtract 3 × 1 from 5 × 2. **7**

q: Find the determinant of rows [6, 2] and [1, 5].
answer: Subtract 2 × 1 from 6 × 5. **28**

q: Find the determinant of rows [7, 4] and [1, 3].
answer: Subtract 4 × 1 from 7 × 3. **17**

q: Find the determinant of rows [8, 3] and [1, 5].
answer: Subtract 3 × 1 from 8 × 5. **37**

q: Find the determinant of rows [9, 4] and [1, 7].
answer: Subtract 4 × 1 from 9 × 7. **59**

q: Find the determinant of rows [10, 7] and [1, 4].
answer: Subtract 7 × 1 from 10 × 4. **33**

q: Find the determinant of rows [11, 5] and [1, 6].
answer: Subtract 5 × 1 from 11 × 6. **61**

q: Find the determinant of rows [12, 7] and [1, 5].
answer: Subtract 7 × 1 from 12 × 5. **53**

q: Find the determinant of rows [15, 8] and [1, 6].
answer: Subtract 8 × 1 from 15 × 6. **82**

q: Do rows [2, 6] and [1, 3] determine a unique solution?
answer: Compute 6 − 6 = 0. The rows are proportional, so **no**.
:::
