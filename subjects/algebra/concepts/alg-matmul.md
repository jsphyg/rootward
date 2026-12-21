---
id: alg-matmul
title: Matrix multiplication
prereqs: [alg-matrix]
big: A row and a column combine into a single entry by multiplying matching positions and adding.
recap: A row and a column combine into a single entry by multiplying matching positions and adding. The number of columns on the left must equal the number of rows on the right. Take one row from the left and one column from the right for each output entry.
check:
  q: Multiply row [5, 2] by a column with 3 above 2.
  options: ["15", "19", "16"]
  answer: 1
  why: Multiply matching positions to get 15 and 4. Add the products. That gives **19**.
---

## Unit 13 · Matrices and counting

A cart holds 2 apples and 3 pears. Put prices 4 and 5 in a column. Its cost is 2 × 4 + 3 × 5. Other rows could represent other carts.

## How it works

{{alg-matmul|Matrix multiplication}} — The number of columns on the left must equal the number of rows on the right. Take one row from the left and one column from the right for each {{vocab-output|output}} entry.

:::example
title: Multiply row [3, 2] by a column with 4 above 2.

1. Multiply matching positions to get 12 and 4. Add the products.
   why: The number of columns on the left must equal the number of rows on the right. Take one row from the left and one column from the right for each output entry.
   uses: [alg-matrix]

2. **16**
   why: A row and a column combine into a single entry by multiplying matching positions and adding.
   uses: []
:::

:::practice
q: Multiply row [4, 3] by a column with 2 above 2.
answer: Multiply matching positions to get 8 and 6. Add the products. **14**
:::

:::problems
q: Multiply row [2, 1] by a column with 3 above 2.
answer: Multiply matching positions to get 6 and 2. Add the products. **8**

q: Multiply row [3, 1] by a column with 4 above 2.
answer: Multiply matching positions to get 12 and 2. Add the products. **14**

q: Multiply row [4, 2] by a column with 5 above 2.
answer: Multiply matching positions to get 20 and 4. Add the products. **24**

q: Multiply row [5, 3] by a column with 2 above 2.
answer: Multiply matching positions to get 10 and 6. Add the products. **16**

q: Multiply row [6, 2] by a column with 5 above 2.
answer: Multiply matching positions to get 30 and 4. Add the products. **34**

q: Multiply row [7, 4] by a column with 3 above 2.
answer: Multiply matching positions to get 21 and 8. Add the products. **29**

q: Multiply row [8, 3] by a column with 5 above 2.
answer: Multiply matching positions to get 40 and 6. Add the products. **46**

q: Multiply row [9, 4] by a column with 7 above 2.
answer: Multiply matching positions to get 63 and 8. Add the products. **71**

q: Multiply row [10, 7] by a column with 4 above 2.
answer: Multiply matching positions to get 40 and 14. Add the products. **54**

q: Multiply row [11, 5] by a column with 6 above 2.
answer: Multiply matching positions to get 66 and 10. Add the products. **76**

q: Multiply row [12, 7] by a column with 5 above 2.
answer: Multiply matching positions to get 60 and 14. Add the products. **74**

q: Multiply row [15, 8] by a column with 6 above 2.
answer: Multiply matching positions to get 90 and 16. Add the products. **106**

q: What size results from a 2 by 3 matrix times a 3 by 4 matrix?
answer: The inner 3s match. Keep the outer dimensions for **2 by 4**.
:::
