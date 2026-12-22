---
id: stat-logistic
title: Logistic regression
prereqs: [stat-odds, stat-multireg]
big: "Fit a straight line to the log-odds. Turn it back into a chance, and you get an S-shaped curve."
recap: "{{logistic-term|Logistic regression}} predicts the chance of a yes: log-odds = a + bx. Then odds = e^(log-odds), and p = odds ÷ (1 + odds). Each step of x multiplies the odds by eᵇ. The prediction always stays between 0 and 1."
check:
  q: Why not use an ordinary line to predict pass (1) or fail (0)?
  options: ["It is too slow", "It needs more than one predictor", "It can predict chances below 0 or above 1", "Lines cannot use the number 0"]
  answer: 2
  why: A line keeps going up forever, so for enough hours it would predict a "chance" of 1.4. The S-curve levels off at 0 and at 1.
---

## A line cannot say yes or no

You know how many hours each student studied and whether they passed. Pass is 1, and fail is 0. You want the *chance* of passing.

Fit an ordinary line, and it breaks. For 1 hour it might say −0.1. For 12 hours it might say 1.5. Neither is a chance.

What you want is a curve that starts near 0, climbs and then flattens out near 1.

:::widget scurve
mode: curve
caption: Each dot is a student. Those at the top passed. Move the middle and the steepness until the curve is high where people passed and low where they failed.
:::

## The trick

Log-odds can be any number. So put the line *there*:

**log-odds = a + bx**

This is {{logistic-term|logistic regression}}. To get a chance, go back in two steps:

1. odds = e^(log-odds)
2. p = odds ÷ (1 + odds)

In one line:

$$p = \frac{1}{1 + e^{-(a+bx)}}$$

The computer chooses *a* and *b* so that the results you actually saw are as likely as possible. It is not least squares, but the aim is the same: the curve that fits best.

## Reading the numbers

Say log-odds = −2.8 + 0.7 × hours.

- **The slope.** Each hour adds 0.7 to the log-odds. So it **multiplies the odds** by e^0.7 ≈ 2.01. Each extra hour about doubles the odds of passing.
- **The middle.** The chance is 50% where the log-odds are 0. That is at 2.8 ÷ 0.7 = 4 hours.
- **One hour does not add a fixed number of points.** Near the middle it adds a lot. Near 0 or 1 it adds almost nothing. Going from 4 to 5 hours raises the chance from 50% to 67%. Going from 9 to 10 raises it from 97.1% to 98.5%.

You can use several predictors, just as in multiple regression. Then each slope is about the log-odds *with the others held fixed*.

## From a chance to a decision

The model gives a chance, such as 0.67. If you need a yes or no, you choose a cutoff. 0.5 is common, but it is not always wise. The next lesson looks at that.

:::example
title: "For loans, log-odds of default = −3 + 0.5 × (number of late payments). Find the chance of default for 0 and for 4 late payments, and explain the 0.5."

1. For 0: log-odds = −3. Odds = e⁻³ ≈ 0.050.
   why: Put 0 in for the late payments and undo the log.
   uses: [stat-odds]

2. p = 0.050 ÷ 1.050 ≈ **0.048**, or about 5%.
   why: Turn the odds into a chance.
   uses: [stat-odds]

3. For 4: log-odds = −3 + 0.5 × 4 = −1. Odds = e⁻¹ ≈ 0.368.
   why: Same steps with 4.
   uses: [stat-odds]

4. p = 0.368 ÷ 1.368 ≈ **0.269**, or about 27%.
   why: Four late payments raise the chance from 5% to 27%.
   uses: [stat-odds]

5. Each late payment multiplies the odds of default by e^0.5 ≈ 1.65.
   why: Adding 0.5 to a log means multiplying by e^0.5. The odds rise by 65%, not the chance.
   uses: [stat-odds]
:::

:::practice
q: "log-odds = −2.8 + 0.7 × hours. Find the chance of passing after 6 hours. Use e^1.4 ≈ 4.06."
answer: −2.8 + 4.2 = 1.4. Odds ≈ 4.06. p = 4.06 ÷ 5.06 ≈ **0.80**.
:::

:::problems
q: The log-odds are 0. What chance does the model predict?
answer: **0.5**.

q: "log-odds = −6 + 2x. For which x is the chance 50%?"
answer: 6 ÷ 2 = **3**.

q: The slope is negative. What happens to the chance as x goes up?
answer: It goes **down**.

q: The slope is 1.1, and e^1.1 ≈ 3.00. What does one more unit of x do to the odds?
answer: It **triples** them.

q: Which of these needs logistic regression: predicting the price of a house, or whether it sells within a month?
answer: **Whether it sells.** That is a yes or no.

q: "log-odds = −1 + 0.02 × age. Find the log-odds and the chance at age 50."
answer: −1 + 1 = **0**, so the chance is **0.5**.

q: "log-odds = −2 + 0.5x₁ − 1.0x₂. Find the chance for x₁ = 6 and x₂ = 1."
answer: −2 + 3 − 1 = 0, so **0.5**.

q: The odds ratio for a treatment is 0.5. What does it do to the odds of getting ill?
answer: It **cuts them in half**.

q: A model says, "Each year of age multiplies the odds of the disease by 1.05." What happens to the odds over 10 years? Use 1.05¹⁰ ≈ 1.63.
answer: They are multiplied by 1.05 ten times: **about 1.63 times** as high.

q: A friend reads "slope 0.7" as "each hour adds 70 percentage points". Correct this.
answer: 0.7 is added to the **log-odds**. It about doubles the odds. How much the chance rises depends on where you start.
:::
