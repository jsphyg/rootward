---
id: alg-radical
title: Radical equations and extraneous roots
prereqs: [alg-root, alg-domain]
big: Squaring can remove a root but can also hide a sign error.
recap: Squaring can remove a root but can also hide a sign error. Isolate the root and require a nonnegative other side for a principal square root. Square both sides. Substitute every candidate into the original equation.
check:
  q: Solve √(x + 5) = 2.
  options: ["x = -1", "x = 9", "x = -3"]
  answer: 0
  why: Square to get x + 5 = 4. Subtract 5. The original root then gives 2. That gives **x = -1**.
---

## Unit 10 · Transforming and combining functions

The {{vocab-equation|equation}} √x = −3 has no {{vocab-real|real}} solution. Squaring produces 9 as a candidate. Substituting it gives 3, which fails the original test.

## How it works

{{alg-radical|Radical equations and extraneous roots}} — Isolate the root and require a nonnegative other side for a principal square root. Square both sides. Substitute every candidate into the original equation.

:::widget algebra-plot
radical
caption: The left endpoint is the first allowed {{vocab-input|input}}.
:::

:::example
title: Solve √(x + 3) = 2.

1. Square to get x + 3 = 4. Subtract 3. The original root then gives 2.
   why: Isolate the root and require a nonnegative other side for a principal square root. Square both sides. Substitute every candidate into the original equation.
   uses: [alg-root, alg-domain]

2. **x = 1**
   why: Squaring can remove a root but can also hide a sign error.
   uses: []
:::

:::practice
q: Solve √(x + 4) = 3.
answer: Square to get x + 4 = 9. Subtract 4. The original root then gives 3. **x = 5**
:::

:::problems
q: Solve √(x + 2) = 1.
answer: Square to get x + 2 = 1. Subtract 2. The original root then gives 1. **x = -1**

q: Solve √(x + 3) = 1.
answer: Square to get x + 3 = 1. Subtract 3. The original root then gives 1. **x = -2**

q: Solve √(x + 4) = 2.
answer: Square to get x + 4 = 4. Subtract 4. The original root then gives 2. **x = 0**

q: Solve √(x + 5) = 3.
answer: Square to get x + 5 = 9. Subtract 5. The original root then gives 3. **x = 4**

q: Solve √(x + 6) = 2.
answer: Square to get x + 6 = 4. Subtract 6. The original root then gives 2. **x = -2**

q: Solve √(x + 7) = 4.
answer: Square to get x + 7 = 16. Subtract 7. The original root then gives 4. **x = 9**

q: Solve √(x + 8) = 3.
answer: Square to get x + 8 = 9. Subtract 8. The original root then gives 3. **x = 1**

q: Solve √(x + 9) = 4.
answer: Square to get x + 9 = 16. Subtract 9. The original root then gives 4. **x = 7**

q: Solve √(x + 10) = 7.
answer: Square to get x + 10 = 49. Subtract 10. The original root then gives 7. **x = 39**

q: Solve √(x + 11) = 5.
answer: Square to get x + 11 = 25. Subtract 11. The original root then gives 5. **x = 14**

q: Solve √(x + 12) = 7.
answer: Square to get x + 12 = 49. Subtract 12. The original root then gives 7. **x = 37**

q: Solve √(x + 15) = 8.
answer: Square to get x + 15 = 64. Subtract 15. The original root then gives 8. **x = 49**

q: Solve √(x + 2) = x.
answer: Squaring gives (x − 2)(x + 1) = 0. Reject −1 since the root is nonnegative. Keep **x = 2**.
:::
