---
id: alg-signchart
title: Polynomial and rational inequalities
prereqs: [alg-rational, alg-zero]
big: Roots and forbidden inputs split the line into regions of constant sign.
recap: Roots and forbidden inputs split the line into regions of constant sign. Mark every zero and excluded point. Test one input in each open interval. Keep allowed zeros only for inclusive comparisons. Denominator zeros are always excluded.
check:
  q: Solve (x − 2)(x − 5) < 0.
  options: ["[2, 5]", "x < 2 or x > 5", "(2, 5)"]
  answer: 2
  why: Below 2 both factors are negative. Above 5 both are positive. Between them the signs differ. That gives **(2, 5)**.
---

## Unit 9 · Higher polynomials and rational expressions

A {{vocab-product|product}} of two linear factors is negative between two distinct roots because exactly one {{vocab-factor|factor}} is negative there.

## How it works

{{alg-signchart|Polynomial and rational inequalities}} — Mark every zero and excluded point. Test one {{vocab-input|input}} in each open interval. Keep allowed zeros only for inclusive comparisons. Denominator zeros are always excluded.

:::example
title: Solve (x − 2)(x − 3) < 0.

1. Below 2 both factors are negative. Above 3 both are positive. Between them the signs differ.
   why: Mark every zero and excluded point. Test one input in each open interval. Keep allowed zeros only for inclusive comparisons. Denominator zeros are always excluded.
   uses: [alg-rational, alg-zero]

2. **(2, 3)**
   why: Roots and forbidden inputs split the line into regions of constant sign.
   uses: []
:::

:::practice
q: Solve (x − 3)(x − 4) < 0.
answer: Below 3 both factors are negative. Above 4 both are positive. Between them the signs differ. **(3, 4)**
:::

:::problems
q: Solve (x − 1)(x − 2) < 0.
answer: Below 1 both factors are negative. Above 2 both are positive. Between them the signs differ. **(1, 2)**

q: Solve (x − 1)(x − 3) < 0.
answer: Below 1 both factors are negative. Above 3 both are positive. Between them the signs differ. **(1, 3)**

q: Solve (x − 2)(x − 4) < 0.
answer: Below 2 both factors are negative. Above 4 both are positive. Between them the signs differ. **(2, 4)**

q: Solve (x − 3)(x − 5) < 0.
answer: Below 3 both factors are negative. Above 5 both are positive. Between them the signs differ. **(3, 5)**

q: Solve (x − 2)(x − 6) < 0.
answer: Below 2 both factors are negative. Above 6 both are positive. Between them the signs differ. **(2, 6)**

q: Solve (x − 4)(x − 7) < 0.
answer: Below 4 both factors are negative. Above 7 both are positive. Between them the signs differ. **(4, 7)**

q: Solve (x − 3)(x − 8) < 0.
answer: Below 3 both factors are negative. Above 8 both are positive. Between them the signs differ. **(3, 8)**

q: Solve (x − 4)(x − 9) < 0.
answer: Below 4 both factors are negative. Above 9 both are positive. Between them the signs differ. **(4, 9)**

q: Solve (x − 7)(x − 10) < 0.
answer: Below 7 both factors are negative. Above 10 both are positive. Between them the signs differ. **(7, 10)**

q: Solve (x − 5)(x − 11) < 0.
answer: Below 5 both factors are negative. Above 11 both are positive. Between them the signs differ. **(5, 11)**

q: Solve (x − 7)(x − 12) < 0.
answer: Below 7 both factors are negative. Above 12 both are positive. Between them the signs differ. **(7, 12)**

q: Solve (x − 8)(x − 15) < 0.
answer: Below 8 both factors are negative. Above 15 both are positive. Between them the signs differ. **(8, 15)**

q: Solve (x − 1)/(x + 2) ≥ 0.
answer: Mark −2 and 1. Keep the outside intervals and exclude the denominator zero for **x < −2 or x ≥ 1**.
:::
