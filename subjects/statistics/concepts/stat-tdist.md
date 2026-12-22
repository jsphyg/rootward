---
id: stat-tdist
title: The t distribution
prereqs: [stat-ci]
big: With a small sample, even your measure of spread is a guess. So the net must be wider.
recap: "When you use *s* in place of σ, replace 1.96 with a larger number from the {{t-dist|t distribution}}. It depends on the {{degrees|degrees of freedom}}, n − 1. With large samples it is almost the same as the bell curve."
check:
  q: Why is the t value for 5 measurements larger than 1.96?
  options: ["Because 5 values are biased", "Because the spread was estimated from only 5 values and could be too small", "Because the data is not a sample", "Because small samples have a larger mean"]
  answer: 1
  why: With 5 values, s can easily come out too low, which would make the interval too narrow. The larger multiplier makes up for that. It has nothing to do with bias.
---

## Two guesses, not one

The interval "estimate ± 1.96 × SE" has a weak spot. The standard error is σ ÷ √n, and you do not know σ. You put in *s*, from your own sample.

With 200 values, *s* is close to σ, and nobody will notice. With 5 values, *s* may be far off. If it happens to be too small, your interval is too narrow, and it will miss the truth more than 5% of the time.

So you pay for the extra uncertainty with a larger multiplier.

## A story from a brewery

William Gosset worked at the Guinness brewery in Dublin around 1900. He could test only a few batches at a time. He saw that the bell curve gave him too much confidence with small samples, so he worked out the right curve. He published it in 1908 under the pen name "Student". It is called the {{t-dist|t distribution}}, or Student's t.

## What it looks like

:::widget bell
mode: t
caption: The dashed line is the bell curve. The solid line is t. With few degrees of freedom, it has heavier tails. As they increase, the two become the same.
:::

It has the same center and the same general shape, but **heavier tails**. Values far from the middle are more common, because now two things can go wrong instead of one.

## Degrees of freedom

Which t curve you need depends on the {{degrees|degrees of freedom}}: **n − 1** for a single average.

*Why n − 1?* The spread is measured around x̄, which came from the same data. If you know the average and all but one of the values, the last one is fixed. So only n − 1 of them are free.

Multipliers for a 95% interval:

| Sample size n | 3 | 5 | 10 | 16 | 25 | 50 | 100 | huge |
|---|---|---|---|---|---|---|---|---|
| Degrees of freedom | 2 | 4 | 9 | 15 | 24 | 49 | 99 | ∞ |
| Multiply SE by | 4.30 | 2.78 | 2.26 | 2.13 | 2.06 | 2.01 | 1.98 | 1.96 |

From about 30 on, "2" is close enough for most purposes. In a spreadsheet, T.INV.2T(0.05, 9) gives 2.26.

## What it needs

- A random sample, as always.
- For small samples, data that is roughly bell-shaped, or at least without strong outliers. Averages of 5 lopsided values are not yet normal, and t does not fix that.

:::example
title: 10 test runs have a mean of 40 seconds and s = 6. Compare the 95% margin of error with t and with 1.96.

1. SE = 6 ÷ √10 ≈ 1.90.
   why: This step is the same either way.
   uses: [stat-ci]

2. Degrees of freedom: 10 − 1 = 9, so the multiplier is 2.26.
   why: Read it from the table.
   uses: []

3. With t: 2.26 × 1.90 ≈ **4.3 seconds**.
   why: This is the correct margin.
   uses: [stat-ci]

4. With 1.96: 1.96 × 1.90 ≈ 3.7 seconds.
   why: It is about 13% too narrow. It promises more than the data can give.
   uses: [stat-ci]
:::

:::practice
q: A sample of 25 has a standard error of 3. Find the 95% margin of error.
answer: Degrees of freedom: 24. 2.06 × 3 ≈ **6.2**.
:::

:::problems
q: n = 12. How many degrees of freedom are there?
answer: **11**.

q: Which has heavier tails, t with 3 or t with 30 degrees of freedom?
answer: **t with 3.**

q: What multiplier do you use for a 95% interval with n = 5?
answer: Degrees of freedom: 4. **2.78**.

q: As the sample grows, which number does the multiplier approach?
answer: **1.96**.

q: n = 16 and SE = 2. Find the 95% margin of error.
answer: 2.13 × 2 = **4.26**.

q: n = 3 and SE = 1. Find the margin of error. How many times wider is it than with 1.96?
answer: 4.30 × 1 = **4.30**. 4.30 ÷ 1.96 ≈ **2.2 times**.

q: You have 4 values with an average of 10. Three of them are 8, 9 and 12. What is the fourth?
answer: The total is 40. 40 − 29 = **11**. It was not free to be anything else, so there are 3 degrees of freedom.

q: 6 house prices include one mansion. Does using t make the interval trustworthy?
answer: **No**. t handles the uncertain spread. It does not repair a tiny, very lopsided sample.
:::
