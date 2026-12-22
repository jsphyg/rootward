---
id: stat-statistic
title: Statistics and parameters
prereqs: [stat-sample, stat-mean]
big: The truth is a fixed number you cannot see. Your sample gives you a guess at it.
recap: "A {{parameter|parameter}} is a number about the whole population. A {{statistic|statistic}} is a number worked out from a sample. We use the statistic to estimate the parameter. The parameter stays put. The statistic changes from sample to sample."
check:
  q: A poll of 900 voters finds that 52% support a plan. What is the 52%?
  options: ["A statistic, because it comes from a sample", "A parameter, because it is about voters", "The true share of all voters", "Neither one"]
  answer: 0
  why: It was worked out from the 900. The share among *all* voters is the parameter, and nobody knows it exactly. Another 900 voters would give a slightly different percent.
---

## Two numbers with the same name

How tall are the adults in your country, on average? There is a true answer. It is one exact number, and you will never know it, because nobody has measured everyone.

So you measure 500 people and average them. You get 168.3 cm. That is a number you *do* know. It is close to the true answer, but it is not the true answer.

- The true number, for the whole population, is a {{parameter|parameter}}.
- The number from your sample is a {{statistic|statistic}}.

A way to remember it: **p**opulation goes with **p**arameter, and **s**ample goes with **s**tatistic.

## Different symbols, on purpose

| | Sample (known) | Population (unknown) |
|---|---|---|
| Mean | x̄ | μ |
| Standard deviation | s | σ |
| Share | p̂ ("p-hat") | p |

Greek letters are mostly for the truth. Plain letters and hats are for estimates. A hat always means "my estimate of".

When you see μ in a formula, someone is talking about the whole population. When you see x̄, they are talking about data in front of them.

## One stands still, the other moves

Take another 500 people, and the average may be 167.9. Another 500, and it is 168.6. The statistic moves every time. The true mean did not change at all.

This difference between samples is called {{sampling-variation|sampling variation}}. It is nobody's mistake. It is just what happens when you look at a part instead of the whole.

**So the big question of the rest of this course is: how far from the truth is my statistic likely to be?**

## What makes a good estimate?

Two things, and they are separate.

1. **It aims at the right place.** On average over many samples, it hits the parameter. If it does not, it is biased.
2. **It does not jump around much.** From sample to sample, it stays close to the same value.

Random sampling takes care of the first. A larger sample improves the second.

:::example
title: A factory makes 40,000 batteries a day. It tests 80 of them. They last 21.4 hours on average, and 3 of the 80 are faulty. Name each parameter and each statistic.

1. Population: all 40,000 batteries. Sample: the 80 that were tested.
   why: Every number is about one of these two groups.
   uses: [stat-sample]

2. Statistics: x̄ = 21.4 hours, and p̂ = 3 ÷ 80 = 0.0375.
   why: Both were worked out from the 80.
   uses: [stat-mean]

3. Parameters: μ, the mean lifetime of all 40,000, and p, the share of all 40,000 that are faulty.
   why: They are fixed numbers, but nobody knows them.
   uses: [stat-sample]

4. Our best guesses are μ ≈ 21.4 and p ≈ 0.0375.
   why: The statistic is the natural estimate. The next lessons say how far off it could be.
   uses: []
:::

:::practice
q: "The average age of the 30 students in this class is 15.2." You only want to know about this class. Is 15.2 a statistic or a parameter?
answer: A **parameter**. The class is the whole population you care about, and you measured everyone. If the class stood for all students, it would be a statistic.
:::

:::problems
q: A census finds that a town has exactly 12,406 people. Statistic or parameter?
answer: **Parameter**. It counts the whole population.

q: 60 of 200 shoppers in a survey use coupons. Statistic or parameter? What is its symbol and its value?
answer: **Statistic**, p̂ = 60 ÷ 200 = **0.30**.

q: Which symbol stands for the unknown true mean: x̄ or μ?
answer: **μ**.

q: Two pollsters ask the same question on the same day and get 48% and 51%. Did one of them make a mistake?
answer: **Not necessarily**. They asked different people, so some difference is expected.

q: Does μ change when you take a new sample?
answer: **No**. Only x̄ changes.

q: A phone survey reaches mostly older people. It asks 10,000 people about their screen time. Which of the two properties of a good estimate is missing?
answer: It does not **aim at the right place**. With 10,000 people it will not jump around much, but it is biased.

q: A fair random sample of 5 people is used to estimate average income. Which property is missing?
answer: It **jumps around too much**. It aims at the right place, but 5 people are far too few.

q: Why do we write p̂ and not just p for the share in a sample?
answer: To show that it is **an estimate**. p is the true share, and the two are almost never exactly equal.
:::
