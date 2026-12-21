---
id: alg-complex
title: Complex arithmetic
prereqs: [alg-imag, alg-multiply]
big: A complex number has a real part and an imaginary part.
recap: A complex number has a real part and an imaginary part. Expand each product, replace i² by −1 and collect real and imaginary parts separately. Changing the sign of the imaginary part gives the conjugate.
check:
  q: Multiply (5 + i)(2 − i).
  options: ["11 − 3i", "9 − 3i", "11 + 3i"]
  answer: 0
  why: Expand to 10 − 5i + 2i − i². The last term contributes 1. That gives **11 − 3i**.
---

## Unit 8 · Quadratics and complex numbers

Think of 3 + 2i as three steps right and two up. Addition combines matching components. Multiplication still distributes across both components.

## How it works

{{alg-complex|Complex arithmetic}} — Expand each {{vocab-product|product}}, replace i² by −1 and collect {{vocab-real|real}} and imaginary parts separately. Changing the sign of the imaginary part gives the {{vocab-conjugate|conjugate}}.

:::example
title: Multiply (3 + i)(2 − i).

1. Expand to 6 − 3i + 2i − i². The last term contributes 1.
   why: Expand each product, replace i² by −1 and collect real and imaginary parts separately. Changing the sign of the imaginary part gives the conjugate.
   uses: [alg-imag, alg-multiply]

2. **7 − 1i**
   why: A complex number has a real part and an imaginary part.
   uses: []
:::

:::practice
q: Multiply (4 + i)(3 − i).
answer: Expand to 12 − 4i + 3i − i². The last term contributes 1. **13 − 1i**
:::

:::problems
q: Multiply (2 + i)(1 − i).
answer: Expand to 2 − 2i + 1i − i². The last term contributes 1. **3 − 1i**

q: Multiply (3 + i)(1 − i).
answer: Expand to 3 − 3i + 1i − i². The last term contributes 1. **4 − 2i**

q: Multiply (4 + i)(2 − i).
answer: Expand to 8 − 4i + 2i − i². The last term contributes 1. **9 − 2i**

q: Multiply (5 + i)(3 − i).
answer: Expand to 15 − 5i + 3i − i². The last term contributes 1. **16 − 2i**

q: Multiply (6 + i)(2 − i).
answer: Expand to 12 − 6i + 2i − i². The last term contributes 1. **13 − 4i**

q: Multiply (7 + i)(4 − i).
answer: Expand to 28 − 7i + 4i − i². The last term contributes 1. **29 − 3i**

q: Multiply (8 + i)(3 − i).
answer: Expand to 24 − 8i + 3i − i². The last term contributes 1. **25 − 5i**

q: Multiply (9 + i)(4 − i).
answer: Expand to 36 − 9i + 4i − i². The last term contributes 1. **37 − 5i**

q: Multiply (10 + i)(7 − i).
answer: Expand to 70 − 10i + 7i − i². The last term contributes 1. **71 − 3i**

q: Multiply (11 + i)(5 − i).
answer: Expand to 55 − 11i + 5i − i². The last term contributes 1. **56 − 6i**

q: Multiply (12 + i)(7 − i).
answer: Expand to 84 − 12i + 7i − i². The last term contributes 1. **85 − 5i**

q: Multiply (15 + i)(8 − i).
answer: Expand to 120 − 15i + 8i − i². The last term contributes 1. **121 − 7i**

q: Simplify 1/(1 + i).
answer: Multiply top and bottom by 1 − i. The bottom becomes 2, giving **(1 − i)/2**.
:::
