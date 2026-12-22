---
id: stat-se
title: Standard error
prereqs: [stat-sampdist, stat-combine]
big: To halve the wobble of an average, you need four times the data.
recap: "The {{standard-error|standard error}} of a mean is the standard deviation of the sampling distribution: σ ÷ √n. In practice you use s ÷ √n. It says how far a sample average typically lands from the true mean."
check:
  q: A sample of 25 has a standard error of 4. How large a sample do you need for a standard error of 2?
  options: ["50", "35", "100", "625"]
  answer: 2
  why: The standard error goes down with the square root of n. To cut it in half, multiply n by 4. With 50 it only falls to about 2.8.
---

## How far off is an average?

One person's height can easily be 8 cm from the average. The average of 100 people cannot. High and low values cancel out.

There is an exact rule for how much they cancel.

$$\text{SE} = \frac{\sigma}{\sqrt{n}}$$

This is the {{standard-error|standard error}}, or SE. If heights have a standard deviation of 8 cm, the average of 100 people has a standard error of 8 ÷ √100 = 0.8 cm.

So your sample average is typically within about 1 cm of the truth. You know this *without knowing the truth*. That is quite a trick.

## Where the square root comes from

Add up *n* independent values. The [[stat-combine|variances add]], so the total has variance *n*σ². Its standard deviation is √*n* × σ.

The average is the total divided by *n*. So its standard deviation is divided by *n* too:

√n × σ ÷ n = σ ÷ √n

The total wobbles more as you add people, but it grows only like √*n*. You then divide by *n*. The dividing wins.

## The price of precision

| Sample size | Standard error, if σ = 20 |
|---|---|
| 25 | 4 |
| 100 | 2 |
| 400 | 1 |
| 1,600 | 0.5 |

Each step costs four times as much data, and it cuts the wobble only in half. The first 100 answers teach you a great deal. The next 100 teach you much less.

:::widget sampler
shape: skew
n: 25
caption: Made-up waiting times with a mean of 10 and a standard deviation of 10. Compare the spread you see with what the formula predicts.
:::

## You do not know σ

You almost never do. So put in *s*, the standard deviation of your sample. For a reasonably large sample it is a good stand-in. A later lesson deals with small ones.

## SD or SE?

They are mixed up all the time, even in published studies.

- **Standard deviation (SD):** how much *individuals* vary. It does not shrink when you collect more data.
- **Standard error (SE):** how much your *average* could be off. It does shrink.

If a chart shows error bars, always check which one they are. SE bars look much shorter and can make messy data look tidy.

:::example
title: 64 customers waited 12 minutes on average, with a standard deviation of 6. Find the standard error and explain it.

1. s = 6 and n = 64.
   why: The sample's standard deviation stands in for the unknown σ.
   uses: [stat-sampdist]

2. SE = 6 ÷ √64 = 6 ÷ 8 = **0.75 minutes**.
   why: Divide by the root of the sample size, not by the sample size.
   uses: [stat-combine]

3. Meaning: the average for all customers is probably within a minute or two of 12.
   why: Most sample averages land within 2 standard errors of the truth, and 2 × 0.75 = 1.5.
   uses: [stat-sampdist]

4. It does *not* mean that most customers wait between 10.5 and 13.5 minutes.
   why: Individuals vary by the standard deviation, 6 minutes, which is much more.
   uses: []
:::

:::practice
q: A sample of 400 has a standard deviation of 30. Find the standard error.
answer: 30 ÷ √400 = 30 ÷ 20 = **1.5**.
:::

:::problems
q: σ = 12 and n = 36. Find the standard error.
answer: 12 ÷ 6 = **2**.

q: σ = 15 and n = 9. Find the standard error.
answer: 15 ÷ 3 = **5**.

q: The sample grows from 100 to 900. What happens to the standard error?
answer: 9 times the data, and √9 = 3. It becomes **one third** of what it was.

q: The sample grows from 100 to 900. What happens to the standard deviation of the individuals?
answer: **It stays about the same.** More data does not make people more alike.

q: A standard error is 3 with n = 50. What sample size gives a standard error of 1?
answer: 3 times smaller needs 9 times the data: **450**.

q: The standard error is 2 and n = 49. What is the standard deviation?
answer: 2 × √49 = **14**.

q: A report says, "Patients lost 5 kg (SE 0.5), n = 100." What is the standard deviation of the weight loss?
answer: 0.5 × √100 = **5 kg**. So individual results varied a lot, and some patients gained weight.

q: Why might a writer prefer to show SE bars instead of SD bars?
answer: They are **shorter**, so the results look more consistent than the individuals really are.

q: A survey costs 10 dollars per person. With 200 people the standard error is 1.0. What does it cost to bring it down to 0.5?
answer: 4 × 200 = 800 people, so **8,000 dollars** in total instead of 2,000.

q: 50 people from the same 5 families are measured. Is SE = s ÷ √50 right?
answer: **No**. People in a family are alike, so the values are not independent. The true standard error is larger.
:::
