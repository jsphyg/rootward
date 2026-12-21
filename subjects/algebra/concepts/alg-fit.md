---
id: alg-fit
title: Choosing a model from data
prereqs: [alg-exponential, alg-vertex, alg-arith]
big: Equal steps in the input reveal patterns in the output.
recap: Equal steps in the input reveal patterns in the output. Test differences for a line, second differences for a quadratic and ratios of consecutive nonzero values for exponential growth. A short pattern suggests a model. More observations can disprove it.
check:
  q: Continue 5, 10, 20, 40 using a constant ratio.
  options: ["60", "50", "80"]
  answer: 2
  why: Each value doubles. Multiply 40 by 2. That gives **80**.
---

## Unit 14 · Conic sections and synthesis

For equally spaced inputs, 3, 6, 9, 12 has {{vocab-constant|constant}} differences. The list 3, 6, 12, 24 has constant ratios. The list 1, 4, 9, 16 has constant second differences.

## How it works

{{alg-fit|Choosing a model from data}} — Test differences for a line, second differences for a {{vocab-quadratic|quadratic}} and ratios of consecutive nonzero values for exponential growth. A short pattern suggests a model. More observations can disprove it.

:::example
title: Continue 3, 6, 12, 24 using a constant ratio.

1. Each value doubles. Multiply 24 by 2.
   why: Test differences for a line, second differences for a quadratic and ratios of consecutive nonzero values for exponential growth. A short pattern suggests a model. More observations can disprove it.
   uses: [alg-exponential, alg-vertex, alg-arith]

2. **48**
   why: Equal steps in the input reveal patterns in the output.
   uses: []
:::

:::practice
q: Continue 4, 8, 16, 32 using a constant ratio.
answer: Each value doubles. Multiply 32 by 2. **64**
:::

:::problems
q: Continue 2, 4, 8, 16 using a constant ratio.
answer: Each value doubles. Multiply 16 by 2. **32**

q: Continue 6, 12, 24, 48 using a constant ratio.
answer: Each value doubles. Multiply 48 by 2. **96**

q: Continue 7, 14, 28, 56 using a constant ratio.
answer: Each value doubles. Multiply 56 by 2. **112**

q: Continue 8, 16, 32, 64 using a constant ratio.
answer: Each value doubles. Multiply 64 by 2. **128**

q: Continue 9, 18, 36, 72 using a constant ratio.
answer: Each value doubles. Multiply 72 by 2. **144**

q: Continue 10, 20, 40, 80 using a constant ratio.
answer: Each value doubles. Multiply 80 by 2. **160**

q: Continue 11, 22, 44, 88 using a constant ratio.
answer: Each value doubles. Multiply 88 by 2. **176**

q: Continue 12, 24, 48, 96 using a constant ratio.
answer: Each value doubles. Multiply 96 by 2. **192**

q: Continue 13, 26, 52, 104 using a constant ratio.
answer: Each value doubles. Multiply 104 by 2. **208**

q: Continue 14, 28, 56, 112 using a constant ratio.
answer: Each value doubles. Multiply 112 by 2. **224**

q: Continue 15, 30, 60, 120 using a constant ratio.
answer: Each value doubles. Multiply 120 by 2. **240**

q: Continue 16, 32, 64, 128 using a constant ratio.
answer: Each value doubles. Multiply 128 by 2. **256**

q: At equal time steps, observations read 1, 4, 9, 16. Predict the next quadratic value.
answer: Differences 3, 5, 7 increase by 2. Add 9 to get **25**.
:::
