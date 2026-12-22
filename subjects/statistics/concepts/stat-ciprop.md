---
id: stat-ciprop
title: Interval for a percentage
prereqs: [stat-ci, stat-propdist]
big: This is the "plus or minus 3 points" in every poll.
recap: "A 95% interval for a proportion is p̂ ± 1.96 × √(p̂(1 − p̂) ÷ n). You need at least about 10 successes and 10 failures in the sample. For a poll near 50%, the margin is roughly 1 ÷ √n."
check:
  q: A poll of 1,000 people has a margin of error of 3 points. Candidate A has 49% and B has 46%. What can you say?
  options: ["It is too close to call", "A is ahead for certain", "B will win", "The poll is useless"]
  answer: 0
  why: Each number can be off by about 3 points, and the gap between them can be off by even more. A gap of 3 points is well within luck.
---

## Where "plus or minus 3" comes from

A poll of 1,000 random adults finds that 52% support a law. How close is this to the truth?

- SE = √(0.52 × 0.48 ÷ 1,000) ≈ 0.0158.
- Margin: 1.96 × 0.0158 ≈ 0.031, or 3.1 points.
- Interval: **48.9% to 55.1%**.

So the headline "A majority supports the law" is not safe. 49.5% is still a believable value.

$$\hat{p} \pm 1.96\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$$

We put p̂ where the true *p* should go, because the true *p* is what we are trying to find.

## A shortcut in your head

For shares near 50%, the margin of error is about **1 ÷ √n**.

| People asked | 1 ÷ √n | Margin |
|---|---|---|
| 100 | 1/10 | about 10 points |
| 400 | 1/20 | about 5 points |
| 1,000 | 1/32 | about 3 points |
| 2,500 | 1/50 | about 2 points |
| 10,000 | 1/100 | about 1 point |

*Why?* 1.96 × √(0.5 × 0.5) = 0.98, which is nearly 1. This also shows why most national polls ask about 1,000 people. Going from 3 points to 1 would cost ten times as much.

## Subgroups are much less certain

A poll of 1,000 may include only 100 people under 25. For them alone, the margin is about 10 points, not 3. News stories often forget this.

## The gap between two candidates

If A goes up, B usually goes down. So the *lead* wobbles about twice as much as each share does. With a margin of 3 points, a lead of 5 is not yet safe.

## What the margin leaves out

It covers only the luck of the draw. It says nothing about people who do not answer, badly worded questions, or people who change their minds. Real polls are often off by more than the stated margin for these reasons.

:::example
title: In a random sample of 400 customers, 60 say that they had a problem. Give a 95% interval for the share of all customers.

1. p̂ = 60 ÷ 400 = 0.15.
   why: The sample share is the estimate.
   uses: [stat-propdist]

2. There are 60 with a problem and 340 without. Both are more than 10.
   why: The bell curve is a good fit only then.
   uses: [stat-propdist]

3. SE = √(0.15 × 0.85 ÷ 400) ≈ 0.0179.
   why: Put p̂ in the formula for the standard error.
   uses: [stat-propdist]

4. Margin: 1.96 × 0.0179 ≈ 0.035.
   why: 95% confidence uses 1.96. Proportions use the bell curve, not t.
   uses: [stat-ci]

5. **11.5% to 18.5%** of all customers.
   why: If you have 20,000 customers, that is somewhere between 2,300 and 3,700 people.
   uses: []
:::

:::practice
q: 64 of 100 random voters support a plan. Give a 95% interval.
answer: SE = √(0.64 × 0.36 ÷ 100) = 0.048. Margin: 1.96 × 0.048 ≈ 0.094. **54.6% to 73.4%.** A majority looks safe.
:::

:::problems
q: Use the shortcut. What is the margin of error for 625 people?
answer: 1 ÷ 25 = 0.04, or **4 points**.

q: A poll has 40% with a margin of 3 points. What is the interval?
answer: **37% to 43%**.

q: p̂ = 0.1 and n = 900. Find the standard error.
answer: √(0.09 ÷ 900) = 0.3 ÷ 30 = **0.01**.

q: Give the 95% interval for that sample.
answer: 0.10 ± 0.0196: **8.0% to 12.0%**.

q: 3 of 50 parts are faulty. Can you use this formula?
answer: **No**. There are only 3 "successes", fewer than 10. Other methods exist for rare events.

q: Give a 95% interval for p̂ = 0.2 and n = 1,600.
answer: SE = √(0.16 ÷ 1,600) = 0.4 ÷ 40 = 0.01. **18% to 22%.**

q: A poll of 1,000 says that 70% of the 80 farmers in it support a law. What is wrong with quoting a margin of 3 points?
answer: The margin for **80 people** is about 1 ÷ √80 ≈ 0.11, or 11 points. The 3 points apply to all 1,000.

q: Last month a party had 34%, and this month 36%. Each poll has a margin of 3 points. A headline says, "Party surges." Your view?
answer: **2 points is within the luck of sampling.** There may be no change at all.

q: A town of 5,000 and a country of 50 million are both polled with 1,000 people. Which margin is smaller?
answer: **They are almost the same.** The size of the sample matters. (The town's is slightly smaller, because 1,000 is a large part of it.)

q: 45% of 1,100 people say yes. Is it believable that half of everyone would say yes?
answer: SE = √(0.45 × 0.55 ÷ 1,100) = 0.015. Interval: 42.1% to 47.9%. **No**, 50% is outside.
:::
