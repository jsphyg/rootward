---
id: stat-normal
title: The normal distribution
prereqs: [stat-density, stat-zscore]
big: Two numbers, a center and a spread, are all you need to draw the bell curve.
recap: "The {{normal|normal distribution}} is a symmetric bell-shaped density curve. The mean μ sets where the peak is. The standard deviation σ sets how wide it is. Turning values into z-scores turns every normal curve into the same one: mean 0 and standard deviation 1."
check:
  q: Two normal curves have the same mean. One has twice the standard deviation of the other. How do they differ?
  options: ["It is wider and lower", "It is wider and just as tall", "It is shifted to the right", "It is taller"]
  answer: 0
  why: Both have an area of 1. If a curve gets wider, it must get lower. The mean is the same, so the peak does not move sideways.
---

## A shape that keeps turning up

Measure the height of thousands of women, the weight of thousands of apples of one kind, or the small errors of a careful instrument. Draw the histograms. Again and again, you get nearly the same shape: a hill in the middle, falling away evenly on both sides.

This is the {{normal|normal distribution}}, or bell curve.

It has two dials.

- **μ, the mean,** slides the hill left or right.
- **σ, the standard deviation,** makes it wide or narrow.

:::widget bell
mode: params
caption: The dashed curve has mean 0 and standard deviation 1. Change the mean and the curve slides. Change the standard deviation and it stretches. The area stays 1.
:::

## What the shape tells you

- It is **symmetric**. The mean, the median and the peak are all in the same place.
- Values **near the mean** are common. Values far away are rare, and they get rare *fast*.
- It never quite touches zero. But beyond about 4 standard deviations, almost nothing is left.
- σ is something you can see: it is the distance from the middle to the point where the curve stops bending down and starts to flatten out.

## Why is it so common?

Your height is the result of many small pushes: hundreds of genes, food, sleep, luck. Some push up, and some push down. When many small, separate effects *add up*, extremes need nearly all of them to push the same way. That is rare. The middle can be reached in a huge number of ways.

So sums of many small effects tend to look like a bell. A later lesson, the central limit theorem, makes this precise.

## One curve for them all

Convert each value to a [[stat-zscore|z-score]]: z = (value − mean) ÷ standard deviation. Then every normal curve turns into the same one, with mean 0 and standard deviation 1. This is the {{standard-normal|standard normal}}.

That is why one table of areas is enough for heights, weights and test scores.

## It is a model, not a law

Real data is never perfectly normal. Heights cannot be negative, but the curve technically goes on forever. And many things are not even close: incomes, waiting times, house prices, city sizes. "Normal" is only a name. It does not mean "how things should be".

:::example
title: Apples from one orchard have a mean weight of 150 g and a standard deviation of 20 g, and the weights are close to normal. Pears have a mean of 180 g and a standard deviation of 10 g. Which is more unusual: an apple of 190 g or a pear of 198 g?

1. The apple: z = (190 − 150) ÷ 20 = 2.
   why: Count how many standard deviations it is above its own mean.
   uses: [stat-zscore]

2. The pear: z = (198 − 180) ÷ 10 = 1.8.
   why: Use the pear's own mean and spread.
   uses: [stat-zscore]

3. **The apple** is more unusual.
   why: Both curves become the same standard curve, and 2 is farther into the tail than 1.8.
   uses: [stat-density]
:::

:::practice
q: A normal curve has its peak at 70. What are its mean and its median? What share of the area is above 70?
answer: Both are **70**, because the curve is symmetric. **Half** of the area is above it.
:::

:::problems
q: Which number moves the curve sideways?
answer: **The mean, μ.**

q: Which number makes it wider?
answer: **The standard deviation, σ.**

q: A normal curve has mean 40. P(X > 52) = 0.10. What is P(X < 28)?
answer: 28 is as far below 40 as 52 is above. By symmetry, **0.10**.

q: For that curve, what is P(28 < X < 52)?
answer: 1 − 0.10 − 0.10 = **0.80**.

q: What are the mean and standard deviation of the standard normal curve?
answer: **0 and 1.**

q: Scores have mean 500 and standard deviation 100. Find the z-score of 640.
answer: (640 − 500) ÷ 100 = **1.4**.

q: Would you expect the prices of houses in a city to be normal?
answer: **No**. A few very expensive houses give a long right tail.

q: Would you expect repeated measurements of the same bolt with one careful tool to be close to normal?
answer: **Probably yes**. The errors come from many small, separate effects.

q: Curve A is twice as tall as curve B at the peak. Both are normal. What do you know about their standard deviations?
answer: A's is **half** of B's. Half the width needs twice the height to keep the area at 1.
:::
