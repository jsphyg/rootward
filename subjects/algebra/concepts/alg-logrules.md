---
id: alg-logrules
title: Logarithm rules
prereqs: [alg-log, alg-fracpower]
big: Logarithms turn multiplication into addition of exponents.
recap: Logarithms turn multiplication into addition of exponents. For positive inputs, a product becomes a sum of logs and a quotient becomes a difference. A power moves its exponent in front. There is no matching rule for a sum of inputs.
check:
  q: All logs use base 2. Evaluate log(32) − log(4).
  options: ["7", "5/2", "3"]
  answer: 2
  why: Divide the inputs to get 8. Its base-two exponent is 3. That gives **3**.
---

## Unit 11 · Exponential and logarithmic models

Eight times four is 32. In {{vocab-base|base}} two the exponents are 3, 2 and 5. The exponents add because the powers multiply.

## How it works

{{alg-logrules|Logarithm rules}} — For positive inputs, a {{vocab-product|product}} becomes a sum of logs and a quotient becomes a difference. A power moves its {{vocab-exponent|exponent}} in front. There is no matching rule for a sum of inputs.

:::example
title: All logs use base 2. Evaluate log(8) − log(4).

1. Divide the inputs to get 2. Its base-two exponent is 1.
   why: For positive inputs, a product becomes a sum of logs and a quotient becomes a difference. A power moves its exponent in front. There is no matching rule for a sum of inputs.
   uses: [alg-log, alg-fracpower]

2. **1**
   why: Logarithms turn multiplication into addition of exponents.
   uses: []
:::

:::practice
q: All logs use base 2. Evaluate log(16) − log(8).
answer: Divide the inputs to get 2. Its base-two exponent is 1. **1**
:::

:::problems
q: All logs use base 2. Evaluate log(4) − log(2).
answer: Divide the inputs to get 2. Its base-two exponent is 1. **1**

q: All logs use base 2. Evaluate log(8) − log(2).
answer: Divide the inputs to get 4. Its base-two exponent is 2. **2**

q: All logs use base 2. Evaluate log(16) − log(4).
answer: Divide the inputs to get 4. Its base-two exponent is 2. **2**

q: All logs use base 2. Evaluate log(32) − log(8).
answer: Divide the inputs to get 4. Its base-two exponent is 2. **2**

q: All logs use base 2. Evaluate log(64) − log(4).
answer: Divide the inputs to get 16. Its base-two exponent is 4. **4**

q: All logs use base 2. Evaluate log(128) − log(16).
answer: Divide the inputs to get 8. Its base-two exponent is 3. **3**

q: All logs use base 2. Evaluate log(256) − log(8).
answer: Divide the inputs to get 32. Its base-two exponent is 5. **5**

q: All logs use base 2. Evaluate log(512) − log(16).
answer: Divide the inputs to get 32. Its base-two exponent is 5. **5**

q: All logs use base 2. Evaluate log(1024) − log(128).
answer: Divide the inputs to get 8. Its base-two exponent is 3. **3**

q: All logs use base 2. Evaluate log(2048) − log(32).
answer: Divide the inputs to get 64. Its base-two exponent is 6. **6**

q: All logs use base 2. Evaluate log(4096) − log(128).
answer: Divide the inputs to get 32. Its base-two exponent is 5. **5**

q: All logs use base 2. Evaluate log(32768) − log(256).
answer: Divide the inputs to get 128. Its base-two exponent is 7. **7**

q: Is ln(2 + 3) equal to ln(2) + ln(3)?
answer: The right side is ln(6) and the left is ln(5). **No**.
:::
