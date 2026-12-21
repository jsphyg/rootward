---
id: alg-gsum
title: Finite geometric series
prereqs: [alg-geom, alg-expand]
big: A shifted copy of a geometric sum cancels nearly all of its terms.
recap: A shifted copy of a geometric sum cancels nearly all of its terms. Multiply the sum by the ratio r and subtract the original. Divide the remaining difference by r − 1. For r = 1 add identical terms directly.
check:
  q: Sum 5 terms starting at 2 and doubling.
  options: ["62", "64", "32"]
  answer: 0
  why: The next unused term is 64. Subtract the first term 2. The divisor is 2 − 1. That gives **62**.
---

## Unit 12 · Sequences and series

Start with 1 + 2 + 4 + 8. Double it to get 2 + 4 + 8 + 16. Subtract the original and only 16 − 1 remains.

## How it works

{{alg-gsum|Finite geometric series}} — Multiply the sum by the {{vocab-ratio|ratio}} r and subtract the original. Divide the remaining difference by r − 1. For r = 1 add identical terms directly.

:::example
title: Sum 3 terms starting at 2 and doubling.

1. The next unused term is 16. Subtract the first term 2. The divisor is 2 − 1.
   why: Multiply the sum by the ratio r and subtract the original. Divide the remaining difference by r − 1. For r = 1 add identical terms directly.
   uses: [alg-geom, alg-expand]

2. **14**
   why: A shifted copy of a geometric sum cancels nearly all of its terms.
   uses: []
:::

:::practice
q: Sum 4 terms starting at 3 and doubling.
answer: The next unused term is 48. Subtract the first term 3. The divisor is 2 − 1. **45**
:::

:::problems
q: Sum 2 terms starting at 1 and doubling.
answer: The next unused term is 4. Subtract the first term 1. The divisor is 2 − 1. **3**

q: Sum 3 terms starting at 1 and doubling.
answer: The next unused term is 8. Subtract the first term 1. The divisor is 2 − 1. **7**

q: Sum 4 terms starting at 2 and doubling.
answer: The next unused term is 32. Subtract the first term 2. The divisor is 2 − 1. **30**

q: Sum 5 terms starting at 3 and doubling.
answer: The next unused term is 96. Subtract the first term 3. The divisor is 2 − 1. **93**

q: Sum 6 terms starting at 2 and doubling.
answer: The next unused term is 128. Subtract the first term 2. The divisor is 2 − 1. **126**

q: Sum 7 terms starting at 4 and doubling.
answer: The next unused term is 512. Subtract the first term 4. The divisor is 2 − 1. **508**

q: Sum 8 terms starting at 3 and doubling.
answer: The next unused term is 768. Subtract the first term 3. The divisor is 2 − 1. **765**

q: Sum 9 terms starting at 4 and doubling.
answer: The next unused term is 2048. Subtract the first term 4. The divisor is 2 − 1. **2044**

q: Sum 10 terms starting at 7 and doubling.
answer: The next unused term is 7168. Subtract the first term 7. The divisor is 2 − 1. **7161**

q: Sum 11 terms starting at 5 and doubling.
answer: The next unused term is 10240. Subtract the first term 5. The divisor is 2 − 1. **10235**

q: Sum 12 terms starting at 7 and doubling.
answer: The next unused term is 28672. Subtract the first term 7. The divisor is 2 − 1. **28665**

q: Sum 15 terms starting at 8 and doubling.
answer: The next unused term is 262144. Subtract the first term 8. The divisor is 2 − 1. **262136**

q: Add 3 + 9 + 27 + 81.
answer: Subtract the first from the next unused term and divide by 2. (243 − 3)/2 = **120**.
:::
