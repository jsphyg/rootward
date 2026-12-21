---
id: alg-infinite
title: Infinite geometric series
prereqs: [alg-gsum, alg-absolute]
big: Infinitely many shrinking contributions can approach a finite sum.
recap: Infinitely many shrinking contributions can approach a finite sum. When the absolute ratio is below one, the unused power approaches zero. The finite sum approaches first term divided by one minus the ratio. A nonzero first term with absolute ratio at least one has no finite sum.
check:
  q: Sum the infinite series starting with 5 and halving each time.
  options: ["5/2", "5", "10"]
  answer: 2
  why: Use first term 5 divided by 1 − 1/2. Dividing by half doubles it. That gives **10**.
---

## Unit 12 · Sequences and series

Walk half a meter, then a quarter, then an eighth. Each step halves the remaining gap to one meter.

## How it works

{{alg-infinite|Infinite geometric series}} — When the absolute {{vocab-ratio|ratio}} is below one, the unused power approaches zero. The finite sum approaches first {{vocab-term|term}} divided by one minus the ratio. A nonzero first term with absolute ratio at least one has no finite sum.

:::example
title: Sum the infinite series starting with 3 and halving each time.

1. Use first term 3 divided by 1 − 1/2. Dividing by half doubles it.
   why: When the absolute ratio is below one, the unused power approaches zero. The finite sum approaches first term divided by one minus the ratio. A nonzero first term with absolute ratio at least one has no finite sum.
   uses: [alg-gsum, alg-absolute]

2. **6**
   why: Infinitely many shrinking contributions can approach a finite sum.
   uses: []
:::

:::practice
q: Sum the infinite series starting with 4 and halving each time.
answer: Use first term 4 divided by 1 − 1/2. Dividing by half doubles it. **8**
:::

:::problems
q: Sum the infinite series starting with 2 and halving each time.
answer: Use first term 2 divided by 1 − 1/2. Dividing by half doubles it. **4**

q: Sum the infinite series starting with 6 and halving each time.
answer: Use first term 6 divided by 1 − 1/2. Dividing by half doubles it. **12**

q: Sum the infinite series starting with 7 and halving each time.
answer: Use first term 7 divided by 1 − 1/2. Dividing by half doubles it. **14**

q: Sum the infinite series starting with 8 and halving each time.
answer: Use first term 8 divided by 1 − 1/2. Dividing by half doubles it. **16**

q: Sum the infinite series starting with 9 and halving each time.
answer: Use first term 9 divided by 1 − 1/2. Dividing by half doubles it. **18**

q: Sum the infinite series starting with 10 and halving each time.
answer: Use first term 10 divided by 1 − 1/2. Dividing by half doubles it. **20**

q: Sum the infinite series starting with 11 and halving each time.
answer: Use first term 11 divided by 1 − 1/2. Dividing by half doubles it. **22**

q: Sum the infinite series starting with 12 and halving each time.
answer: Use first term 12 divided by 1 − 1/2. Dividing by half doubles it. **24**

q: Sum the infinite series starting with 13 and halving each time.
answer: Use first term 13 divided by 1 − 1/2. Dividing by half doubles it. **26**

q: Sum the infinite series starting with 14 and halving each time.
answer: Use first term 14 divided by 1 − 1/2. Dividing by half doubles it. **28**

q: Sum the infinite series starting with 15 and halving each time.
answer: Use first term 15 divided by 1 − 1/2. Dividing by half doubles it. **30**

q: Sum the infinite series starting with 16 and halving each time.
answer: Use first term 16 divided by 1 − 1/2. Dividing by half doubles it. **32**

q: Does 1 − 1 + 1 − 1 + … converge?
answer: The partial sums alternate between 1 and 0. **No**.
:::
