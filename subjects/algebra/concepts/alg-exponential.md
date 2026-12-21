---
id: alg-exponential
title: Exponential growth and decay
prereqs: [alg-percent, alg-function]
big: A fixed multiplier produces exponential change.
recap: A fixed multiplier produces exponential change. In y = A times b raised to t, A is the start and b is the multiplier per period. A multiplier above one grows the amount. Between zero and one it shrinks it.
check:
  q: Start with 5 cells. Double the count 4 times. Find the result.
  options: ["80", "13", "20"]
  answer: 0
  why: Use 5 × 2⁴. The multiplier across all periods is 16. That gives **80**.
---

## Unit 11 · Exponential and logarithmic models

One bacterium becomes 2, 4, 8 and 16 after equal time steps. The amount added gets larger because it depends on the current population.

## How it works

{{alg-exponential|Exponential growth and decay}} — In y = A times b raised to t, A is the start and b is the multiplier per period. A multiplier above one grows the amount. Between zero and one it shrinks it.

:::widget algebra-plot
exponential
caption: Every curve passes through (0, 1).
:::

:::example
title: Start with 3 cells. Double the count 2 times. Find the result.

1. Use 3 × 2². The multiplier across all periods is 4.
   why: In y = A times b raised to t, A is the start and b is the multiplier per period. A multiplier above one grows the amount. Between zero and one it shrinks it.
   uses: [alg-percent, alg-function]

2. **12**
   why: A fixed multiplier produces exponential change.
   uses: []
:::

:::practice
q: Start with 4 cells. Double the count 3 times. Find the result.
answer: Use 4 × 2³. The multiplier across all periods is 8. **32**
:::

:::problems
q: Start with 2 cells. Double the count 2 times. Find the result.
answer: Use 2 × 2². The multiplier across all periods is 4. **8**

q: Start with 3 cells. Double the count 3 times. Find the result.
answer: Use 3 × 2³. The multiplier across all periods is 8. **24**

q: Start with 4 cells. Double the count 4 times. Find the result.
answer: Use 4 × 2⁴. The multiplier across all periods is 16. **64**

q: Start with 5 cells. Double the count 2 times. Find the result.
answer: Use 5 × 2². The multiplier across all periods is 4. **20**

q: Start with 6 cells. Double the count 3 times. Find the result.
answer: Use 6 × 2³. The multiplier across all periods is 8. **48**

q: Start with 7 cells. Double the count 4 times. Find the result.
answer: Use 7 × 2⁴. The multiplier across all periods is 16. **112**

q: Start with 8 cells. Double the count 2 times. Find the result.
answer: Use 8 × 2². The multiplier across all periods is 4. **32**

q: Start with 9 cells. Double the count 3 times. Find the result.
answer: Use 9 × 2³. The multiplier across all periods is 8. **72**

q: Start with 10 cells. Double the count 4 times. Find the result.
answer: Use 10 × 2⁴. The multiplier across all periods is 16. **160**

q: Start with 11 cells. Double the count 2 times. Find the result.
answer: Use 11 × 2². The multiplier across all periods is 4. **44**

q: Start with 12 cells. Double the count 3 times. Find the result.
answer: Use 12 × 2³. The multiplier across all periods is 8. **96**

q: Start with 15 cells. Double the count 4 times. Find the result.
answer: Use 15 × 2⁴. The multiplier across all periods is 16. **240**

q: A population of 500 shrinks 20% each year. Find it after two years.
answer: Multiply by 0.8 twice to get **320**.
:::
