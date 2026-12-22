---
id: stat-ci
title: Confidence intervals
prereqs: [stat-clt, stat-rule68, algebra:alg-interval]
big: Do not give one number. Give a range, and say how often a range like that catches the truth.
recap: "A 95% {{confidence-interval|confidence interval}} is estimate ± 1.96 standard errors. If you repeated the study many times, about 95% of intervals made this way would contain the true value. You do not know whether yours is one of them."
check:
  q: A 95% confidence interval for the average commute is 24 to 28 minutes. Which statement is right?
  options: ["95% of commutes take 24 to 28 minutes", "The method that gave this interval catches the true average 95% of the time", "95% of samples have an average between 24 and 28", "The true average moves between 24 and 28"]
  answer: 1
  why: The 95% describes the method. The interval is about the average, not about single commutes. The true average is one fixed number and does not move.
---

## Fishing with a net

"The average is 26 minutes." It is almost certainly not *exactly* 26. A single number is a spear thrown at a fish you cannot see.

"The average is between 24 and 28 minutes." That is a net. You are far more likely to catch the fish, and the width of the net shows how unsure you are.

## Turn the bell curve around

You know from the central limit theorem that 95% of sample averages land within 1.96 standard errors of the truth.

Now turn it around. If my average is within 1.96 standard errors of the truth, then **the truth is within 1.96 standard errors of my average.** Distance works both ways.

So stretch out 1.96 standard errors on each side of the estimate.

$$\text{estimate} \pm 1.96 \times \text{SE}$$

This is a 95% {{confidence-interval|confidence interval}}. The part after the ± is the {{margin-of-error|margin of error}}.

:::widget intervals
caption: Each line is one sample's interval. Orange ones miss the truth. In real life you get only one line, and you cannot see its color.
:::

## What "95%" really means

Look at the picture. The truth stands still. The *intervals* move, because every sample is different. About 95 in 100 of them catch the truth.

So 95% is the success rate **of the method**. It is like buying from a factory where 95% of the products work. Your own product either works or it does not. You just do not know which.

These readings are wrong:

- "95% of the data is in the interval." No. It is about the average, not about individuals.
- "There is a 95% chance that the next sample's average is in it." No. The next average has its own error.

## More confidence costs width

| Confidence | Multiply SE by |
|---|---|
| 90% | 1.645 |
| 95% | 1.96 |
| 99% | 2.576 |

To be surer of catching the fish, you need a wider net. A 100% interval would run from minus infinity to infinity. It is always right and never useful.

To get a narrower net *without* losing confidence, collect more data.

## What it does not cover

The interval accounts for **luck in sampling**, and nothing else. A biased sample, a leading question or a broken scale gives you a neat, narrow interval in the wrong place.

:::example
title: 100 random customers spend 42 dollars on average. The standard error is 1.5 dollars. Find and explain a 95% confidence interval.

1. Margin of error: 1.96 × 1.5 = 2.94.
   why: 95% of the bell curve is within 1.96 standard errors.
   uses: [stat-rule68]

2. 42 − 2.94 = 39.06, and 42 + 2.94 = 44.94.
   why: Stretch the same distance on both sides.
   uses: [algebra:alg-interval]

3. The interval is **about 39 to 45 dollars**.
   why: More decimals would pretend to a precision you do not have.
   uses: []

4. "We are 95% confident that the average for *all* customers is between 39 and 45 dollars."
   why: The words "average" and "all customers" matter. This is not the range of what single customers spend.
   uses: [stat-clt]

5. Is 50 dollars a believable average for all customers? No, it is far outside. Is 44? Yes.
   why: The interval lists the values that fit well with the data.
   uses: []
:::

:::practice
q: A sample mean is 170 with a standard error of 2. Find a 99% confidence interval.
answer: 2.576 × 2 ≈ 5.15. **About 165 to 175.**
:::

:::problems
q: The estimate is 30 and the margin of error is 4. What is the interval?
answer: **26 to 34**.

q: The estimate is 50 and the standard error is 2. What is the 95% margin of error?
answer: 1.96 × 2 = **3.92**.

q: Which is wider, a 90% or a 99% interval from the same data?
answer: **The 99% one.**

q: An interval runs from 12 to 20. What are the estimate and the margin of error?
answer: The middle is **16**, and the margin is **4**.

q: 200 research teams each make a 95% interval for something different. About how many miss?
answer: 5% of 200 is **about 10**.

q: A 95% interval for the average change in weight is −3.1 to −0.4 kg. Does it look as if there was a real change?
answer: **Yes**. Zero is not in the interval, so "no change on average" does not fit well with the data.

q: And if the interval were −2.0 to 0.6 kg?
answer: Zero is inside. **No change is still believable**, and so is a loss of 2 kg. The study cannot tell.

q: "We are 95% confident that students sleep between 6.8 and 7.4 hours." Fix the sentence.
answer: "We are 95% confident that **the average for all students** is between 6.8 and 7.4 hours." Single students vary far more.

q: Four times as much data is collected. What happens to the width of the interval?
answer: The standard error halves, so the interval is **half as wide**.

q: An online poll of 100,000 volunteers has an interval that is only half a point wide. Do you trust it?
answer: **No**. The interval covers luck, not bias. Volunteers may differ from everyone else.
:::
