---
id: alg-natural
title: Natural logs and change of base
prereqs: [alg-logrules]
big: Dividing two logarithms in the same base measures an exponent in a new base.
recap: Dividing two logarithms in the same base measures an exponent in a new base. If b raised to x equals y, then x times ln(b) equals ln(y). Divide by ln(b). For continuous growth A times e raised to rt, the elapsed time is ln(final/A) divided by r when r is nonzero.
check:
  q: Evaluate ln(32) / ln(2).
  options: ["5", "16", "6"]
  answer: 0
  why: This is log base 2 of 32. Since 2⁵ = 32, read the exponent. That gives **5**.
---

## Unit 11 · Exponential and logarithmic models

The number e is about 2.71828. Its logarithm is written ln. It appears when growth takes place continuously. A calculator with ln can handle any positive {{vocab-base|base}} other than one.

## How it works

{{alg-natural|Natural logs and change of base}} — If b raised to x equals y, then x times ln(b) equals ln(y). Divide by ln(b). For continuous growth A times e raised to rt, the elapsed time is ln(final/A) divided by r when r is nonzero.

:::example
title: Evaluate ln(8) / ln(2).

1. This is log base 2 of 8. Since 2³ = 8, read the exponent.
   why: If b raised to x equals y, then x times ln(b) equals ln(y). Divide by ln(b). For continuous growth A times e raised to rt, the elapsed time is ln(final/A) divided by r when r is nonzero.
   uses: [alg-logrules]

2. **3**
   why: Dividing two logarithms in the same base measures an exponent in a new base.
   uses: []
:::

:::practice
q: Evaluate ln(16) / ln(2).
answer: This is log base 2 of 16. Since 2⁴ = 16, read the exponent. **4**
:::

:::problems
q: Evaluate ln(4) / ln(2).
answer: This is log base 2 of 4. Since 2² = 4, read the exponent. **2**

q: Evaluate ln(64) / ln(2).
answer: This is log base 2 of 64. Since 2⁶ = 64, read the exponent. **6**

q: Evaluate ln(128) / ln(2).
answer: This is log base 2 of 128. Since 2⁷ = 128, read the exponent. **7**

q: Evaluate ln(256) / ln(2).
answer: This is log base 2 of 256. Since 2⁸ = 256, read the exponent. **8**

q: Evaluate ln(512) / ln(2).
answer: This is log base 2 of 512. Since 2⁹ = 512, read the exponent. **9**

q: Evaluate ln(1024) / ln(2).
answer: This is log base 2 of 1024. Since 2¹⁰ = 1024, read the exponent. **10**

q: Evaluate ln(2048) / ln(2).
answer: This is log base 2 of 2048. Since 2¹¹ = 2048, read the exponent. **11**

q: Evaluate ln(4096) / ln(2).
answer: This is log base 2 of 4096. Since 2¹² = 4096, read the exponent. **12**

q: Evaluate ln(8192) / ln(2).
answer: This is log base 2 of 8192. Since 2¹³ = 8192, read the exponent. **13**

q: Evaluate ln(16384) / ln(2).
answer: This is log base 2 of 16384. Since 2¹⁴ = 16384, read the exponent. **14**

q: Evaluate ln(32768) / ln(2).
answer: This is log base 2 of 32768. Since 2¹⁵ = 32768, read the exponent. **15**

q: Evaluate ln(65536) / ln(2).
answer: This is log base 2 of 65536. Since 2¹⁶ = 65536, read the exponent. **16**

q: Find doubling time for continuous growth at 5% per year.
answer: Set e raised to 0.05t equal to 2. Divide ln(2) by 0.05 for **about 13.86 years**.
:::
