---
id: alg-complete
title: Completing the square
prereqs: [alg-squaretrin, alg-sqrtquad]
big: Adding the missing corner turns a quadratic into a square.
recap: Adding the missing corner turns a quadratic into a square. For a leading coefficient of one, halve the middle coefficient and square it. Add the same amount to both sides of an equation. First divide through if needed.
check:
  q: Solve x² + 4x = 21.
  options: ["-3 and 7", "3 only", "-7 and 3"]
  answer: 2
  why: Add 4 on both sides. Now (x + 2)² = 25, so x + 2 = ±5. That gives **-7 and 3**.
---

## Unit 8 · Quadratics and complex numbers

Arrange x² and two strips of width 3 into an almost-square. The missing corner has area 9. Adding it makes a complete square of side x + 3.

## How it works

{{alg-complete|Completing the square}} — For a leading {{vocab-coefficient|coefficient}} of one, halve the middle coefficient and square it. Add the same amount to both sides of an {{vocab-equation|equation}}. First divide through if needed.

:::example
title: Solve x² + 4x = 5.

1. Add 4 on both sides. Now (x + 2)² = 9, so x + 2 = ±3.
   why: For a leading coefficient of one, halve the middle coefficient and square it. Add the same amount to both sides of an equation. First divide through if needed.
   uses: [alg-squaretrin, alg-sqrtquad]

2. **-5 and 1**
   why: Adding the missing corner turns a quadratic into a square.
   uses: []
:::

:::practice
q: Solve x² + 6x = 7.
answer: Add 9 on both sides. Now (x + 3)² = 16, so x + 3 = ±4. **-7 and 1**
:::

:::problems
q: Solve x² + 2x = 3.
answer: Add 1 on both sides. Now (x + 1)² = 4, so x + 1 = ±2. **-3 and 1**

q: Solve x² + 2x = 8.
answer: Add 1 on both sides. Now (x + 1)² = 9, so x + 1 = ±3. **-4 and 2**

q: Solve x² + 4x = 12.
answer: Add 4 on both sides. Now (x + 2)² = 16, so x + 2 = ±4. **-6 and 2**

q: Solve x² + 6x = 16.
answer: Add 9 on both sides. Now (x + 3)² = 25, so x + 3 = ±5. **-8 and 2**

q: Solve x² + 4x = 32.
answer: Add 4 on both sides. Now (x + 2)² = 36, so x + 2 = ±6. **-8 and 4**

q: Solve x² + 8x = 33.
answer: Add 16 on both sides. Now (x + 4)² = 49, so x + 4 = ±7. **-11 and 3**

q: Solve x² + 6x = 55.
answer: Add 9 on both sides. Now (x + 3)² = 64, so x + 3 = ±8. **-11 and 5**

q: Solve x² + 8x = 65.
answer: Add 16 on both sides. Now (x + 4)² = 81, so x + 4 = ±9. **-13 and 5**

q: Solve x² + 14x = 51.
answer: Add 49 on both sides. Now (x + 7)² = 100, so x + 7 = ±10. **-17 and 3**

q: Solve x² + 10x = 96.
answer: Add 25 on both sides. Now (x + 5)² = 121, so x + 5 = ±11. **-16 and 6**

q: Solve x² + 14x = 95.
answer: Add 49 on both sides. Now (x + 7)² = 144, so x + 7 = ±12. **-19 and 5**

q: Solve x² + 16x = 161.
answer: Add 64 on both sides. Now (x + 8)² = 225, so x + 8 = ±15. **-23 and 7**

q: Write x² − 6x + 2 as a square plus a constant.
answer: Add and subtract 9 to get **(x − 3)² − 7**.
:::
