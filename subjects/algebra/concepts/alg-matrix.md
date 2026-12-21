---
id: alg-matrix
title: Matrix entries and addition
prereqs: [alg-like]
big: A matrix arranges numbers in rows and columns so their positions carry meaning.
recap: A matrix arranges numbers in rows and columns so their positions carry meaning. Sizes list rows first and columns second. Add equal-sized matrices entry by entry. To scale a matrix multiply every entry by the same number.
check:
  q: The first rows of two same-sized matrices are [5, 2] and [3, 5]. Find the first row of their sum.
  options: ["[15, 10]", "[7, 8]", "[8, 7]"]
  answer: 2
  why: Add first entries 5 + 3 and second entries 2 + 5. That gives **[8, 7]**.
---

## Unit 13 · Matrices and counting

Keep two stores in separate rows and two products in separate columns. Adding sales from Monday and Tuesday only makes sense if matching positions describe the same store and {{vocab-product|product}}.

## How it works

{{alg-matrix|Matrix entries and addition}} — Sizes list rows first and columns second. Add equal-sized matrices entry by entry. To scale a matrix multiply every entry by the same number.

:::example
title: The first rows of two same-sized matrices are [3, 2] and [4, 3]. Find the first row of their sum.

1. Add first entries 3 + 4 and second entries 2 + 3.
   why: Sizes list rows first and columns second. Add equal-sized matrices entry by entry. To scale a matrix multiply every entry by the same number.
   uses: [alg-like]

2. **[7, 5]**
   why: A matrix arranges numbers in rows and columns so their positions carry meaning.
   uses: []
:::

:::practice
q: The first rows of two same-sized matrices are [4, 3] and [2, 4]. Find the first row of their sum.
answer: Add first entries 4 + 2 and second entries 3 + 4. **[6, 7]**
:::

:::problems
q: The first rows of two same-sized matrices are [2, 1] and [3, 2]. Find the first row of their sum.
answer: Add first entries 2 + 3 and second entries 1 + 2. **[5, 3]**

q: The first rows of two same-sized matrices are [3, 1] and [4, 3]. Find the first row of their sum.
answer: Add first entries 3 + 4 and second entries 1 + 3. **[7, 4]**

q: The first rows of two same-sized matrices are [4, 2] and [5, 4]. Find the first row of their sum.
answer: Add first entries 4 + 5 and second entries 2 + 4. **[9, 6]**

q: The first rows of two same-sized matrices are [5, 3] and [2, 5]. Find the first row of their sum.
answer: Add first entries 5 + 2 and second entries 3 + 5. **[7, 8]**

q: The first rows of two same-sized matrices are [6, 2] and [5, 6]. Find the first row of their sum.
answer: Add first entries 6 + 5 and second entries 2 + 6. **[11, 8]**

q: The first rows of two same-sized matrices are [7, 4] and [3, 7]. Find the first row of their sum.
answer: Add first entries 7 + 3 and second entries 4 + 7. **[10, 11]**

q: The first rows of two same-sized matrices are [8, 3] and [5, 8]. Find the first row of their sum.
answer: Add first entries 8 + 5 and second entries 3 + 8. **[13, 11]**

q: The first rows of two same-sized matrices are [9, 4] and [7, 9]. Find the first row of their sum.
answer: Add first entries 9 + 7 and second entries 4 + 9. **[16, 13]**

q: The first rows of two same-sized matrices are [10, 7] and [4, 10]. Find the first row of their sum.
answer: Add first entries 10 + 4 and second entries 7 + 10. **[14, 17]**

q: The first rows of two same-sized matrices are [11, 5] and [6, 11]. Find the first row of their sum.
answer: Add first entries 11 + 6 and second entries 5 + 11. **[17, 16]**

q: The first rows of two same-sized matrices are [12, 7] and [5, 12]. Find the first row of their sum.
answer: Add first entries 12 + 5 and second entries 7 + 12. **[17, 19]**

q: The first rows of two same-sized matrices are [15, 8] and [6, 15]. Find the first row of their sum.
answer: Add first entries 15 + 6 and second entries 8 + 15. **[21, 23]**

q: Can a 2 by 3 matrix be added to a 3 by 2 matrix?
answer: Their positions do not match, so **no**.
:::
