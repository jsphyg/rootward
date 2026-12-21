---
id: alg-substitution
title: Systems by substitution
prereqs: [alg-graphsys]
big: Replace a variable with a whole expression known to equal it.
recap: Replace a variable with a whole expression known to equal it. The replacement keeps every shared solution. Solve the remaining equation in one variable, then go back to recover the other.
check:
  q: Solve y = x + 2 and x + y = 12.
  options: ["(5, 2)", "(5, 7)", "(7, 5)"]
  answer: 1
  why: Replace y to get 2x + 2 = 12. Then x = 5 and y = 5 + 2. That gives **(5, 7)**.
---

## Unit 5 · Systems and constraints

If a red ticket costs two more than a blue ticket, write r = b + 2. A purchase of one of each becomes b + (b + 2).

## How it works

{{alg-substitution|Systems by substitution}} — The replacement keeps every shared solution. Solve the remaining {{vocab-equation|equation}} in one {{vocab-variable|variable}}, then go back to recover the other.

:::example
title: Solve y = x + 2 and x + y = 8.

1. Replace y to get 2x + 2 = 8. Then x = 3 and y = 3 + 2.
   why: The replacement keeps every shared solution. Solve the remaining equation in one variable, then go back to recover the other.
   uses: [alg-graphsys]

2. **(3, 5)**
   why: Replace a variable with a whole expression known to equal it.
   uses: []
:::

:::practice
q: Solve y = x + 3 and x + y = 11.
answer: Replace y to get 2x + 3 = 11. Then x = 4 and y = 4 + 3. **(4, 7)**
:::

:::problems
q: Solve y = x + 1 and x + y = 5.
answer: Replace y to get 2x + 1 = 5. Then x = 2 and y = 2 + 1. **(2, 3)**

q: Solve y = x + 1 and x + y = 7.
answer: Replace y to get 2x + 1 = 7. Then x = 3 and y = 3 + 1. **(3, 4)**

q: Solve y = x + 2 and x + y = 10.
answer: Replace y to get 2x + 2 = 10. Then x = 4 and y = 4 + 2. **(4, 6)**

q: Solve y = x + 3 and x + y = 13.
answer: Replace y to get 2x + 3 = 13. Then x = 5 and y = 5 + 3. **(5, 8)**

q: Solve y = x + 2 and x + y = 14.
answer: Replace y to get 2x + 2 = 14. Then x = 6 and y = 6 + 2. **(6, 8)**

q: Solve y = x + 4 and x + y = 18.
answer: Replace y to get 2x + 4 = 18. Then x = 7 and y = 7 + 4. **(7, 11)**

q: Solve y = x + 3 and x + y = 19.
answer: Replace y to get 2x + 3 = 19. Then x = 8 and y = 8 + 3. **(8, 11)**

q: Solve y = x + 4 and x + y = 22.
answer: Replace y to get 2x + 4 = 22. Then x = 9 and y = 9 + 4. **(9, 13)**

q: Solve y = x + 7 and x + y = 27.
answer: Replace y to get 2x + 7 = 27. Then x = 10 and y = 10 + 7. **(10, 17)**

q: Solve y = x + 5 and x + y = 27.
answer: Replace y to get 2x + 5 = 27. Then x = 11 and y = 11 + 5. **(11, 16)**

q: Solve y = x + 7 and x + y = 31.
answer: Replace y to get 2x + 7 = 31. Then x = 12 and y = 12 + 7. **(12, 19)**

q: Solve y = x + 8 and x + y = 38.
answer: Replace y to get 2x + 8 = 38. Then x = 15 and y = 15 + 8. **(15, 23)**

q: Solve y = 3x − 2 and 2x + y = 13.
answer: Then 5x − 2 = 13, so x = 3 and **(3, 7)** works.
:::
