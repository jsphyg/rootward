---
id: alg-count
title: Permutations and combinations
prereqs: [alg-fracprod]
big: The count depends on whether swapping two choices creates a different outcome.
recap: The count depends on whether swapping two choices creates a different outcome. For two distinct ordered choices multiply the number of first choices by the remaining choices. For unordered pairs divide by two. In general divide ordered selections by the number of arrangements of the chosen group.
check:
  q: Choose an unordered pair from 5 students. How many pairs are possible?
  options: ["25", "10", "20"]
  answer: 1
  why: There are 5 × 4 ordered selections. Divide by 2 for the two orders of each pair. That gives **10**.
---

## Unit 13 · Matrices and counting

Picking a captain and deputy gives two orders for each pair of people. Picking an equal pair of representatives counts each pair just once.

## How it works

{{alg-count|Permutations and combinations}} — For two distinct ordered choices multiply the number of first choices by the remaining choices. For unordered pairs divide by two. In general divide ordered selections by the number of arrangements of the chosen group.

:::example
title: Choose an unordered pair from 3 students. How many pairs are possible?

1. There are 3 × 2 ordered selections. Divide by 2 for the two orders of each pair.
   why: For two distinct ordered choices multiply the number of first choices by the remaining choices. For unordered pairs divide by two. In general divide ordered selections by the number of arrangements of the chosen group.
   uses: [alg-fracprod]

2. **3**
   why: The count depends on whether swapping two choices creates a different outcome.
   uses: []
:::

:::practice
q: Choose an unordered pair from 4 students. How many pairs are possible?
answer: There are 4 × 3 ordered selections. Divide by 2 for the two orders of each pair. **6**
:::

:::problems
q: Choose an unordered pair from 2 students. How many pairs are possible?
answer: There are 2 × 1 ordered selections. Divide by 2 for the two orders of each pair. **1**

q: Choose an unordered pair from 6 students. How many pairs are possible?
answer: There are 6 × 5 ordered selections. Divide by 2 for the two orders of each pair. **15**

q: Choose an unordered pair from 7 students. How many pairs are possible?
answer: There are 7 × 6 ordered selections. Divide by 2 for the two orders of each pair. **21**

q: Choose an unordered pair from 8 students. How many pairs are possible?
answer: There are 8 × 7 ordered selections. Divide by 2 for the two orders of each pair. **28**

q: Choose an unordered pair from 9 students. How many pairs are possible?
answer: There are 9 × 8 ordered selections. Divide by 2 for the two orders of each pair. **36**

q: Choose an unordered pair from 10 students. How many pairs are possible?
answer: There are 10 × 9 ordered selections. Divide by 2 for the two orders of each pair. **45**

q: Choose an unordered pair from 11 students. How many pairs are possible?
answer: There are 11 × 10 ordered selections. Divide by 2 for the two orders of each pair. **55**

q: Choose an unordered pair from 12 students. How many pairs are possible?
answer: There are 12 × 11 ordered selections. Divide by 2 for the two orders of each pair. **66**

q: Choose an unordered pair from 13 students. How many pairs are possible?
answer: There are 13 × 12 ordered selections. Divide by 2 for the two orders of each pair. **78**

q: Choose an unordered pair from 14 students. How many pairs are possible?
answer: There are 14 × 13 ordered selections. Divide by 2 for the two orders of each pair. **91**

q: Choose an unordered pair from 15 students. How many pairs are possible?
answer: There are 15 × 14 ordered selections. Divide by 2 for the two orders of each pair. **105**

q: Choose an unordered pair from 16 students. How many pairs are possible?
answer: There are 16 × 15 ordered selections. Divide by 2 for the two orders of each pair. **120**

q: How many ordered podiums of three people can come from five runners?
answer: Choose 5 then 4 then 3 for **60**.
:::
