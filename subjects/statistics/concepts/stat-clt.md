---
id: stat-clt
title: The central limit theorem
prereqs: [stat-se, stat-normal]
big: Averages of large samples follow a bell curve, even when the data itself does not.
recap: "The {{clt|central limit theorem}}: for random samples that are large enough, the sample mean is close to normal, with mean μ and standard error σ ÷ √n. This holds whatever the shape of the population. So you can find probabilities for averages with z-scores."
check:
  q: Incomes are very lopsided. You take many random samples of 200 people and plot the averages. What shape do you see?
  options: ["Close to a bell curve", "As lopsided as the incomes", "Flat", "It depends on who is in the first sample"]
  answer: 0
  why: The averages are close to normal even though the incomes are not. The incomes themselves stay lopsided. Taking a larger sample does not change that.
---

## The most useful surprise in statistics

Waiting times are lopsided: many short ones, a few very long. Dice are flat. Coin tosses have only two values. None of them looks like a bell.

Now take samples and average them.

:::widget sampler
shape: skew
n: 1
caption: Start with samples of 1, which show the lopsided waiting times themselves. Then raise the sample size and watch the averages turn into a bell.
:::

With samples of 1, you see the raw, lopsided shape. With 5, it is softer. With 50, it is nearly a perfect bell.

This is the {{clt|central limit theorem}}. **For large enough random samples, the averages are close to normal, whatever the population looks like.** You already know the center and the spread of that bell:

- Center: the true mean, μ
- Spread: the standard error, σ ÷ √n

## Why does this happen?

For an average to be extreme, nearly every value in the sample must be extreme *in the same direction*. That is rare. A middling average can come about in a huge number of ways. The rare long wait gets diluted by many short ones. The more values you average, the stronger this becomes.

## How large is large enough?

It depends on the shape.

- Already bell-shaped data: any size works.
- Roughly symmetric data: 10 to 15 is often enough.
- Lopsided data: **30** is a common rule of thumb.
- Extremely lopsided data, with rare giant values: you may need hundreds or thousands.

## What it does not say

It says nothing about the *data*. A sample of 10,000 incomes is just as lopsided as a sample of 100. Only the **averages** become normal.

It does not fix a biased sample either. You get a beautiful bell, centered on the wrong number.

## What it gives you

You can now answer questions about an average with a z-score, even if you do not know the shape of the population:

**z = (x̄ − μ) ÷ (σ ÷ √n)**

:::example
title: Phone calls to a help desk last 25 minutes on average with a standard deviation of 20. They are very lopsided. What is the chance that 64 random calls average more than 30 minutes?

1. The data is lopsided, but n = 64 is more than 30.
   why: The average is close to normal, so the bell curve can be used for it.
   uses: [stat-normal]

2. SE = 20 ÷ √64 = 2.5.
   why: The question is about an average, so use the spread of averages, not of single calls.
   uses: [stat-se]

3. z = (30 − 25) ÷ 2.5 = 2.
   why: Count how many standard errors 30 is above the mean.
   uses: [stat-se]

4. The share above z = 2 is about **2.5%**, or 2.3% from a table.
   why: Read it from the bell curve.
   uses: [stat-normal]

5. For a *single* call, you could not do this.
   why: Single calls are lopsided, so the bell curve gives wrong answers for them.
   uses: []
:::

:::practice
q: Bags of flour have a mean of 1,000 g and a standard deviation of 12 g. A box holds 36 bags. What is the standard error of the average, and between what values do about 95% of box averages fall?
answer: 12 ÷ 6 = 2 g. 1,000 ± 2 × 2: **996 to 1,004 g**.
:::

:::problems
q: You average 100 dice rolls, many times over. What shape do the averages have?
answer: **Close to a bell curve.**

q: You roll one die 10,000 times and draw a histogram of the rolls. What shape do you get?
answer: **Flat**. These are single rolls, not averages.

q: μ = 50, σ = 10, n = 25. Give the mean and standard error of the sample average.
answer: **50**, and 10 ÷ 5 = **2**.

q: For those samples, what is the z-score of an average of 53?
answer: (53 − 50) ÷ 2 = **1.5**.

q: μ = 40, σ = 12, n = 36. Find the chance that the average is below 38.
answer: SE = 2. z = (38 − 40) ÷ 2 = −1. **About 16%.**

q: For the same population, what is the chance that the average is between 36 and 44?
answer: z from −2 to 2. **About 95%.**

q: A student uses σ = 12 instead of the standard error for a question about the average of 36 values. What happens?
answer: z comes out **6 times too small**. Unusual averages will look ordinary.

q: A friend says, "With a large sample, the data becomes normal." Correct this.
answer: The **averages** become normal. The data keeps its own shape.

q: House prices in a city have a few giant values. An analyst uses n = 30 and trusts the bell curve. What do you say?
answer: 30 may be **too few** for such lopsided data. One giant price can still pull the average far off.

q: An elevator holds 16 people and 1,200 kg. People weigh 70 kg on average with a standard deviation of 12. What is the chance that 16 random people are too heavy?
answer: The limit is 1,200 ÷ 16 = 75 kg on average. SE = 12 ÷ 4 = 3. z = 5 ÷ 3 ≈ 1.67. **About 5%.**
:::
