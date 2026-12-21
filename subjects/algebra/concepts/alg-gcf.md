---
id: alg-gcf
title: Greatest common factor
prereqs: [alg-poly, alg-expand]
big: Factoring pulls a shared multiplier outside a sum.
recap: Factoring pulls a shared multiplier outside a sum. Take the largest shared number and the smallest shared power of each variable. Divide every term by that product. Expand to check.
check:
  q: Factor 5x² + 10x completely.
  options: ["5x(x + 2)", "5x(x + 10)", "5(x + 2)"]
  answer: 0
  why: Both terms contain 5x. Division leaves x and 2. That gives **5x(x + 2)**.
---

## Unit 7 · Polynomials and factoring

Three packs of apples plus three packs of pears can be regrouped as three matching bundles. The number of bundles is a common {{vocab-factor|factor}}.

## How it works

{{alg-gcf|Greatest common factor}} — Take the largest shared number and the smallest shared power of each {{vocab-variable|variable}}. Divide every {{vocab-term|term}} by that {{vocab-product|product}}. Expand to check.

:::example
title: Factor 3x² + 6x completely.

1. Both terms contain 3x. Division leaves x and 2.
   why: Take the largest shared number and the smallest shared power of each variable. Divide every term by that product. Expand to check.
   uses: [alg-poly, alg-expand]

2. **3x(x + 2)**
   why: Factoring pulls a shared multiplier outside a sum.
   uses: []
:::

:::practice
q: Factor 4x² + 12x completely.
answer: Both terms contain 4x. Division leaves x and 3. **4x(x + 3)**
:::

:::problems
q: Factor 2x² + 2x completely.
answer: Both terms contain 2x. Division leaves x and 1. **2x(x + 1)**

q: Factor 3x² + 3x completely.
answer: Both terms contain 3x. Division leaves x and 1. **3x(x + 1)**

q: Factor 4x² + 8x completely.
answer: Both terms contain 4x. Division leaves x and 2. **4x(x + 2)**

q: Factor 5x² + 15x completely.
answer: Both terms contain 5x. Division leaves x and 3. **5x(x + 3)**

q: Factor 6x² + 12x completely.
answer: Both terms contain 6x. Division leaves x and 2. **6x(x + 2)**

q: Factor 7x² + 28x completely.
answer: Both terms contain 7x. Division leaves x and 4. **7x(x + 4)**

q: Factor 8x² + 24x completely.
answer: Both terms contain 8x. Division leaves x and 3. **8x(x + 3)**

q: Factor 9x² + 36x completely.
answer: Both terms contain 9x. Division leaves x and 4. **9x(x + 4)**

q: Factor 10x² + 70x completely.
answer: Both terms contain 10x. Division leaves x and 7. **10x(x + 7)**

q: Factor 11x² + 55x completely.
answer: Both terms contain 11x. Division leaves x and 5. **11x(x + 5)**

q: Factor 12x² + 84x completely.
answer: Both terms contain 12x. Division leaves x and 7. **12x(x + 7)**

q: Factor 15x² + 120x completely.
answer: Both terms contain 15x. Division leaves x and 8. **15x(x + 8)**

q: Factor 12x³ − 18x².
answer: The shared part is 6x². Division gives **6x²(2x − 3)**.
:::
