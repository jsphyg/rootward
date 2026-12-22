---
id: stat-odds
title: Odds and log-odds
prereqs: [stat-complement, algebra:alg-natural]
big: "Odds compare yes with no. Their log can be any number at all, and that turns out to be very useful."
recap: "{{odds-term|Odds}} = p ÷ (1 − p). To go back, p = odds ÷ (1 + odds). The {{log-odds|log-odds}} are ln(odds): zero at p = 0.5, positive above it, negative below. An {{odds-ratio|odds ratio}} says what the odds are multiplied by."
check:
  q: The chance of rain is 0.75. What are the odds of rain?
  options: ["3, or 3 to 1", "0.75", "4, or 4 to 1", "1/3"]
  answer: 0
  why: 0.75 ÷ 0.25 = 3. It is three times as likely to rain as not. 1/3 would be the odds *against* rain.
---

## Another way to say it

A team wins 3 games for each one it loses. You could say that its chance is 3/4. Or you could say that the odds are **3 to 1**. It is the same fact.

- A **probability** compares yes with *everything*: 3 out of 4.
- {{odds-term|Odds}} compare yes with *no*: 3 against 1.

**odds = p ÷ (1 − p)**

And back again:

**p = odds ÷ (1 + odds)**

| Probability | 0.10 | 0.25 | 0.50 | 0.75 | 0.90 | 0.99 |
|---|---|---|---|---|---|---|
| Odds | 0.11 | 0.33 | 1 | 3 | 9 | 99 |

At 50–50, the odds are 1. Odds can never be negative, and there is no upper limit.

When the probability is small, odds and probability are nearly equal: 0.01 gives odds of 0.0101.

## Take the log

A probability is stuck between 0 and 1. Odds are stuck above 0. Take the natural log of the odds, and the walls disappear:

$$\text{log-odds} = \ln\left(\frac{p}{1-p}\right)$$

| Probability | 0.10 | 0.25 | 0.50 | 0.75 | 0.90 |
|---|---|---|---|---|---|
| Log-odds | −2.20 | −1.10 | 0 | 1.10 | 2.20 |

- 0 means 50–50. Positive means more likely than not.
- It is symmetric: 0.25 and 0.75 give −1.10 and 1.10.
- It can be **any number**, from minus infinity to infinity.

**Why should you care?** A straight line also takes any value. So you can fit a line to log-odds and never predict a probability of 1.3. That is the idea behind the next lesson.

## Odds ratios

Medical news often says "odds ratio 2". An {{odds-ratio|odds ratio}} divides one set of odds by another. It says that the *odds* are twice as high. That is not the same as twice the *probability*.

If the chance goes from 0.50 to 0.667, the odds go from 1 to 2. The odds doubled, but the chance rose only by a third.

For rare things, the two are nearly the same. For common things, reading an odds ratio as "times as likely" makes an effect sound much bigger than it is.

:::example
title: 20% of patients recover without a drug. The drug has an odds ratio of 3. What share recovers with the drug?

1. Odds without the drug: 0.20 ÷ 0.80 = 0.25.
   why: Turn the probability into odds first.
   uses: [stat-complement]

2. Odds with the drug: 3 × 0.25 = 0.75.
   why: The odds ratio multiplies odds, not probabilities.
   uses: []

3. Probability: 0.75 ÷ (1 + 0.75) = 0.75 ÷ 1.75 ≈ 0.429, or **about 43%**.
   why: Turn the odds back into a probability.
   uses: []

4. It is not 3 × 20% = 60%.
   why: That is the mistake people make when they read "3" as "three times as likely".
   uses: []
:::

:::practice
q: The chance of passing is 0.8. Find the odds and the log-odds. Use ln 4 ≈ 1.39.
answer: 0.8 ÷ 0.2 = **4**. ln 4 ≈ **1.39**.
:::

:::problems
q: p = 0.5. Find the odds.
answer: **1**.

q: p = 0.9. Find the odds.
answer: 0.9 ÷ 0.1 = **9**.

q: The odds are 4. Find the probability.
answer: 4 ÷ 5 = **0.8**.

q: The odds are 0.25. Find the probability.
answer: 0.25 ÷ 1.25 = **0.2**.

q: The log-odds are negative. What do you know about the probability?
answer: It is **less than 0.5**.

q: The log-odds are 0. What is the probability?
answer: **0.5**.

q: The log-odds of A are 1.5. What are the log-odds of "not A"?
answer: **−1.5**.

q: The odds go from 1 to 3. How does the probability change?
answer: From 1 ÷ 2 = 0.5 to 3 ÷ 4 = **0.75**. The odds tripled. The probability did not.

q: The risk of a rare illness is 0.001. Its odds ratio for smokers is 5. About what is the risk for smokers?
answer: The odds are about 0.001 × 5 = 0.005, so the risk is **about 0.005**. For rare things, odds and probabilities nearly agree.

q: The log-odds are 0.7. Find the odds and the probability. Use e^0.7 ≈ 2.01.
answer: Odds: **2.01**. Probability: 2.01 ÷ 3.01 ≈ **0.67**.
:::
