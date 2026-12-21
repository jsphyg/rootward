---
id: alg-shift
title: Function transformations
prereqs: [alg-function, alg-absolute]
big: Changing the input moves a graph horizontally and changing the output moves it vertically.
recap: Changing the input moves a graph horizontally and changing the output moves it vertically. Track one known point. In y = A f(x − h) + k, move its x coordinate by h, multiply its old height by A and add k. Negative A reflects across the horizontal axis before the shift.
check:
  q: If f(0) = 2, find g(5) for g(x) = 3f(x − 5) + 5.
  options: ["7", "11", "6"]
  answer: 1
  why: The inside becomes 0. Replace f(0) by 2, then multiply by 3 and add 5. That gives **11**.
---

## Unit 10 · Transforming and combining functions

A landmark at {{vocab-input|input}} 0 moves to input 3 in f(x − 3). The new input must reach 3 before the inside becomes zero again.

## How it works

{{alg-shift|Function transformations}} — Track one known point. In y = A f(x − h) + k, move its x coordinate by h, multiply its old height by A and add k. Negative A reflects across the horizontal axis before the shift.

:::widget algebra-plot
shift
caption: A positive shift moves the bottom right.
:::

:::example
title: If f(0) = 2, find g(3) for g(x) = 4f(x − 3) + 3.

1. The inside becomes 0. Replace f(0) by 2, then multiply by 4 and add 3.
   why: Track one known point. In y = A f(x − h) + k, move its x coordinate by h, multiply its old height by A and add k. Negative A reflects across the horizontal axis before the shift.
   uses: [alg-function, alg-absolute]

2. **11**
   why: Changing the input moves a graph horizontally and changing the output moves it vertically.
   uses: []
:::

:::practice
q: If f(0) = 3, find g(4) for g(x) = 2f(x − 4) + 4.
answer: The inside becomes 0. Replace f(0) by 3, then multiply by 2 and add 4. **10**
:::

:::problems
q: If f(0) = 1, find g(2) for g(x) = 3f(x − 2) + 2.
answer: The inside becomes 0. Replace f(0) by 1, then multiply by 3 and add 2. **5**

q: If f(0) = 1, find g(3) for g(x) = 4f(x − 3) + 3.
answer: The inside becomes 0. Replace f(0) by 1, then multiply by 4 and add 3. **7**

q: If f(0) = 2, find g(4) for g(x) = 5f(x − 4) + 4.
answer: The inside becomes 0. Replace f(0) by 2, then multiply by 5 and add 4. **14**

q: If f(0) = 3, find g(5) for g(x) = 2f(x − 5) + 5.
answer: The inside becomes 0. Replace f(0) by 3, then multiply by 2 and add 5. **11**

q: If f(0) = 2, find g(6) for g(x) = 5f(x − 6) + 6.
answer: The inside becomes 0. Replace f(0) by 2, then multiply by 5 and add 6. **16**

q: If f(0) = 4, find g(7) for g(x) = 3f(x − 7) + 7.
answer: The inside becomes 0. Replace f(0) by 4, then multiply by 3 and add 7. **19**

q: If f(0) = 3, find g(8) for g(x) = -5f(x − 8) + 8.
answer: The inside becomes 0. Replace f(0) by 3, then multiply by -5 and add 8. **-7**

q: If f(0) = 4, find g(9) for g(x) = -7f(x − 9) + 9.
answer: The inside becomes 0. Replace f(0) by 4, then multiply by -7 and add 9. **-19**

q: If f(0) = 7, find g(10) for g(x) = -4f(x − 10) + 10.
answer: The inside becomes 0. Replace f(0) by 7, then multiply by -4 and add 10. **-18**

q: If f(0) = 5, find g(11) for g(x) = -6f(x − 11) + 11.
answer: The inside becomes 0. Replace f(0) by 5, then multiply by -6 and add 11. **-19**

q: If f(0) = 7, find g(12) for g(x) = -5f(x − 12) + 12.
answer: The inside becomes 0. Replace f(0) by 7, then multiply by -5 and add 12. **-23**

q: If f(0) = 8, find g(15) for g(x) = -6f(x − 15) + 15.
answer: The inside becomes 0. Replace f(0) by 8, then multiply by -6 and add 15. **-33**

q: Move (2, 3) under y = −2f(x + 1) + 5.
answer: Move left one and change 3 to −6 + 5. The new point is **(1, −1)**.
:::
