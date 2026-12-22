---
id: stat-propdist
title: How sample percentages vary
prereqs: [stat-clt, stat-binmean]
big: A poll result wobbles around the truth, and you can work out how much.
recap: "A sample proportion p̂ is centered on the true share p, with standard error √(p(1 − p) ÷ n). It is close to normal if you expect at least 10 successes and 10 failures."
check:
  q: Exactly half of all voters support a plan. A random poll asks 1,000 of them. Which result would be surprising?
  options: ["51%", "48%", "52%", "56%"]
  answer: 3
  why: The standard error is about 1.6 points, so nearly all polls land between 47% and 53%. A result of 56% is almost 4 standard errors away.
---

## Every poll is a little wrong

Suppose exactly 50% of a city supports a plan. You ask 1,000 random people. You will almost never get exactly 500. You might get 512, or 487. How far off can it be?

A {{proportion|proportion}} is really an average in disguise. Write 1 for yes and 0 for no. The share who say yes is the *average* of those ones and zeros. So everything you know about averages works here.

- **Center:** the true share, *p*.
- **Shape:** close to a bell curve, if the sample is large enough.
- **Spread:**

$$\text{SE} = \sqrt{\frac{p(1-p)}{n}}$$

For p = 0.5 and n = 1,000: √(0.5 × 0.5 ÷ 1,000) = √0.00025 = 0.0158, or about 1.6 points.

So about 95% of such polls land within 2 × 1.6 = 3.2 points of the truth. That is where the familiar "plus or minus 3 points" comes from.

## Where the formula comes from

The *count* of yes answers has standard deviation √(np(1 − p)). That is the binomial. The *share* is the count divided by *n*, so divide the standard deviation by *n* as well:

√(np(1 − p)) ÷ n = √(p(1 − p) ÷ n)

:::widget sampler
shape: coin
p: 0.3
n: 10
caption: Here the true share is 30%. With samples of 10, a poll can say almost anything from 0% to 60%. Raise the sample size and watch it settle.
:::

## When can you use the bell curve?

You need at least about **10 expected successes and 10 expected failures**: np ≥ 10 and n(1 − p) ≥ 10.

*Why?* If the true share is 1% and you ask 100 people, you expect 1 yes. The result can be 0, 1, 2 or 3, but never below 0. That is a lopsided pile, not a bell.

## Which shares wobble the most?

p(1 − p) is largest at p = 0.5, where it is 0.25. So close elections are the hardest to call. Near 0% or 100%, nearly everyone answers alike, and there is less to vary.

:::example
title: 20% of all customers use a coupon. A store looks at 400 random sales. What is the chance that more than 25% of them used one?

1. Expected: 400 × 0.20 = 80 with a coupon and 320 without.
   why: Both are at least 10, so the bell curve fits.
   uses: [stat-binmean]

2. SE = √(0.20 × 0.80 ÷ 400) = √0.0004 = 0.02.
   why: Use the true share in the formula.
   uses: [stat-binmean]

3. z = (0.25 − 0.20) ÷ 0.02 = 2.5.
   why: Measure the gap in standard errors.
   uses: [stat-clt]

4. The area above 2.5 is about **0.006**, or 0.6%.
   why: So if you saw 25%, you would suspect that something had changed.
   uses: [stat-clt]
:::

:::practice
q: 40% of a town's homes have a dog. You survey 600. Find the standard error, and the range that holds about 95% of such surveys.
answer: √(0.4 × 0.6 ÷ 600) = √0.0004 = 0.02. 40% ± 4%: **36% to 44%**.
:::

:::problems
q: The true share is 0.3. What is the center of the sampling distribution of p̂?
answer: **0.3**.

q: p = 0.5 and n = 400. Find the standard error.
answer: √(0.25 ÷ 400) = 0.5 ÷ 20 = **0.025**.

q: p = 0.1 and n = 400. Find the standard error.
answer: √(0.09 ÷ 400) = 0.3 ÷ 20 = **0.015**.

q: p = 0.2 and n = 100. Find the standard error.
answer: √(0.16 ÷ 100) = 0.4 ÷ 10 = **0.04**.

q: Is the bell curve fine for p = 0.02 and n = 200?
answer: 200 × 0.02 = 4 expected successes. **No**, that is fewer than 10.

q: How large must n be for p = 0.02?
answer: n × 0.02 ≥ 10, so **at least 500**.

q: p = 0.6 and n = 150. What is the z-score of a sample share of 0.66?
answer: SE = √(0.24 ÷ 150) = 0.04. (0.66 − 0.60) ÷ 0.04 = **1.5**.

q: What is the chance of a sample share above 0.66 in that problem?
answer: 1 − 0.933 = **0.067**.

q: A candidate truly has 52%. A random poll asks 900 people. What is the chance that the poll shows them losing, below 50%?
answer: SE = √(0.52 × 0.48 ÷ 900) ≈ 0.0167. z = −0.02 ÷ 0.0167 ≈ −1.2. **About 12%.**

q: Four times as many people are asked. What happens to the standard error of the percentage?
answer: It is **cut in half**.
:::
