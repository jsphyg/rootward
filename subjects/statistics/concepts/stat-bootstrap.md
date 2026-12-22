---
id: stat-bootstrap
title: The bootstrap
prereqs: [stat-ci, stat-quartile]
big: You have one sample. Draw new samples from it, and see how much your answer moves.
recap: "To {{bootstrap-term|bootstrap}}: draw *n* values from your own data with replacement, work out your statistic, and repeat thousands of times. The middle 95% of the results is a confidence interval. It works for medians and other things that have no simple formula."
check:
  q: Why must a bootstrap sample be drawn *with* replacement?
  options: ["To make the sample larger", "To remove outliers", "Otherwise every resample would be the same data again", "To make the data normal"]
  answer: 2
  why: If you draw all 10 of 10 values without putting any back, you get the same 10 every time, and nothing varies. Putting them back lets some values appear twice and others not at all.
---

## No formula? Let the computer try

You have a formula for the standard error of a mean. But what about a median? Or the 90th percentile? Or the ratio of two averages? The formulas are difficult, or there are none.

You would like to take thousands of new samples from the population and see how much your answer varies. You cannot. You have only one sample.

But your sample looks roughly like the population. So **use the sample as a stand-in for the population**, and draw new samples from *it*. This is the {{bootstrap-term|bootstrap}}. Bradley Efron introduced it in 1979, when computers had made it practical.

## The recipe

1. You have *n* values. Draw one at random, write it down, and **put it back**. Do this *n* times. This is a resample.
2. Work out your statistic for the resample.
3. Repeat thousands of times.
4. Sort the results. Cut off the lowest 2.5% and the highest 2.5%. What is left is a 95% interval.

:::widget boot
data: 3,5,6,7,8,9,10,12,15,25
unit: minutes
caption: Ten made-up waiting times. Try single resamples first. Some values appear twice, and others are missing. Then add thousands.
:::

For these ten values the average is 10, and the middle 95% of the resampled averages runs from about 6.7 to 14.1.

Look at the shape. It leans a little to the right, because the data does. The usual formula, x̄ ± t × SE, gives 5.5 to 14.5, equally far on both sides. The bootstrap picks up the lean by itself.

## It is not magic

It seems like getting something for nothing. It is not.

- It does **not** make new data. It shows how uncertain you already are.
- It cannot repair a **biased** sample. It copies the bias faithfully.
- With **very few values**, such as 5 or 10, the sample is a poor picture of the population. Then bootstrap intervals tend to be too narrow, as they are here.
- It is bad at **extremes**. No resample can contain a value larger than the largest one you saw.

:::example
title: For the ten waiting times above, a computer draws 200,000 resamples and works out the median of each. The middle 95% runs from 6 to 12.5. The median of the data is 8.5. Explain the result.

1. The data in order: 3, 5, 6, 7, 8, 9, 10, 12, 15, 25. The median is (8 + 9) ÷ 2 = 8.5.
   why: This is the estimate.
   uses: [stat-quartile]

2. Each resample has 10 values drawn with replacement, and its own median.
   why: The medians vary as they would if you had taken new samples.
   uses: []

3. The cutoffs at 2.5% and 97.5% are 6 and 12.5.
   why: They are percentiles of the 200,000 medians. What lies between them is the middle 95%.
   uses: [stat-quartile]

4. "We are about 95% confident that the median wait for everyone is between **6 and 12.5 minutes**."
   why: It is read like any other confidence interval.
   uses: [stat-ci]

5. The interval is not even: 2.5 below the estimate and 4 above.
   why: The data is more spread out on the high side.
   uses: []
:::

:::practice
q: Your data is 4, 7 and 10. Which of these cannot be a bootstrap resample: (4, 4, 10), (7, 7, 7), (4, 7, 9)?
answer: **(4, 7, 9)**. The value 9 is not in your data.
:::

:::problems
q: You have 50 values. How many values are in each resample?
answer: **50**.

q: Can the same value appear twice in a resample?
answer: **Yes**, because you put each one back.

q: You sort 1,000 bootstrap results. Which positions cut off 2.5% at each end?
answer: 2.5% of 1,000 is 25. **About the 25th and the 975th.**

q: The middle 95% of the resampled averages runs from 31 to 37. What is the 95% interval for the mean?
answer: **31 to 37**.

q: List all the resamples of the data 1 and 5, and their averages.
answer: (1, 1) → 1, (1, 5) → 3, (5, 1) → 3, (5, 5) → 5. The averages are **1, 3, 3 and 5**.

q: Why is the bootstrap handy for a median?
answer: There is **no simple formula** for a median's standard error, and the bootstrap needs none.

q: A sample contains only people who answered an online survey. Will bootstrapping it 100,000 times fix this?
answer: **No**. It will show the same bias very precisely.

q: You want to know the largest flood to expect in 100 years, and you have 20 years of data. Is the bootstrap a good tool?
answer: **No**. No resample can go beyond the largest flood in your 20 years.

q: You double the number of resamples from 5,000 to 10,000. Does your interval get half as wide, narrower, or about the same?
answer: **About the same.** The width depends on how much real data you have. More resamples only make the edges steadier.
:::
