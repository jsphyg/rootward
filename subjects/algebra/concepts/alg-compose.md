---
id: alg-compose
title: Composition of functions
prereqs: [alg-domain]
big: Composition sends the output of one function into another.
recap: Composition sends the output of one function into another. For f(g(x)), find g(x) first. It must be a valid input to f. Swapping the order can change both the value and the domain.
check:
  q: Let f(x) = 5x and g(x) = x + 2. Find f(g(3)).
  options: ["17", "15", "25"]
  answer: 2
  why: First g(3) = 5. Now multiply by 5. That gives **25**.
---

## Unit 10 · Transforming and combining functions

A store takes 5 dollars off and then doubles your points. Starting with 20 gives 30 points. Reversing the steps would give 35.

## How it works

{{alg-compose|Composition of functions}} — For f(g(x)), find g(x) first. It must be a valid {{vocab-input|input}} to f. Swapping the order can change both the value and the domain.

:::example
title: Let f(x) = 3x and g(x) = x + 2. Find f(g(4)).

1. First g(4) = 6. Now multiply by 3.
   why: For f(g(x)), find g(x) first. It must be a valid input to f. Swapping the order can change both the value and the domain.
   uses: [alg-domain]

2. **18**
   why: Composition sends the output of one function into another.
   uses: []
:::

:::practice
q: Let f(x) = 4x and g(x) = x + 3. Find f(g(2)).
answer: First g(2) = 5. Now multiply by 4. **20**
:::

:::problems
q: Let f(x) = 2x and g(x) = x + 1. Find f(g(3)).
answer: First g(3) = 4. Now multiply by 2. **8**

q: Let f(x) = 3x and g(x) = x + 1. Find f(g(4)).
answer: First g(4) = 5. Now multiply by 3. **15**

q: Let f(x) = 4x and g(x) = x + 2. Find f(g(5)).
answer: First g(5) = 7. Now multiply by 4. **28**

q: Let f(x) = 5x and g(x) = x + 3. Find f(g(2)).
answer: First g(2) = 5. Now multiply by 5. **25**

q: Let f(x) = 6x and g(x) = x + 2. Find f(g(5)).
answer: First g(5) = 7. Now multiply by 6. **42**

q: Let f(x) = 7x and g(x) = x + 4. Find f(g(3)).
answer: First g(3) = 7. Now multiply by 7. **49**

q: Let f(x) = 8x and g(x) = x + 3. Find f(g(5)).
answer: First g(5) = 8. Now multiply by 8. **64**

q: Let f(x) = 9x and g(x) = x + 4. Find f(g(7)).
answer: First g(7) = 11. Now multiply by 9. **99**

q: Let f(x) = 10x and g(x) = x + 7. Find f(g(4)).
answer: First g(4) = 11. Now multiply by 10. **110**

q: Let f(x) = 11x and g(x) = x + 5. Find f(g(6)).
answer: First g(6) = 11. Now multiply by 11. **121**

q: Let f(x) = 12x and g(x) = x + 7. Find f(g(5)).
answer: First g(5) = 12. Now multiply by 12. **144**

q: Let f(x) = 15x and g(x) = x + 8. Find f(g(6)).
answer: First g(6) = 14. Now multiply by 15. **210**

q: For f(x) = x² and g(x) = x − 3, compare both orders at 2.
answer: Squaring −1 gives 1. Subtracting 3 from 4 also gives 1. **The outputs agree at 2**, though the rules differ.
:::
