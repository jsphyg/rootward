---
id: alg-sum
title: Arithmetic series
prereqs: [alg-arith]
big: An arithmetic series adds the terms of an evenly spaced list.
recap: An arithmetic series adds the terms of an evenly spaced list. Write the list forward and backward. Matching entries always sum to first plus last. This counts the total twice, so halve the product of count and endpoint sum.
check:
  q: Sum the first 5 terms starting at 2 with step 2.
  options: ["30", "60", "35"]
  answer: 0
  why: The last term is 10. Multiply 5 by the average of the endpoints, 6. That gives **30**.
---

## Unit 12 · Sequences and series

Pair 1 with 6, 2 with 5 and 3 with 4. Each pair gives 7. The sum is 21.

## How it works

{{alg-sum|Arithmetic series}} — Write the list forward and backward. Matching entries always sum to first plus last. This counts the total twice, so halve the {{vocab-product|product}} of count and endpoint sum.

:::example
title: Sum the first 3 terms starting at 2 with step 2.

1. The last term is 6. Multiply 3 by the average of the endpoints, 4.
   why: Write the list forward and backward. Matching entries always sum to first plus last. This counts the total twice, so halve the product of count and endpoint sum.
   uses: [alg-arith]

2. **12**
   why: An arithmetic series adds the terms of an evenly spaced list.
   uses: []
:::

:::practice
q: Sum the first 4 terms starting at 3 with step 2.
answer: The last term is 9. Multiply 4 by the average of the endpoints, 6. **24**
:::

:::problems
q: Sum the first 2 terms starting at 1 with step 2.
answer: The last term is 3. Multiply 2 by the average of the endpoints, 2. **4**

q: Sum the first 3 terms starting at 1 with step 2.
answer: The last term is 5. Multiply 3 by the average of the endpoints, 3. **9**

q: Sum the first 4 terms starting at 2 with step 2.
answer: The last term is 8. Multiply 4 by the average of the endpoints, 5. **20**

q: Sum the first 5 terms starting at 3 with step 2.
answer: The last term is 11. Multiply 5 by the average of the endpoints, 7. **35**

q: Sum the first 6 terms starting at 2 with step 2.
answer: The last term is 12. Multiply 6 by the average of the endpoints, 7. **42**

q: Sum the first 7 terms starting at 4 with step 2.
answer: The last term is 16. Multiply 7 by the average of the endpoints, 10. **70**

q: Sum the first 8 terms starting at 3 with step 2.
answer: The last term is 17. Multiply 8 by the average of the endpoints, 10. **80**

q: Sum the first 9 terms starting at 4 with step 2.
answer: The last term is 20. Multiply 9 by the average of the endpoints, 12. **108**

q: Sum the first 10 terms starting at 7 with step 2.
answer: The last term is 25. Multiply 10 by the average of the endpoints, 16. **160**

q: Sum the first 11 terms starting at 5 with step 2.
answer: The last term is 25. Multiply 11 by the average of the endpoints, 15. **165**

q: Sum the first 12 terms starting at 7 with step 2.
answer: The last term is 29. Multiply 12 by the average of the endpoints, 18. **216**

q: Sum the first 15 terms starting at 8 with step 2.
answer: The last term is 36. Multiply 15 by the average of the endpoints, 22. **330**

q: Add all whole numbers from 1 through 100.
answer: Multiply 100 by the endpoint average 50.5 for **5,050**.
:::
