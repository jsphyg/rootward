---
id: alg-binomial
title: Binomial theorem
prereqs: [alg-count, alg-powerpower, alg-multiply]
big: Counting choices gives the coefficients in a power of a two-term sum.
recap: Counting choices gives the coefficients in a power of a two-term sum. For a term containing k copies of the second addend, choose k of the factors. The remaining factors supply the first addend. These counts form Pascal’s triangle, with each interior entry equal to the sum of the two above.
check:
  q: Find the coefficient of x³ in (x + 1)⁵.
  options: ["10", "20", "5"]
  answer: 0
  why: Choose the two places that supply 1. Divide 5 × 4 by 2. That gives **10**.
---

## Unit 13 · Matrices and counting

Expand three copies of (x + 1). Picking a 1 in exactly one of the three copies gives three contributions to x². Picking two gives three contributions to x.

## How it works

{{alg-binomial|Binomial theorem}} — For a {{vocab-term|term}} containing k copies of the second addend, choose k of the factors. The remaining factors supply the first addend. These counts form Pascal’s triangle, with each interior entry equal to the sum of the two above.

:::example
title: Find the coefficient of x¹ in (x + 1)³.

1. Choose the two places that supply 1. Divide 3 × 2 by 2.
   why: For a term containing k copies of the second addend, choose k of the factors. The remaining factors supply the first addend. These counts form Pascal’s triangle, with each interior entry equal to the sum of the two above.
   uses: [alg-count, alg-powerpower, alg-multiply]

2. **3**
   why: Counting choices gives the coefficients in a power of a two-term sum.
   uses: []
:::

:::practice
q: Find the coefficient of x² in (x + 1)⁴.
answer: Choose the two places that supply 1. Divide 4 × 3 by 2. **6**
:::

:::problems
q: Find the coefficient of x⁰ in (x + 1)².
answer: Choose the two places that supply 1. Divide 2 × 1 by 2. **1**

q: Find the coefficient of x⁴ in (x + 1)⁶.
answer: Choose the two places that supply 1. Divide 6 × 5 by 2. **15**

q: Find the coefficient of x⁵ in (x + 1)⁷.
answer: Choose the two places that supply 1. Divide 7 × 6 by 2. **21**

q: Find the coefficient of x⁶ in (x + 1)⁸.
answer: Choose the two places that supply 1. Divide 8 × 7 by 2. **28**

q: Find the coefficient of x⁷ in (x + 1)⁹.
answer: Choose the two places that supply 1. Divide 9 × 8 by 2. **36**

q: Find the coefficient of x⁸ in (x + 1)¹⁰.
answer: Choose the two places that supply 1. Divide 10 × 9 by 2. **45**

q: Find the coefficient of x⁹ in (x + 1)¹¹.
answer: Choose the two places that supply 1. Divide 11 × 10 by 2. **55**

q: Find the coefficient of x¹⁰ in (x + 1)¹².
answer: Choose the two places that supply 1. Divide 12 × 11 by 2. **66**

q: Find the coefficient of x¹¹ in (x + 1)¹³.
answer: Choose the two places that supply 1. Divide 13 × 12 by 2. **78**

q: Find the coefficient of x¹² in (x + 1)¹⁴.
answer: Choose the two places that supply 1. Divide 14 × 13 by 2. **91**

q: Find the coefficient of x¹³ in (x + 1)¹⁵.
answer: Choose the two places that supply 1. Divide 15 × 14 by 2. **105**

q: Find the coefficient of x¹⁴ in (x + 1)¹⁶.
answer: Choose the two places that supply 1. Divide 16 × 15 by 2. **120**

q: Find the x² coefficient in (x + 2)⁴.
answer: Choose 2 of 4 positions in 6 ways. Each contributes 2². The result is **24**.
:::
