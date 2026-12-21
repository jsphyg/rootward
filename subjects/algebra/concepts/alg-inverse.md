---
id: alg-inverse
title: Inverse functions
prereqs: [alg-compose]
big: An inverse function sends each output back to its original input.
recap: An inverse function sends each output back to its original input. A function needs distinct outputs for distinct inputs to have an inverse on its range. Swap input and output, solve for the new output, then check by composing.
check:
  q: If f(x) = 5x + 2, find the input that gives 17.
  options: ["87", "3", "15"]
  answer: 1
  why: Undo the addition first. Divide 15 by 5. That gives **3**.
---

## Unit 10 · Transforming and combining functions

A machine that doubles and adds 1 takes 4 to 9. Subtracting 1 and halving takes 9 back to 4. Squaring would lose the original sign unless you restrict the inputs.

## How it works

{{alg-inverse|Inverse functions}} — A function needs distinct outputs for distinct inputs to have an inverse on its range. Swap {{vocab-input|input}} and {{vocab-output|output}}, solve for the new output, then check by composing.

:::example
title: If f(x) = 3x + 2, find the input that gives 14.

1. Undo the addition first. Divide 12 by 3.
   why: A function needs distinct outputs for distinct inputs to have an inverse on its range. Swap input and output, solve for the new output, then check by composing.
   uses: [alg-compose]

2. **4**
   why: An inverse function sends each output back to its original input.
   uses: []
:::

:::practice
q: If f(x) = 4x + 3, find the input that gives 11.
answer: Undo the addition first. Divide 8 by 4. **2**
:::

:::problems
q: If f(x) = 2x + 1, find the input that gives 7.
answer: Undo the addition first. Divide 6 by 2. **3**

q: If f(x) = 3x + 1, find the input that gives 13.
answer: Undo the addition first. Divide 12 by 3. **4**

q: If f(x) = 4x + 2, find the input that gives 22.
answer: Undo the addition first. Divide 20 by 4. **5**

q: If f(x) = 5x + 3, find the input that gives 13.
answer: Undo the addition first. Divide 10 by 5. **2**

q: If f(x) = 6x + 2, find the input that gives 32.
answer: Undo the addition first. Divide 30 by 6. **5**

q: If f(x) = 7x + 4, find the input that gives 25.
answer: Undo the addition first. Divide 21 by 7. **3**

q: If f(x) = 8x + 3, find the input that gives 43.
answer: Undo the addition first. Divide 40 by 8. **5**

q: If f(x) = 9x + 4, find the input that gives 67.
answer: Undo the addition first. Divide 63 by 9. **7**

q: If f(x) = 10x + 7, find the input that gives 47.
answer: Undo the addition first. Divide 40 by 10. **4**

q: If f(x) = 11x + 5, find the input that gives 71.
answer: Undo the addition first. Divide 66 by 11. **6**

q: If f(x) = 12x + 7, find the input that gives 67.
answer: Undo the addition first. Divide 60 by 12. **5**

q: If f(x) = 15x + 8, find the input that gives 98.
answer: Undo the addition first. Divide 90 by 15. **6**

q: Find the inverse of f(x) = (x − 4)/3.
answer: Multiply by 3 and add 4, giving **3x + 4**.
:::
