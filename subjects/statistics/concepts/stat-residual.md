---
id: stat-residual
title: Residuals
prereqs: [stat-fitline]
big: A residual is what really happened minus what the line said would happen.
recap: {{residual|Residual}} = actual value − predicted value. Positive means the dot is above the line, so the line guessed too low. If the residuals show a pattern, a straight line is the wrong shape.
check:
  q: A line predicts 58 for a student who scored 60. What is the residual?
  options: ["−2", "118", "0", "2"]
  answer: 3
  why: Take the actual value minus the predicted one, 60 − 58 = 2. It is positive because the student did better than the line said. Getting −2 means subtracting the wrong way around.
---

## How wrong was the line?

The line ŷ = 46 + 6x predicts a score from hours of study. Compare each prediction with the real score.

| Hours | Real score | Predicted | Residual |
|---|---|---|---|
| 1 | 52 | 52 | 0 |
| 2 | 60 | 58 | 2 |
| 3 | 61 | 64 | −3 |
| 4 | 70 | 70 | 0 |
| 5 | 77 | 76 | 1 |

The last column is the {{residual|residual}}.

**residual = actual − predicted**

- **Positive:** the dot is above the line. The line guessed too low.
- **Negative:** the dot is below. The line guessed too high.
- **Zero:** the line got it exactly.

:::widget scatter
x: 1, 2, 3, 4, 5
y: 52, 60, 61, 70, 77
xname: Hours studied
yname: Score
mode: residuals
caption: Each orange segment is a residual. For the best line, the ones above and below add to zero.
:::

*Notice: 0 + 2 − 3 + 0 + 1 = 0. For the best line, residuals always add to 0.*

## The size of a usual miss

Square the residuals and add: 0 + 4 + 9 + 0 + 1 = 14. This is the total that the best line makes as small as possible.

To get the size of a usual miss, divide by n − 2 and take the square root: √(14 ÷ 3) ≈ 2.16 points. It works like a standard deviation, measured from the line and not from the mean.^[n_nminus2]

So a prediction from this line is usually off by about 2 points.

## Look for a pattern

A good line leaves nothing behind but scatter. Plot the residuals against x, and look.

- **No pattern, a shapeless band:** a line was a fair choice.
- **A curve:** the real pattern bends. Use a curve.
- **A fan that gets wider:** predictions are less reliable at one end.

**Why this helps.** On the original plot, a steep line hides small bends. Take the line away, and whatever is left stands out.

:::example
title: A line ŷ = 2.2 + 0.6x was fitted to the points (1, 2), (2, 4), (3, 5), (4, 4) and (5, 5). Find the residuals and check them.

1. Predictions: 2.8, 3.4, 4.0, 4.6 and 5.2.
   why: Put each x into the line. For example, 2.2 + 0.6 × 1 = 2.8.
   uses: [stat-fitline]

2. Residuals: 2 − 2.8 = −0.8, 4 − 3.4 = 0.6, 5 − 4 = 1, 4 − 4.6 = −0.6 and 5 − 5.2 = −0.2.
   why: Actual minus predicted, each time.
   uses: []

3. Sum: −0.8 + 0.6 + 1 − 0.6 − 0.2 = 0.
   why: For the best line, they must add to 0. This catches mistakes.
   uses: []

4. Signs from left to right: below, above, above, below, below.
   why: They go low, high, low. That hints at a curve, though five points are too few to be sure.
   uses: []
:::

:::practice
q: A line for car prices, in thousands, is ŷ = 25 − 2x. A 6-year-old car sells for 15. Find the residual and say what it means.
answer: Predicted: 25 − 2 × 6 = 13. Residual: 15 − 13 = **2**. The car sold for **2 thousand dollars more** than the line predicts for its age.
:::

:::problems
q: Actual 30, predicted 34. Find the residual.
answer: 30 − 34 = **−4**.

q: The residual is 5 and the predicted value is 20. What was the actual value?
answer: 20 + 5 = **25**.

q: A dot is below the line. Is its residual positive or negative?
answer: The actual value is less than the prediction, so **negative**.

q: For ŷ = 10 + 3x, find the residual of the point (4, 25).
answer: Predicted: 10 + 3 × 4 = 22. Residual: 25 − 22 = **3**.

q: Four of the five residuals from a best line are 3, −1, −4 and 1. Find the fifth.
answer: They add to 0. The four add to −1, so the fifth is **1**.

q: The squared residuals of 12 points add to 90. How big is a usual miss?
answer: 90 ÷ (12 − 2) = 9, and √9 = **3**.

q: Residuals from left to right are 4, 1, −2, −3, −2, 1 and 4. What do they tell you?
answer: They go high, low, high, in a U shape. **The real pattern is curved**, so a straight line is the wrong shape.

q: Residuals are tiny for small homes and huge for large homes. What does this mean for predictions?
answer: The residuals fan out. **Predictions for large homes are much less reliable**.

q: The line is ŷ = 1.4 + 2.6x and the points are (2, 7), (4, 11), (6, 18), (8, 21) and (10, 28). Find the residuals.
answer: Predictions: 6.6, 11.8, 17, 22.2 and 27.4. Residuals: 7 − 6.6 = **0.4**, 11 − 11.8 = **−0.8**, 18 − 17 = **1**, 21 − 22.2 = **−1.2** and 28 − 27.4 = **0.6**. They add to 0.

q: You want to find students who did better than their study hours suggest. What do you look for?
answer: Students with **large positive residuals**. Their real scores are well above the line.
:::
