---
id: alg-opt
title: Linear programming
prereqs: [alg-region, alg-eliminate]
big: A linear score reaches a maximum at a corner of a closed bounded polygon.
recap: A linear score reaches a maximum at a corner of a closed bounded polygon. Evaluate the score at every corner. Along a straight edge it changes steadily or stays flat. Tied adjacent corners mean their whole edge ties.
check:
  q: Maximize 5x + 2y with x ≥ 0, y ≥ 0 and x + y ≤ 3.
  options: ["21", "15", "6"]
  answer: 1
  why: At (0, 0), (3, 0) and (0, 3) the scores are 0, 15 and 6. Choose the largest. That gives **15**.
---

## Unit 5 · Systems and constraints

Suppose two products earn different profits and compete for the same materials. The allowed combinations form a region. Sliding a line of equal profit across it shows the last place it touches.

## How it works

{{alg-opt|Linear programming}} — Evaluate the score at every corner. Along a straight edge it changes steadily or stays flat. Tied adjacent corners mean their whole edge ties.

:::example
title: Maximize 3x + 2y with x ≥ 0, y ≥ 0 and x + y ≤ 4.

1. At (0, 0), (4, 0) and (0, 4) the scores are 0, 12 and 8. Choose the largest.
   why: Evaluate the score at every corner. Along a straight edge it changes steadily or stays flat. Tied adjacent corners mean their whole edge ties.
   uses: [alg-region, alg-eliminate]

2. **12**
   why: A linear score reaches a maximum at a corner of a closed bounded polygon.
   uses: []
:::

:::practice
q: Maximize 4x + 3y with x ≥ 0, y ≥ 0 and x + y ≤ 2.
answer: At (0, 0), (2, 0) and (0, 2) the scores are 0, 8 and 6. Choose the largest. **8**
:::

:::problems
q: Maximize 2x + 1y with x ≥ 0, y ≥ 0 and x + y ≤ 3.
answer: At (0, 0), (3, 0) and (0, 3) the scores are 0, 6 and 3. Choose the largest. **6**

q: Maximize 3x + 1y with x ≥ 0, y ≥ 0 and x + y ≤ 4.
answer: At (0, 0), (4, 0) and (0, 4) the scores are 0, 12 and 4. Choose the largest. **12**

q: Maximize 4x + 2y with x ≥ 0, y ≥ 0 and x + y ≤ 5.
answer: At (0, 0), (5, 0) and (0, 5) the scores are 0, 20 and 10. Choose the largest. **20**

q: Maximize 5x + 3y with x ≥ 0, y ≥ 0 and x + y ≤ 2.
answer: At (0, 0), (2, 0) and (0, 2) the scores are 0, 10 and 6. Choose the largest. **10**

q: Maximize 6x + 2y with x ≥ 0, y ≥ 0 and x + y ≤ 5.
answer: At (0, 0), (5, 0) and (0, 5) the scores are 0, 30 and 10. Choose the largest. **30**

q: Maximize 7x + 4y with x ≥ 0, y ≥ 0 and x + y ≤ 3.
answer: At (0, 0), (3, 0) and (0, 3) the scores are 0, 21 and 12. Choose the largest. **21**

q: Maximize 8x + 3y with x ≥ 0, y ≥ 0 and x + y ≤ 5.
answer: At (0, 0), (5, 0) and (0, 5) the scores are 0, 40 and 15. Choose the largest. **40**

q: Maximize 9x + 4y with x ≥ 0, y ≥ 0 and x + y ≤ 7.
answer: At (0, 0), (7, 0) and (0, 7) the scores are 0, 63 and 28. Choose the largest. **63**

q: Maximize 10x + 7y with x ≥ 0, y ≥ 0 and x + y ≤ 4.
answer: At (0, 0), (4, 0) and (0, 4) the scores are 0, 40 and 28. Choose the largest. **40**

q: Maximize 11x + 5y with x ≥ 0, y ≥ 0 and x + y ≤ 6.
answer: At (0, 0), (6, 0) and (0, 6) the scores are 0, 66 and 30. Choose the largest. **66**

q: Maximize 12x + 7y with x ≥ 0, y ≥ 0 and x + y ≤ 5.
answer: At (0, 0), (5, 0) and (0, 5) the scores are 0, 60 and 35. Choose the largest. **60**

q: Maximize 15x + 8y with x ≥ 0, y ≥ 0 and x + y ≤ 6.
answer: At (0, 0), (6, 0) and (0, 6) the scores are 0, 90 and 48. Choose the largest. **90**

q: Maximize 2x + 2y on x, y ≥ 0 and x + y ≤ 5.
answer: The score is twice x + y. **Every point on the allowed edge x + y = 5 scores 10**.
:::
