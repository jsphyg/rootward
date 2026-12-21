---
id: alg-arith
title: Arithmetic sequences
prereqs: [alg-line]
big: An arithmetic sequence takes equal steps between neighboring terms.
recap: An arithmetic sequence takes equal steps between neighboring terms. Starting with term one, there are n − 1 gaps before term n. Multiply the common difference by the number of gaps, then add the first term.
check:
  q: Find term 5 when term one is 2 and the common difference is 3.
  options: ["12", "14", "17"]
  answer: 1
  why: Take 4 steps of size 3. Add the change 12 to 2. That gives **14**.
---

## Unit 12 · Sequences and series

The numbers 7, 10, 13 and 16 grow by 3 each time. Reaching the fourth {{vocab-term|term}} took three steps.

## How it works

{{alg-arith|Arithmetic sequences}} — Starting with term one, there are n − 1 gaps before term n. Multiply the common difference by the number of gaps, then add the first term.

:::example
title: Find term 3 when term one is 2 and the common difference is 4.

1. Take 2 steps of size 4. Add the change 8 to 2.
   why: Starting with term one, there are n − 1 gaps before term n. Multiply the common difference by the number of gaps, then add the first term.
   uses: [alg-line]

2. **10**
   why: An arithmetic sequence takes equal steps between neighboring terms.
   uses: []
:::

:::practice
q: Find term 4 when term one is 3 and the common difference is 2.
answer: Take 3 steps of size 2. Add the change 6 to 3. **9**
:::

:::problems
q: Find term 2 when term one is 1 and the common difference is 3.
answer: Take 1 steps of size 3. Add the change 3 to 1. **4**

q: Find term 3 when term one is 1 and the common difference is 4.
answer: Take 2 steps of size 4. Add the change 8 to 1. **9**

q: Find term 4 when term one is 2 and the common difference is 5.
answer: Take 3 steps of size 5. Add the change 15 to 2. **17**

q: Find term 5 when term one is 3 and the common difference is 2.
answer: Take 4 steps of size 2. Add the change 8 to 3. **11**

q: Find term 6 when term one is 2 and the common difference is 5.
answer: Take 5 steps of size 5. Add the change 25 to 2. **27**

q: Find term 7 when term one is 4 and the common difference is 3.
answer: Take 6 steps of size 3. Add the change 18 to 4. **22**

q: Find term 8 when term one is 3 and the common difference is -5.
answer: Take 7 steps of size -5. Add the change -35 to 3. **-32**

q: Find term 9 when term one is 4 and the common difference is -7.
answer: Take 8 steps of size -7. Add the change -56 to 4. **-52**

q: Find term 10 when term one is 7 and the common difference is -4.
answer: Take 9 steps of size -4. Add the change -36 to 7. **-29**

q: Find term 11 when term one is 5 and the common difference is -6.
answer: Take 10 steps of size -6. Add the change -60 to 5. **-55**

q: Find term 12 when term one is 7 and the common difference is -5.
answer: Take 11 steps of size -5. Add the change -55 to 7. **-48**

q: Find term 15 when term one is 8 and the common difference is -6.
answer: Take 14 steps of size -6. Add the change -84 to 8. **-76**

q: Term 3 is 8 and term 7 is 20. Find the common difference.
answer: There are four gaps, so divide 12 by 4 for **3**.
:::
