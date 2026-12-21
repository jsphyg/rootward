---
id: alg-group
title: Factoring by grouping
prereqs: [alg-gcf, alg-multiply]
big: Group terms until the same bracket appears twice.
recap: Group terms until the same bracket appears twice. Treat the shared bracket as a single object. This turns four terms into an ordinary common-factor problem. Reorder terms when needed.
check:
  q: Factor xy + 5x + 2y + 10.
  options: ["(x + 2)(y − 5)", "(x + 2)(y + 5)", "(x + 5)(y + 2)"]
  answer: 1
  why: Group as x(y + 5) + 2(y + 5). Pull out y + 5. That gives **(x + 2)(y + 5)**.
---

## Unit 7 · Polynomials and factoring

In xy + 3x + 2y + 6, taking x from the first pair and 2 from the second leaves the same y + 3 twice.

## How it works

{{alg-group|Factoring by grouping}} — Treat the shared bracket as a single object. This turns four terms into an ordinary common-factor problem. Reorder terms when needed.

:::example
title: Factor xy + 3x + 2y + 6.

1. Group as x(y + 3) + 2(y + 3). Pull out y + 3.
   why: Treat the shared bracket as a single object. This turns four terms into an ordinary common-factor problem. Reorder terms when needed.
   uses: [alg-gcf, alg-multiply]

2. **(x + 2)(y + 3)**
   why: Group terms until the same bracket appears twice.
   uses: []
:::

:::practice
q: Factor xy + 4x + 3y + 12.
answer: Group as x(y + 4) + 3(y + 4). Pull out y + 4. **(x + 3)(y + 4)**
:::

:::problems
q: Factor xy + 2x + 1y + 2.
answer: Group as x(y + 2) + 1(y + 2). Pull out y + 2. **(x + 1)(y + 2)**

q: Factor xy + 3x + 1y + 3.
answer: Group as x(y + 3) + 1(y + 3). Pull out y + 3. **(x + 1)(y + 3)**

q: Factor xy + 4x + 2y + 8.
answer: Group as x(y + 4) + 2(y + 4). Pull out y + 4. **(x + 2)(y + 4)**

q: Factor xy + 5x + 3y + 15.
answer: Group as x(y + 5) + 3(y + 5). Pull out y + 5. **(x + 3)(y + 5)**

q: Factor xy + 6x + 2y + 12.
answer: Group as x(y + 6) + 2(y + 6). Pull out y + 6. **(x + 2)(y + 6)**

q: Factor xy + 7x + 4y + 28.
answer: Group as x(y + 7) + 4(y + 7). Pull out y + 7. **(x + 4)(y + 7)**

q: Factor xy + 8x + 3y + 24.
answer: Group as x(y + 8) + 3(y + 8). Pull out y + 8. **(x + 3)(y + 8)**

q: Factor xy + 9x + 4y + 36.
answer: Group as x(y + 9) + 4(y + 9). Pull out y + 9. **(x + 4)(y + 9)**

q: Factor xy + 10x + 7y + 70.
answer: Group as x(y + 10) + 7(y + 10). Pull out y + 10. **(x + 7)(y + 10)**

q: Factor xy + 11x + 5y + 55.
answer: Group as x(y + 11) + 5(y + 11). Pull out y + 11. **(x + 5)(y + 11)**

q: Factor xy + 12x + 7y + 84.
answer: Group as x(y + 12) + 7(y + 12). Pull out y + 12. **(x + 7)(y + 12)**

q: Factor xy + 15x + 8y + 120.
answer: Group as x(y + 15) + 8(y + 15). Pull out y + 15. **(x + 8)(y + 15)**

q: Factor x³ − 2x² + 3x − 6.
answer: Write x²(x − 2) + 3(x − 2). Collect **(x² + 3)(x − 2)**.
:::
