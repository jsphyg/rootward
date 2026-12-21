---
id: alg-absbounds
title: Absolute value inequalities
prereqs: [alg-absolute, alg-interval]
big: A distance limit picks out points near a center or beyond it.
recap: A distance limit picks out points near a center or beyond it. A distance below a limit gives the inside interval. A distance above it gives two outside pieces joined by or. Equality includes the boundary.
check:
  q: Solve abs(x − 5) ≤ 2.
  options: ["(3, 7)", "[−2, 2]", "[3, 7]"]
  answer: 2
  why: Use −2 ≤ x − 5 ≤ 2. Add 5 throughout. That gives **[3, 7]**.
---

## Unit 3 · Inequalities and distance

A machine can miss a 10 mm target by at most 2 mm. Both 8 and 12 pass inspection. A value beyond either end fails.

## How it works

{{alg-absbounds|Absolute value inequalities}} — A distance below a limit gives the inside interval. A distance above it gives two outside pieces joined by or. Equality includes the boundary.

:::widget algebra-plot
absbounds
caption: The horizontal guide cuts the V at both endpoints.
:::

:::example
title: Solve abs(x − 3) ≤ 2.

1. Use −2 ≤ x − 3 ≤ 2. Add 3 throughout.
   why: A distance below a limit gives the inside interval. A distance above it gives two outside pieces joined by or. Equality includes the boundary.
   uses: [alg-absolute, alg-interval]

2. **[1, 5]**
   why: A distance limit picks out points near a center or beyond it.
   uses: []
:::

:::practice
q: Solve abs(x − 4) ≤ 3.
answer: Use −3 ≤ x − 4 ≤ 3. Add 4 throughout. **[1, 7]**
:::

:::problems
q: Solve abs(x − 2) ≤ 1.
answer: Use −1 ≤ x − 2 ≤ 1. Add 2 throughout. **[1, 3]**

q: Solve abs(x − 3) ≤ 1.
answer: Use −1 ≤ x − 3 ≤ 1. Add 3 throughout. **[2, 4]**

q: Solve abs(x − 4) ≤ 2.
answer: Use −2 ≤ x − 4 ≤ 2. Add 4 throughout. **[2, 6]**

q: Solve abs(x − 5) ≤ 3.
answer: Use −3 ≤ x − 5 ≤ 3. Add 5 throughout. **[2, 8]**

q: Solve abs(x − 6) ≤ 2.
answer: Use −2 ≤ x − 6 ≤ 2. Add 6 throughout. **[4, 8]**

q: Solve abs(x − 7) ≤ 4.
answer: Use −4 ≤ x − 7 ≤ 4. Add 7 throughout. **[3, 11]**

q: Solve abs(x − 8) ≤ 3.
answer: Use −3 ≤ x − 8 ≤ 3. Add 8 throughout. **[5, 11]**

q: Solve abs(x − 9) ≤ 4.
answer: Use −4 ≤ x − 9 ≤ 4. Add 9 throughout. **[5, 13]**

q: Solve abs(x − 10) ≤ 7.
answer: Use −7 ≤ x − 10 ≤ 7. Add 10 throughout. **[3, 17]**

q: Solve abs(x − 11) ≤ 5.
answer: Use −5 ≤ x − 11 ≤ 5. Add 11 throughout. **[6, 16]**

q: Solve abs(x − 12) ≤ 7.
answer: Use −7 ≤ x − 12 ≤ 7. Add 12 throughout. **[5, 19]**

q: Solve abs(x − 15) ≤ 8.
answer: Use −8 ≤ x − 15 ≤ 8. Add 15 throughout. **[7, 23]**

q: Solve abs(x + 2) > 3.
answer: Use x + 2 < −3 or x + 2 > 3. This gives **x < −5 or x > 1**.
:::
