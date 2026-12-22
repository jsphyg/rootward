---
id: stat-logfit
title: Straightening a curve with logs
prereqs: [stat-curves, algebra:alg-natural]
big: "Logs turn multiplying into adding. So growth by a steady percent becomes a straight line."
recap: "If y multiplies by the same factor for each step of x, then ln y against x is a straight line. Fit the line ln ŷ = a + bx, then undo the log: ŷ = eᵃ × (eᵇ)ˣ. Each step of x multiplies y by eᵇ."
check:
  q: The fitted line is ln ŷ = 2 + 0.10x. What happens to y when x goes up by 1?
  options: ["It goes up by 0.10", "It goes up by 2", "It is multiplied by about 1.105, so it rises by about 10.5%", "It is multiplied by 10"]
  answer: 2
  why: Adding 0.10 to ln y multiplies y by e^0.10, which is about 1.105. The 0.10 is added to the log, not to y.
---

## Why take a log?

Something doubles every month: 1, 2, 4, 8, 16. On a chart it is flat at first and then shoots up. You cannot fit a line to it.

Now take the natural log of each value: 0, 0.69, 1.39, 2.08, 2.77. The steps are all 0.69. It is a straight line!

*Why?* Multiplying by 2 becomes **adding ln 2**. Logs turn equal *ratios* into equal *steps*, and equal steps make a line.

## The method

1. Take ln of every y.
2. Fit an ordinary line to the pairs (x, ln y).
3. Undo the log to return to y.

If the line is ln ŷ = a + bx, raise e to both sides:

$$\hat{y} = e^{a} \cdot \left(e^{b}\right)^{x}$$

- **eᵃ** is the predicted value at x = 0.
- **eᵇ** is the growth factor for each step.

## Reading the slope

For small slopes there is a shortcut: **b is close to the percent growth.** If b = 0.03, then e^0.03 ≈ 1.030, or 3.0% a step. For b = 0.10 it is 10.5%. For larger slopes, work out eᵇ properly.

## Logs also help with long tails

Incomes, city sizes and house prices have long right tails. Their *logs* are often close to bell-shaped. A log pulls in giant values and spreads out small ones. From 10,000 to 100,000 is the same step as from 100,000 to 1,000,000: ten times.

On a chart with a **log scale**, equal distances mean equal ratios. If a line on such a chart is straight, the growth rate is steady. If it bends down, growth is slowing, even if the numbers are still rising.

## Two warnings

- Logs need **positive** numbers. ln 0 does not exist.
- When you undo the log, a small error in the log becomes a *percent* error in y. An error of 0.10 in ln y is about 10% of y.

:::example
title: A video's views in weeks 0 to 4 are 205, 290, 430, 600 and 880. Fit a growth curve, and predict week 5.

1. Take logs: 5.32, 5.67, 6.06, 6.40 and 6.78.
   why: The steps are 0.35, 0.39, 0.34 and 0.38, nearly equal. So a line fits the logs.
   uses: [algebra:alg-natural]

2. The best line is ln ŷ = 5.32 + 0.365x.
   why: Fit it with the usual formula or with software.
   uses: [stat-curves]

3. Start: e^5.32 ≈ 204. Factor: e^0.365 ≈ 1.44.
   why: Undo the log for each part.
   uses: [algebra:alg-natural]

4. ŷ = 204 × 1.44ˣ. Views grow by **about 44% a week**.
   why: Multiplying by 1.44 is adding 44%.
   uses: []

5. Week 5: 5.32 + 0.365 × 5 = 7.145, and e^7.145 ≈ 1,268.
   why: Predict the log first, then undo it.
   uses: [algebra:alg-natural]

6. **About 1,300 views**, if the growth goes on. It will not go on forever.
   why: No video can gain 44% a week for years. There are only so many people.
   uses: [stat-curves]
:::

:::practice
q: ln ŷ = 3 + 0.2x. Find the starting value and the growth factor. Use e³ ≈ 20.1 and e^0.2 ≈ 1.22.
answer: Start **20.1**, factor **1.22**. So ŷ = 20.1 × 1.22ˣ, growing 22% a step.
:::

:::problems
q: y triples with each step of x. By how much does ln y go up each step?
answer: ln 3 ≈ **1.10**.

q: The slope of ln y against x is 0.04. About what percent does y grow per step?
answer: **About 4%.**

q: The slope of ln y is −0.05. What happens to y?
answer: It **falls by about 5%** with each step. e^−0.05 ≈ 0.951.

q: Can you take logs of the values 0, 4 and 9?
answer: **No**. ln 0 does not exist.

q: On a log scale, a town's population is a straight line going up. What does this say?
answer: It grows by **the same percent** each year.

q: On a log scale, a curve still rises but bends to the right. What is happening?
answer: **The growth rate is falling.** The numbers still go up, but by a smaller percent each time.

q: ln ŷ = 6 − 0.1x. Predict y at x = 10. Use e⁵ ≈ 148.
answer: 6 − 1 = 5. **About 148.**

q: y is multiplied by 1.07 each year. After how many years does it double? Use ln 2 ≈ 0.693 and ln 1.07 ≈ 0.0677.
answer: 0.693 ÷ 0.0677 ≈ **10.2 years**.

q: Someone fits ln ŷ = 2 + 0.7x and says, "Each step adds 70%." Correct this. Use e^0.7 ≈ 2.01.
answer: Each step **doubles** y. The shortcut "slope = percent" works only for small slopes.

q: City sizes run from 2,000 to 8 million. Why would you draw their histogram on a log scale?
answer: On an ordinary scale, almost every city is **squeezed into the first bar**. With logs, small and large cities can both be seen.
:::
