---
id: stat-binmean
title: Mean and spread of a binomial
prereqs: [stat-binomial, stat-combine]
big: "Tries times chance gives the average. A short formula gives the wobble around it."
recap: "For *n* tries with chance *p*, the mean is np and the standard deviation is √(np(1 − p)). Four times as many tries make the wobble of the count only twice as big."
check:
  q: You toss a fair coin 100 times. What is a typical result?
  options: ["Exactly 50 heads", "About 50 heads, give or take 5", "About 50 heads, give or take 25", "Anything from 0 to 100 is equally likely"]
  answer: 1
  why: The mean is 100 × 0.5 = 50, and the standard deviation is √25 = 5. The 25 is the variance, before you take the root.
---

## Start with one try

A single try gives 1 for a success and 0 for a failure. Its average is *p*. If the chance is 0.3, then 30% of tries give a 1, and the average is 0.3.

Its variance is *p*(1 − *p*). You can check this for p = 0.3. The values 0 and 1 are 0.3 and 0.7 away from the mean.

0.09 × 0.7 + 0.49 × 0.3 = 0.063 + 0.147 = 0.21, and 0.3 × 0.7 = 0.21.

## Then add n of them

The number of successes is the sum of *n* independent tries. [[stat-combine|Averages add, and variances add.]] So:

- Mean: μ = *n* × *p*
- Variance: *n* × *p* × (1 − *p*)

$$\mu = np \qquad \sigma = \sqrt{np(1-p)}$$

For 100 tosses of a coin: the mean is 100 × 0.5 = 50, and σ = √(100 × 0.5 × 0.5) = √25 = 5.

## How to use it

Most results land within 2 standard deviations of the mean. For 100 tosses that is 50 ± 10, or 40 to 60. If you see 75 heads, you are 5 standard deviations away. That is a reason to look at the coin.

This gives you a quick test for "is that a lot?" Someone says, "We had 9 faults this week. Is that bad?" You can work out what is normal.

## The wobble grows slowly

| Tosses | Mean | Standard deviation |
|---|---|---|
| 100 | 50 | 5 |
| 400 | 200 | 10 |
| 10,000 | 5,000 | 50 |

Going from 100 to 400 tosses is four times as many. The standard deviation only doubles, because of the square root. As a share of the tosses, it went from 5% to 2.5%. Here is the law of large numbers, now with a number on it.

The wobble is largest when *p* is 0.5. When *p* is close to 0 or 1, nearly every try has the same result, so there is little to vary.

:::example
title: 10% of a website's visitors buy something. Yesterday it had 900 visitors and 72 buyers. Was that an unusually bad day?

1. Expected: 900 × 0.10 = 90 buyers.
   why: Tries times chance.
   uses: [stat-binomial]

2. Standard deviation: √(900 × 0.10 × 0.90) = √81 = 9.
   why: Use np(1 − p) and take the root.
   uses: [stat-combine]

3. 72 is 90 − 72 = 18 below, and 18 ÷ 9 = 2 standard deviations.
   why: Measure the gap in standard deviations to see whether it is large.
   uses: []

4. This is **at the edge of normal**. It is worth a look, but one such day is not proof of a problem.
   why: About 1 day in 20 lands this far from the mean, up or down, by luck alone.
   uses: []
:::

:::practice
q: 4% of 150 parts are faulty on average. Find the mean and standard deviation of the number of faulty parts.
answer: Mean: 150 × 0.04 = **6**. Standard deviation: √(150 × 0.04 × 0.96) = √5.76 = **2.4**.
:::

:::problems
q: n = 50 and p = 0.2. Find the mean.
answer: 50 × 0.2 = **10**.

q: You guess on 40 questions with 4 choices each. How many do you expect to get right?
answer: 40 × 0.25 = **10**.

q: Find the standard deviation for n = 25 and p = 0.2.
answer: √(25 × 0.2 × 0.8) = √4 = **2**.

q: A coin is tossed 400 times. Find the mean and standard deviation of the number of heads.
answer: Mean **200**. √(400 × 0.5 × 0.5) = √100 = **10**.

q: That coin gives 215 heads. Is this strange?
answer: It is 15 above, or 1.5 standard deviations. **Not strange.**

q: And if it gives 250 heads?
answer: 50 ÷ 10 = 5 standard deviations. **Very strange** for a fair coin.

q: A die is rolled 600 times. How many sixes do you expect, and what is the standard deviation?
answer: 600 × 1/6 = **100**. √(600 × 1/6 × 5/6) = √83.3 = **9.1**.

q: For 100 tries, compare the standard deviation when p = 0.5 and when p = 0.01.
answer: √25 = **5**, and √0.99 = **about 1**. Rare events vary less in number.

q: 30% of people have a certain blood type. A clinic sees 200 people. Give a range for the usual number with that type.
answer: Mean: 200 × 0.3 = 60. σ = √42 = 6.5. Two standard deviations is 13. **About 47 to 73.**

q: You go from 1,000 tries to 9,000. How does the standard deviation of the *count* change? And of the *share*?
answer: Nine times as many tries. The count's standard deviation grows by √9 = **3 times**. The share's is 3 ÷ 9, **one third** of what it was.
:::
