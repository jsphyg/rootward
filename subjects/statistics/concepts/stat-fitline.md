---
id: stat-fitline
title: The line of best fit
prereqs: [stat-corr, algebra:alg-line]
big: Out of all the straight lines you could draw, one makes the total of the squared misses as small as possible.
recap: The {{best-fit|line of best fit}} predicts y from x as ŷ = a + bx. Its slope b is how much the prediction changes for each 1 more in x. It always passes through the point made by the two means.
check:
  q: A line predicts score = 46 + 6 × hours. What does the 6 mean?
  options: ["Each extra hour goes with about 6 more points", "A student who studies 0 hours scores 6", "Studying takes 6 hours", "6% of the score comes from studying"]
  answer: 0
  why: The number multiplying the hours is the slope, so it is points per hour. The score predicted for 0 hours is 46, the other number.
---

## Which line?

The five dots for hours and scores almost make a line. You could draw many lines through them. Try to find the best one yourself.

:::widget scatter
x: 1, 2, 3, 4, 5
y: 52, 60, 61, 70, 77
xname: Hours studied
yname: Score
mode: fit
caption: Each orange square shows one miss, squared. Move the two sliders to make the total as small as you can.
:::

For each dot, measure straight up or down to the line. That is how far off the line's prediction is. Square each miss, and add the squares. The {{best-fit|line of best fit}} is the line with the smallest total. It is also called the **least-squares line**.

**Why square the misses?** Misses above and below the line would cancel if you just added them. Squaring also punishes one big miss more than several small ones.

## Reading the line

For these students, the best line is

$$\hat{y} = 46 + 6x$$

The hat on ŷ, said "y hat", means a *predicted* value and not a real one.

- **Slope, 6:** each extra hour goes with about 6 more points.
- **Intercept, 46:** the line predicts 46 points for 0 hours.

Say the slope with units, and say "goes with". The line describes a pattern. It does not prove that an hour of study adds 6 points.

## Making a prediction

For 3.5 hours: 46 + 6 × 3.5 = 67. The line predicts a score of 67.

**Stay inside the data.** These students studied 1 to 5 hours. For 20 hours, the line predicts 46 + 6 × 20 = 166, on a test out of 100. Predicting far outside the data is called {{extrapolation|extrapolation}}, and it often fails. Nothing tells you that the pattern keeps going.

## Finding it from summary numbers

You can get the line from five numbers: the two means, the two standard deviations, and r.

- **slope = r × (standard deviation of y ÷ standard deviation of x)**
- **intercept = mean of y − slope × mean of x**

**Why the second one works.** The best line always goes through the point (mean of x, mean of y). So start there and walk back to x = 0.

:::example
title: Hours have mean 3 and standard deviation 1.581. Scores have mean 64 and standard deviation 9.670. The correlation is 0.981. Find the line, and predict the score for 4.5 hours.

1. Slope: 0.981 × (9.670 ÷ 1.581) ≈ **6.0**.
   why: Going 1 standard deviation across moves the prediction r standard deviations up.
   uses: [stat-corr]

2. Intercept: 64 − 6 × 3 = **46**.
   why: The line passes through the point of means, (3, 64).
   uses: [algebra:alg-line]

3. The line is ŷ = 46 + 6x.
   why: Put the two numbers in the form of a line.
   uses: [algebra:alg-line]

4. For 4.5 hours: 46 + 6 × 4.5 = **73**.
   why: Replace x with 4.5. It is inside the range of the data, so this is a fair use.
   uses: [algebra:alg-line]
:::

:::practice
q: A line predicts ice cream sales from temperature: ŷ = −120 + 4x, with x in degrees Fahrenheit. Predict sales at 80 degrees and explain the slope.
answer: −120 + 4 × 80 = **200 cones**. Each degree warmer goes with about **4 more cones**.
:::

:::problems
q: For ŷ = 10 + 3x, predict y when x is 5.
answer: 10 + 3 × 5 = **25**.

q: For ŷ = 50 − 2x, predict y when x is 8.
answer: 50 − 2 × 8 = **34**.

q: A line for car price in thousands is ŷ = 25 − 2x, with x in years. Explain the slope.
answer: Each extra year of age goes with a price about **2 thousand dollars lower**.

q: In that line, what does the 25 mean?
answer: The predicted price of a car **0 years old** is 25 thousand dollars.

q: Mean x is 10, mean y is 40 and the slope is 1.5. Find the intercept.
answer: 40 − 1.5 × 10 = **25**.

q: r is 0.5, the standard deviation of x is 2 and of y is 12. Find the slope.
answer: 0.5 × (12 ÷ 2) = **3**.

q: Mean x is 6, mean y is 17, the slope is 2.6. Write the line and predict y at x = 7.
answer: Intercept: 17 − 2.6 × 6 = 1.4. The line is **ŷ = 1.4 + 2.6x**. At 7: 1.4 + 2.6 × 7 = **19.6**.

q: r is 0. What does the best line look like, and what does it predict?
answer: The slope is 0, so the line is **flat at the mean of y**. Whatever x is, the best guess is the mean.

q: A line for a child's height from ages 2 to 10 rises 2.5 inches a year. Should you use it to predict height at 30?
answer: **No**. That is extrapolation. People stop growing, so the pattern does not continue.

q: You use a line to predict height from arm length. A friend wants to predict arm length from height. Can your friend flip your line around?
answer: **No**. Your line makes the misses in height small. Predicting arm length needs its own line, which makes the misses in arm length small. They match only when r is 1 or −1.
:::
