---
id: alg-expeq
title: Exponential equations with a common base
prereqs: [alg-exponential, alg-powerpower, alg-twostep]
big: Two equal powers of the same positive base other than one have equal exponents.
recap: Two equal powers of the same positive base other than one have equal exponents. Rewrite both sides with one base. Compare the exponents because each allowed output belongs to exactly one input.
check:
  q: Solve 2^(x + 2) = 32.
  options: ["x = 5", "x = 7", "x = 3"]
  answer: 2
  why: The right side equals 2⁵. Solve x + 2 = 5. That gives **x = 3**.
---

## Unit 11 · Exponential and logarithmic models

If 2 raised to an unknown power is 32, list powers until you reach 32 at the fifth step. A growing or shrinking exponential never repeats a height.

## How it works

{{alg-expeq|Exponential equations with a common base}} — Rewrite both sides with one {{vocab-base|base}}. Compare the exponents because each allowed {{vocab-output|output}} belongs to exactly one {{vocab-input|input}}.

:::example
title: Solve 2^(x + 2) = 8.

1. The right side equals 2³. Solve x + 2 = 3.
   why: Rewrite both sides with one base. Compare the exponents because each allowed output belongs to exactly one input.
   uses: [alg-exponential, alg-powerpower, alg-twostep]

2. **x = 1**
   why: Two equal powers of the same positive base other than one have equal exponents.
   uses: []
:::

:::practice
q: Solve 2^(x + 3) = 16.
answer: The right side equals 2⁴. Solve x + 3 = 4. **x = 1**
:::

:::problems
q: Solve 2^(x + 1) = 4.
answer: The right side equals 2². Solve x + 1 = 2. **x = 1**

q: Solve 2^(x + 1) = 8.
answer: The right side equals 2³. Solve x + 1 = 3. **x = 2**

q: Solve 2^(x + 2) = 16.
answer: The right side equals 2⁴. Solve x + 2 = 4. **x = 2**

q: Solve 2^(x + 3) = 32.
answer: The right side equals 2⁵. Solve x + 3 = 5. **x = 2**

q: Solve 2^(x + 2) = 64.
answer: The right side equals 2⁶. Solve x + 2 = 6. **x = 4**

q: Solve 2^(x + 4) = 128.
answer: The right side equals 2⁷. Solve x + 4 = 7. **x = 3**

q: Solve 2^(x + 3) = 256.
answer: The right side equals 2⁸. Solve x + 3 = 8. **x = 5**

q: Solve 2^(x + 4) = 512.
answer: The right side equals 2⁹. Solve x + 4 = 9. **x = 5**

q: Solve 2^(x + 7) = 1024.
answer: The right side equals 2¹⁰. Solve x + 7 = 10. **x = 3**

q: Solve 2^(x + 5) = 2048.
answer: The right side equals 2¹¹. Solve x + 5 = 11. **x = 6**

q: Solve 2^(x + 7) = 4096.
answer: The right side equals 2¹². Solve x + 7 = 12. **x = 5**

q: Solve 2^(x + 8) = 32768.
answer: The right side equals 2¹⁵. Solve x + 8 = 15. **x = 7**

q: Solve 4 raised to x equals 8.
answer: Write both with base 2. Then 2x = 3 so **x = 3/2**.
:::
