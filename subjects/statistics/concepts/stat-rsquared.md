---
id: stat-rsquared
title: R-squared
prereqs: [stat-residual]
big: R-squared says how much smaller your squared misses get when you use the line and not just the mean.
recap: {{rsquared|R-squared}} is between 0 and 1. It is the share of the variation in y that the line accounts for. For a straight line it equals the correlation squared. It does not prove that the line is right or that x causes y.
check:
  q: A line has R-squared 0.64. What does that say?
  options: ["64% of the points are on the line", "The line accounts for 64% of the variation in y", "Predictions are 64% accurate", "The slope is 0.64"]
  answer: 1
  why: R-squared compares squared misses with and without the line. It does not count the points on the line, and it is not a score for accuracy.
---

## Better than what?

Suppose you had to guess a student's score and knew nothing about their hours. The best single guess is the mean, 64. How much does the line help?

Add up the squared misses both ways.

| Score | Miss from the mean, squared | Miss from the line, squared |
|---|---|---|
| 52 | 144 | 0 |
| 60 | 16 | 4 |
| 61 | 9 | 9 |
| 70 | 36 | 0 |
| 77 | 169 | 1 |
| Total | 374 | 14 |

Guessing the mean gives a total of 374. Using the line gives 14. The line removed 374 − 14 = 360 of it.

What share is that? 360 ÷ 374 ≈ 0.963.

This is {{rsquared|R-squared}}, written R².

$$R^2 = 1 - \frac{\text{squared misses from the line}}{\text{squared misses from the mean}}$$

So the line accounts for about 96% of the variation in these scores. The other 4% comes from things the line does not know.

## The two ends

- **R² = 1:** every point is on the line. No misses are left.
- **R² = 0:** the line does no better than guessing the mean every time.

## It is r, squared

For a straight line, R² is the {{correlation|correlation}} times itself. Here, r = 0.981, and 0.981² ≈ 0.962. The small difference is only rounding.

This is a good reality check. A correlation of 0.5 sounds healthy, but 0.5² = 0.25. The line removes only a quarter of the variation.

Squaring also loses the sign. An R² of 0.25 could come from r = 0.5 or r = −0.5. Look at the slope to know which.

## What it does not say

- **Not "the model is right".** A line through curved data can have a high R². Check the residuals.
- **Not "x causes y".** Two things can match closely for other reasons.
- **Not "good" or "bad" alone.** In a physics lab, 0.9 may be poor. For predicting what people do, 0.2 can be useful.

:::example
title: Points have y values 2, 4, 5, 4, 5. The best line has residuals −0.8, 0.6, 1, −0.6 and −0.2. Find R².

1. The mean of y is 20 ÷ 5 = 4.
   why: The mean is the guess you would make without the line.
   uses: []

2. Misses from the mean are −2, 0, 1, 0 and 1. Squared and added: 4 + 0 + 1 + 0 + 1 = 6.
   why: This is the total variation in y.
   uses: []

3. Residuals squared and added: 0.64 + 0.36 + 1 + 0.36 + 0.04 = 2.4.
   why: This is what the line leaves behind.
   uses: [stat-residual]

4. R² = 1 − 2.4 ÷ 6 = 1 − 0.4 = **0.6**.
   why: The line leaves 40% of the variation, so it accounts for 60%.
   uses: []
:::

:::practice
q: The squared misses from the mean add to 200. From the line they add to 50. Find R², and say what it means.
answer: 1 − 50 ÷ 200 = **0.75**. The line accounts for **75% of the variation** in y.
:::

:::problems
q: r = 0.9. Find R².
answer: 0.9² = **0.81**.

q: r = −0.7. Find R².
answer: (−0.7)² = **0.49**.

q: R² = 0.36 and the line goes down to the right. Find r.
answer: √0.36 = 0.6, and the slope is negative, so **r = −0.6**.

q: Every point is on the line. What is R²?
answer: There are no misses. **1**.

q: Squared misses are 80 from the mean and 80 from the line. What is R²?
answer: 1 − 80 ÷ 80 = **0**. The line does not help at all.

q: Squared misses are 274 from the mean and 3.6 from the line. Find R².
answer: 3.6 ÷ 274 ≈ 0.013, and 1 − 0.013 = 0.987. So R² is about **0.99**.

q: Model A has r = 0.4 and Model B has r = 0.8. Is B twice as good at removing variation?
answer: A: 0.4² = 0.16. B: 0.8² = 0.64. B removes **four times** as much.

q: R² is 0.95, but the residuals make a clear U. Should you be happy with the line?
answer: **No**. The high R² says the line is close, but the U says that a curve would be better.

q: "Ice cream sales explain 70% of drownings." R² is 0.70. What is wrong with the word "explain"?
answer: R² only says that a line **accounts for 70% of the variation**. Hot weather raises both. Ice cream does not cause drowning.

q: Can R² from the best line be negative?
answer: **No**. The best line is at least as good as a flat line at the mean, so it never adds to the squared misses.
:::
