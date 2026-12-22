---
id: stat-corr
title: Correlation
prereqs: [stat-scatter, stat-zscore]
big: One number, from −1 to 1, says how closely the dots follow a straight line.
recap: The {{correlation|correlation}} r is between −1 and 1. Its sign gives the direction. The closer it is to −1 or 1, the tighter the dots hug a straight line. An r near 0 means no straight-line pattern, though there may be a curve.
check:
  q: Which correlation shows the strongest straight-line pattern?
  options: ["0.7", "0.1", "−0.9", "0"]
  answer: 2
  why: Strength is how far r is from 0, and −0.9 is furthest. The minus sign only says that the dots go down to the right.
---

## Put a number on it

"Strong" and "weak" mean different things to different people. The {{correlation|correlation}}, written r, gives a number instead.

:::widget corr
caption: The same 60 points each time, moved closer to a line or further from it. Try 0.3. Most people are surprised by how loose it looks.
:::

- **r = 1:** the dots lie exactly on a line going up.
- **r = −1:** exactly on a line going down.
- **r = 0:** no straight-line pattern.
- **In between:** the further from 0, the tighter the line.

The sign is the direction. The distance from 0 is the strength. So r = −0.8 is stronger than r = 0.5.

## Where the number comes from

Change both measurements to z-scores. Now multiply the two z-scores for each case.

- If a case is above the mean on both, the product is positive.
- If it is below the mean on both, the product is positive again.
- If it is above on one and below on the other, the product is negative.

Add the products and divide by n − 1. That is r.

$$r = \frac{\text{sum of } (z_x \times z_y)}{n - 1}$$

**Why it works.** When two things rise together, most products are positive and the total is large. When there is no pattern, positives and negatives cancel.

Here are the five students. The mean of the hours is 3 with standard deviation 1.58. The mean score is 64 with standard deviation 9.67.

| Hours | Score | z for hours | z for score | Product |
|---|---|---|---|---|
| 1 | 52 | −1.265 | −1.241 | 1.570 |
| 2 | 60 | −0.632 | −0.414 | 0.262 |
| 3 | 61 | 0 | −0.310 | 0 |
| 4 | 70 | 0.632 | 0.620 | 0.392 |
| 5 | 77 | 1.265 | 1.344 | 1.700 |

The products add to 3.924. Divide by 4: 3.924 ÷ 4 = 0.981. That is a very strong positive correlation. In practice a calculator does this for you.

## What r does not tell you

- **It has no unit.** Changing inches to centimeters does not change r.
- **It does not care which is across.** Swap the axes and r stays the same.
- **It only sees straight lines.** Dots in a perfect U shape can have r = 0. Always look at the plot.
- **It is not resistant.** One far-off point can create a big r, or destroy one.
- **It is not a percent, and it is not the slope.** A shallow line can have r = 1.

:::example
title: Five values of x are 1, 2, 3, 4, 5 and of y are 2, 4, 5, 4, 5. The standard deviations are 1.581 and 1.225. Find r.

1. The means are 3 and 20 ÷ 5 = 4.
   why: Z-scores measure from the mean.
   uses: [stat-zscore]

2. The distances for x are −2, −1, 0, 1, 2. For y they are −2, 0, 1, 0, 1.
   why: Take each value minus its mean.
   uses: [stat-zscore]

3. Multiply in pairs: 4, 0, 0, 0, 2. They add to 6.
   why: It is quicker to multiply the distances first and divide by the standard deviations at the end.
   uses: []

4. Divide by both standard deviations: 6 ÷ (1.581 × 1.225) ≈ 3.098.
   why: This gives the sum of the products of z-scores.
   uses: [stat-zscore]

5. Divide by n − 1: 3.098 ÷ 4 ≈ **0.77**.
   why: There are 5 pairs.
   uses: []

6. The pattern is positive and fairly strong.
   why: 0.77 is well above 0 but not close to 1.
   uses: [stat-scatter]
:::

:::practice
q: The products of z-scores for 11 cases add to −7. Find r and describe it.
answer: −7 ÷ 10 = **−0.7**. The pattern goes **down** to the right and is **fairly strong**.
:::

:::problems
q: Can r be 1.4?
answer: **No**. It is always from −1 to 1.

q: Which is stronger, r = 0.4 or r = −0.6?
answer: 0.6 is further from 0 than 0.4, so **−0.6**.

q: Every dot is exactly on the line y = 3x + 2. What is r?
answer: They are on a line going up, so **r = 1**.

q: Every dot is on a line that drops 0.1 for each step right. What is r?
answer: They are exactly on a falling line, so **r = −1**. The slope is small, but the fit is perfect.

q: The sum of the products of z-scores is 12 for 16 cases. Find r.
answer: 12 ÷ 15 = **0.8**.

q: The correlation of height in inches with weight in pounds is 0.7. What is it in centimeters and kilograms?
answer: Still **0.7**. Changing units does not change z-scores.

q: r is 0. Can you say that the two variables are unrelated?
answer: **No**. There is no *straight-line* pattern, but there may be a curve. Look at the plot.

q: A headline says, "Correlation of 0.5: half of the effect is explained." What is wrong?
answer: **r is not a percent**. An r of 0.5 describes a medium straight-line pattern. It does not mean half of anything.

q: Nine dots form a loose cloud with r = 0.1. A tenth dot, far up and to the right, makes r = 0.9. What should you report?
answer: Say that **one point creates the pattern**. Give r with and without it, and find out what that case is.

q: For x = 1, 2, 3 and y = 6, 4, 2, find r without a formula.
answer: Each step right drops y by 2, so the dots are exactly on a falling line. **r = −1**.
:::
