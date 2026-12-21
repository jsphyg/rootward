---
id: alg-geom
title: Geometric sequences
prereqs: [alg-exponential]
big: A geometric sequence multiplies by the same ratio at every step.
recap: A geometric sequence multiplies by the same ratio at every step. To go from term one to term n, apply the ratio n − 1 times. The first term has no multiplier applied yet.
check:
  q: Find term 5 of the sequence beginning at 2 and doubling.
  options: ["64", "10", "32"]
  answer: 2
  why: Apply 4 doublings. Multiply 2 by 16. That gives **32**.
---

## Unit 12 · Sequences and series

The list 5, 15, 45 starts at 5 and triples. A negative multiplier makes signs alternate.

## How it works

{{alg-geom|Geometric sequences}} — To go from {{vocab-term|term}} one to term n, apply the {{vocab-ratio|ratio}} n − 1 times. The first term has no multiplier applied yet.

:::example
title: Find term 3 of the sequence beginning at 2 and doubling.

1. Apply 2 doublings. Multiply 2 by 4.
   why: To go from term one to term n, apply the ratio n − 1 times. The first term has no multiplier applied yet.
   uses: [alg-exponential]

2. **8**
   why: A geometric sequence multiplies by the same ratio at every step.
   uses: []
:::

:::practice
q: Find term 4 of the sequence beginning at 3 and doubling.
answer: Apply 3 doublings. Multiply 3 by 8. **24**
:::

:::problems
q: Find term 2 of the sequence beginning at 1 and doubling.
answer: Apply 1 doublings. Multiply 1 by 2. **2**

q: Find term 3 of the sequence beginning at 1 and doubling.
answer: Apply 2 doublings. Multiply 1 by 4. **4**

q: Find term 4 of the sequence beginning at 2 and doubling.
answer: Apply 3 doublings. Multiply 2 by 8. **16**

q: Find term 5 of the sequence beginning at 3 and doubling.
answer: Apply 4 doublings. Multiply 3 by 16. **48**

q: Find term 6 of the sequence beginning at 2 and doubling.
answer: Apply 5 doublings. Multiply 2 by 32. **64**

q: Find term 7 of the sequence beginning at 4 and doubling.
answer: Apply 6 doublings. Multiply 4 by 64. **256**

q: Find term 8 of the sequence beginning at 3 and doubling.
answer: Apply 7 doublings. Multiply 3 by 128. **384**

q: Find term 9 of the sequence beginning at 4 and doubling.
answer: Apply 8 doublings. Multiply 4 by 256. **1024**

q: Find term 10 of the sequence beginning at 7 and doubling.
answer: Apply 9 doublings. Multiply 7 by 512. **3584**

q: Find term 11 of the sequence beginning at 5 and doubling.
answer: Apply 10 doublings. Multiply 5 by 1024. **5120**

q: Find term 12 of the sequence beginning at 7 and doubling.
answer: Apply 11 doublings. Multiply 7 by 2048. **14336**

q: Find term 15 of the sequence beginning at 8 and doubling.
answer: Apply 14 doublings. Multiply 8 by 16384. **131072**

q: Find term five of 3, −6, 12, …
answer: Multiply by −2 twice more to get −24 and **48**.
:::
