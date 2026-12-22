---
id: stat-rvspread
title: Spread of a random variable
prereqs: [stat-expected, stat-sd]
big: Two bets can have the same average and feel completely different. The spread is the difference.
recap: "The variance of a random variable is the average squared distance from its expected value, with the chances as weights: Var(X) = Σ (x − μ)² × P(X = x). The standard deviation is its square root."
check:
  q: Bet A wins or loses 1 dollar, each with chance 0.5. Bet B wins or loses 100 dollars, each with chance 0.5. What is true?
  options: ["B has a higher expected value", "They are the same bet", "Same expected value, but B has a much larger standard deviation", "A has the larger standard deviation"]
  answer: 2
  why: Both average 0. A's results are always 1 away from 0, and B's are always 100 away. The standard deviations are 1 and 100.
---

## The same average, a different ride

Bet A: you win 1 dollar or lose 1 dollar. Bet B: you win 100 dollars or lose 100 dollars. Each has a 50–50 chance.

Both have an expected value of 0. But nobody would call them the same bet. The expected value says where the center is. It says nothing about how far you can swing.

## The recipe

You know how to find the [[stat-sd|standard deviation]] of data: take each distance from the mean, square it, average the squares and take the root. For a random variable it is the same, with one change. **Each squared distance is weighted by its chance.**

1. Find μ = E(X).
2. For each value, find (x − μ)².
3. Multiply each by its chance, and add. This is the {{variance-rv|variance}}, Var(X).
4. Take the square root. This is the standard deviation, σ.

$$\mathrm{Var}(X) = \sum (x-\mu)^2 \, P(X = x)$$

There is no "n − 1" here. The chances describe the whole long run, not a sample from it, so you know μ exactly.

## Reading the answer

The standard deviation is in the same units as X. It says how far a typical result lands from the average.

If a game has a mean of 2 dollars and a standard deviation of 10, a single play tells you almost nothing about whether the game is good. With a standard deviation of 0.50, one play tells you a lot.

:::example
title: A repair shop gets 0, 1, 2, 3 or 4 phones an hour with chances 0.10, 0.20, 0.35, 0.25 and 0.10. The mean is 2.05. Find the standard deviation.

1. Distances from the mean: −2.05, −1.05, −0.05, 0.95 and 1.95.
   why: Take each value minus 2.05.
   uses: [stat-expected]

2. Squares: 4.2025, 1.1025, 0.0025, 0.9025 and 3.8025.
   why: Squaring makes every distance positive and makes big ones count more.
   uses: [stat-sd]

3. Weighted: 4.2025 × 0.10 + 1.1025 × 0.20 + 0.0025 × 0.35 + 0.9025 × 0.25 + 3.8025 × 0.10 = 1.2475.
   why: Rare values count less, because they happen less.
   uses: [stat-expected]

4. σ = √1.2475 = **1.12 phones**.
   why: The root brings you back from squared phones to phones.
   uses: [stat-sd]

5. So a typical hour is about 1 phone above or below 2.
   why: Say what the number means.
   uses: []
:::

:::practice
q: X is 0 with chance 0.5 and 10 with chance 0.5. Find the mean and standard deviation.
answer: μ = 5. Both values are 5 away, so the variance is 25 × 0.5 + 25 × 0.5 = 25 and **σ = 5**.
:::

:::problems
q: X is always 7. What is its standard deviation?
answer: **0**. It never moves.

q: A bet wins or loses 20 dollars, each with chance 0.5. Find its standard deviation.
answer: μ = 0, and every result is 20 away. **20 dollars**.

q: The variance of X is 49. What is its standard deviation?
answer: √49 = **7**.

q: X is 1, 2 or 3 with chances 0.25, 0.50 and 0.25. Find the mean and variance.
answer: μ = 0.25 + 1.00 + 0.75 = **2**. Var = 1 × 0.25 + 0 × 0.50 + 1 × 0.25 = **0.5**.

q: X is 0 with chance 0.8 and 10 with chance 0.2. Find the mean and standard deviation.
answer: μ = 10 × 0.2 = **2**. Var = 4 × 0.8 + 64 × 0.2 = 3.2 + 12.8 = 16. **σ = 4**.

q: One roll of a fair die has mean 3.5. Find the variance.
answer: Squares: 6.25, 2.25, 0.25, 0.25, 2.25, 6.25. They add to 17.5. 17.5 ÷ 6 ≈ **2.92**. The standard deviation is √2.92 = 1.71.

q: Fund A has a mean return of 6% and a standard deviation of 3%. Fund B has 6% and 15%. Which is riskier, and what does that mean?
answer: **B**. A typical year for B is 15 points above or below 6%, so losing years are common.

q: A lottery ticket has an expected prize of 1 dollar and a standard deviation of 900 dollars. Why is the second number so large?
answer: Almost every ticket wins nothing, and **a very few win an enormous amount**. Those huge distances are squared.

q: Two suppliers both deliver in 5 days on average. One has a standard deviation of 0.5 days, the other 3 days. Which do you choose if being late is costly?
answer: The one with **0.5 days**. The average is the same, but its deliveries stay close to 5 days.
:::
