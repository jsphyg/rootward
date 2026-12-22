---
id: stat-effect
title: Big or just significant?
prereqs: [stat-twogroup]
big: ""Is it real?" and "Is it big?" are two questions. A p-value answers only the first."
recap: "An {{effect-size|effect size}} says how large a difference is. Give it in real units, with an interval. {{cohens-d|Cohen's d}} is the difference in averages divided by the standard deviation. Huge samples make tiny effects significant. Small samples can hide large ones."
check:
  q: A study of 200,000 people finds that a pill lowers blood pressure by 0.3 points, p < 0.001. What is the best summary?
  options: ["The effect is large, because p is tiny", "The effect is almost certainly real and too small to matter", "The effect is probably luck", "The study was too small"]
  answer: 1
  why: The tiny p-value comes from the huge sample. It says that the effect is not zero. 0.3 points would not change anyone's health.
---

## Two questions, not one

A website tests a new design on 200,000 visitors, half with each version. Visits last 30.2 minutes instead of 30.0. The spread is 10 minutes.

- SE = √(100 ÷ 100,000 + 100 ÷ 100,000) ≈ 0.045.
- t = 0.2 ÷ 0.045 ≈ 4.4. The p-value is about 1 in 100,000.

It is extremely significant. And it is **12 seconds**.

The p-value answers "Could this be luck?" No, it could not. It says nothing about "Is this worth anything?"

## Why this happens

t = difference ÷ standard error, and the standard error shrinks as *n* grows. So with enough data, *any* difference that is not exactly zero becomes significant. In real life, almost nothing is exactly zero.

The opposite also happens. A small study may find a difference of 8 points with p = 0.12. "Not significant" does not mean "small". It may be large and uncertain.

## Say how big

**First choice: the real units, with an interval.** "Visits are 0.1 to 0.3 minutes longer." Anyone can judge that.

**When the units mean little** to the reader, such as points on an unfamiliar test, use the {{effect-size|effect size}} in standard deviations. The most common one is {{cohens-d|Cohen's d}}:

d = (x̄₁ − x̄₂) ÷ s

It asks how large the gap is compared with how much people differ anyway.

| d | Rough guide |
|---|---|
| 0.2 | Small |
| 0.5 | Medium |
| 0.8 | Large |

These words are only a guide. A small effect on heart attacks across a whole country saves many lives. A large effect on a trivial thing is still trivial.

*d* does not get larger just because you collect more data. That is why it is useful next to a p-value.

## Four cases

| | Small effect | Large effect |
|---|---|---|
| **Significant** | Real, may not matter | Real and worth attention |
| **Not significant** | Little to see | Uncertain: get more data |

## Percent of what?

"Doubles your risk!" may mean from 1 in 1,000,000 to 2. "Cuts risk by 50%" may mean from 2% to 1%. Always ask for the **actual numbers**: how many out of 1,000, with and without.

:::example
title: A training course raises test scores from 500 to 510. The standard deviation is 100, with 5,000 people in each group. Is it significant? Is it large?

1. SE = √(10,000 ÷ 5,000 + 10,000 ÷ 5,000) = √4 = 2.
   why: The variances of the two averages add.
   uses: [stat-twogroup]

2. t = 10 ÷ 2 = 5. Significant beyond doubt.
   why: The gap is five standard errors.
   uses: [stat-twogroup]

3. d = 10 ÷ 100 = 0.1.
   why: Compare the gap with the spread of people, not with the standard error.
   uses: []

4. An average person moves from the 50th to about the 54th percentile.
   why: On a bell curve, the area below 0.1 standard deviations is about 0.54.
   uses: []

5. **Real, but small.** If the course costs an hour, maybe it is worth it. If it costs 2,000 dollars, probably not.
   why: Whether it matters depends on cost and purpose, not on p.
   uses: []
:::

:::practice
q: Two groups average 82 and 74, and the standard deviation is 16. Find Cohen's d. How large is it?
answer: 8 ÷ 16 = **0.5**, a medium effect.
:::

:::problems
q: The gap is 6 and the standard deviation is 20. Find d.
answer: 6 ÷ 20 = **0.3**.

q: Which gets larger when you collect more data: t or d?
answer: **t**. d stays about the same.

q: p = 0.0001. Does this mean that the effect is large?
answer: **No**. It means that the effect is very unlikely to be zero.

q: A headline: "Eating this doubles your risk of a rare disease." The risk goes from 1 in 100,000 to 2 in 100,000. How many extra cases are there per 100,000 people?
answer: **1**.

q: A drug cuts the yearly risk of a stroke from 4% to 3%. How many people must take it for a year to prevent one stroke?
answer: The drop is 1%, or 1 in 100. **100 people.**

q: A study with 12 people per group finds d = 0.7 and p = 0.10. What do you suggest?
answer: The effect may be **large but uncertain**. Repeat it with more people. Do not write "no effect".

q: The 95% interval for a salary gap is 50 to 90 dollars a year. Is it significant? Is it important?
answer: **Significant**, because zero is outside. **Hardly important**, since it is less than 2 dollars a week.

q: The 95% interval for another gap is −200 to 9,000 dollars a year. What do you say?
answer: Not significant, but it could be **very large**. The study is too imprecise to tell.

q: A company runs a test on 5 million users, and everything comes out significant. Why, and what should it look at instead?
answer: With so much data, tiny differences pass the test. It should look at the **size of the difference and what it is worth**.
:::
