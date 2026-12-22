---
id: stat-curves
title: Curved fits
prereqs: [stat-rsquared, algebra:alg-fit]
big: "If the misses follow a pattern, the line is the wrong shape."
recap: "Draw the residuals. A random scatter around zero means that the shape is right. A U or an arch means that the data bends. Then try a {{quadratic-fit|quadratic}} or an exponential. A high R² does not prove that a line is the right shape."
check:
  q: A line has R² = 0.96. The residuals are positive at both ends and negative in the middle. What should you do?
  options: ["Keep the line, because R² is high", "Remove the points at the ends", "Try a curve, because the misses follow a pattern", "Conclude that x and y are unrelated"]
  answer: 2
  why: A pattern in the residuals means that the line leaves something out. R² can be high even when the shape is wrong.
---

## A good score for the wrong shape

A car brakes from different speeds. (Made-up data.)

| Speed (mph) | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|
| Braking distance (feet) | 6 | 19 | 46 | 79 | 126 |

The best line is ŷ = −34.8 + 3x, and its R² is 0.958. That sounds excellent. But look at the misses, from left to right:

10.8, −6.2, −9.2, −6.2, 10.8

They are high, low, low, low, high. That is not random. It is a **U**. The line is too low at both ends and too high in the middle. The data bends, and the line cannot.

There is an even simpler sign: at 10 mph, the line predicts −4.8 feet.

:::widget scatter
x: 10,20,30,40,50
y: 6,19,46,79,126
xname: Speed (mph)
yname: Distance (ft)
mode: curve
caption: Switch between the line and the curve. The total squared miss falls from about 395 to about 4.
:::

## Reading the residuals

| What you see | What it means |
|---|---|
| Random scatter around zero | The shape is fine |
| A U or an arch | The data bends. Try a curve |
| A fan that opens up | The spread grows with x |
| One point far away | An outlier. Look into it |

**Always draw the residuals.** They show at a glance what a single number like R² hides.

## Which curve?

Let the subject guide you first, and the data second.

- **Quadratic,** y = a + bx + cx². One bend. It fits when something speeds up steadily, or rises and then falls. Braking distance grows with the *square* of the speed, so this is right here.
- **Exponential,** y = a × bˣ. It fits when something multiplies by the same factor in each step, such as money with interest.
- **Leveling off.** Learning a skill is fast at first and slow later.

A quick test for equal steps of x: if the *differences* between the y-values are about constant, use a line. If the *ratios* are about constant, use an exponential. If the *differences of the differences* are about constant, use a quadratic.

## Curves are dangerous outside the data

A line that is a little wrong drifts away slowly. A curve can shoot off. Fit a quadratic to a child's height from age 2 to 12, and it may predict that the child starts to shrink at 25.

So never stretch a curve far beyond your data.

:::example
title: A savings account is worth 100, 150, 225, 338 and 506 dollars at the end of years 0 to 4. Which shape fits?

1. Differences: 50, 75, 113 and 168. They keep growing.
   why: A line would need about equal differences.
   uses: [algebra:alg-fit]

2. Differences of the differences: 25, 38 and 55. They grow, too.
   why: A quadratic would need these to be about equal.
   uses: [algebra:alg-fit]

3. Ratios: 150 ÷ 100 = 1.5, 225 ÷ 150 = 1.5, 338 ÷ 225 ≈ 1.50, 506 ÷ 338 ≈ 1.50.
   why: Equal ratios point to an exponential.
   uses: [algebra:alg-fit]

4. The model is **y = 100 × 1.5ˣ**.
   why: Start at 100 and multiply by 1.5 each year.
   uses: [algebra:alg-fit]

5. A line would have R² = 0.948 here.
   why: That is high, and the shape is still wrong. This is why you look first.
   uses: [stat-rsquared]
:::

:::practice
q: The residuals from left to right are −4, 1, 5, 6, 4, 0, −5. What does this tell you?
answer: Low, high, low: an **arch**. The data bends downward, so try a curve.
:::

:::problems
q: The residuals are 1, −2, 0, 2, −1, 1, −1. Is the shape fine?
answer: **Yes**. There is no pattern.

q: x goes up in equal steps, and y is 5, 8, 11, 14. Which shape?
answer: The differences are all 3. **A line.**

q: x goes up in equal steps, and y is 2, 6, 18, 54. Which shape?
answer: The ratios are all 3. **An exponential.**

q: x goes up in equal steps, and y is 1, 4, 9, 16. Which shape?
answer: Differences: 3, 5, 7. Their differences: 2, 2. **A quadratic.**

q: The residuals are small on the left and get larger and larger to the right. Is this a U?
answer: **No, it is a fan.** The predictions are less reliable for large x.

q: Happiness rises with sleep up to 8 hours and then falls. What will the correlation of a straight line miss?
answer: It could be **close to zero** although there is a clear link. The line cannot go up and then down.

q: A quadratic fits a company's sales for 5 years very well and predicts sales of zero in year 9. Do you believe it?
answer: **No**. Year 9 is far outside the data, and the curve bends on its own.

q: For the braking data, the quadratic is ŷ = 2.2 − 0.17x + 0.053x². Predict the distance at 35 mph.
answer: 2.2 − 0.17 × 35 + 0.053 × 1,225 = 2.2 − 5.95 + 64.925 = **about 61 feet**.

q: Why is it fair to use that curve at 35 mph but not at 100?
answer: 35 is **inside the data**, between 30 and 40. 100 is twice the highest speed that was tested.

q: A model with a line has R² = 0.93, and one with a curve has 0.94. The residuals of the line show no pattern. Which do you choose?
answer: **The line.** The gain is tiny, there is no sign of a bend, and the simpler model is easier to explain.
:::
