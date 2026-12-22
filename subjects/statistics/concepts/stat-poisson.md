---
id: stat-poisson
title: The Poisson distribution
prereqs: [stat-binmean, algebra:alg-natural]
big: You know the average number of arrivals. This tells you how often you will see 0, 1, 2 or 10 of them.
recap: "The {{poisson|Poisson distribution}} counts events that arrive independently at a steady average rate λ. The chance of exactly *k* is λᵏ × e^(−λ) ÷ k!. Its variance equals its mean, so the standard deviation is √λ."
check:
  q: A shop gets 9 customers an hour on average, arriving independently. What is a typical range?
  options: ["About 9, give or take 3", "About 9, give or take 9", "Exactly 9", "About 9, give or take 1"]
  answer: 0
  why: For a Poisson count, the standard deviation is the square root of the mean, and √9 = 3. The 9 is the variance.
---

## Counting without a number of tries

A help desk gets 3 calls an hour on average. What is the chance that it gets none in the next hour? Or 7?

The binomial needs a number of tries. Here there is none. A call can come at any second. But you can get there from the binomial: cut the hour into thousands of tiny slices. In each one, a call comes with a tiny chance. That is a huge *n* and a tiny *p*, with *np* = 3.

As the slices get thinner, the binomial settles into a simpler formula.

$$P(X = k) = \frac{\lambda^k e^{-\lambda}}{k!}$$

- **λ** (say "lambda") is the average number in the period.
- **e** is about 2.718, the base of natural logs.
- **k!** means k × (k − 1) × ... × 1. So 3! = 3 × 2 × 1 = 6, and 0! = 1.

This is the {{poisson|Poisson distribution}}, named after the French mathematician Siméon Denis Poisson.

:::widget dist
kind: poisson
start: 3
caption: Set the average. A small one gives a lopsided shape. A large one looks like a bell.
:::

## Try it for the help desk

With λ = 3, e⁻³ is about 0.0498.

- No calls: 0.0498. About 1 hour in 20.
- One: 3 × 0.0498 ≈ 0.149.
- Two: 9 × 0.0498 ÷ 2 ≈ 0.224.
- Three: 27 × 0.0498 ÷ 6 ≈ 0.224.

## A handy fact

For a Poisson count, **the variance equals the mean**. So the standard deviation is √λ.

*Why?* The binomial variance is np(1 − p). When *p* is tiny, 1 − *p* is nearly 1, and only *np* is left. That is the mean.

This gives you a quick check. If you count 100 events, expect a wobble of about √100 = 10. Going from 100 accidents one year to 108 the next is well within luck.

## Change the period, change λ

3 calls an hour is 1.5 per half hour and 24 per 8-hour day. Scale λ first, and then use the formula.

## When it does not fit

- **The rate changes.** Lunch is busier than midnight. Use a separate λ for each.
- **Events come in groups.** A bus brings 30 customers at once. They are not independent.
- **The variance is much larger than the mean.** This is a sign of one of the two problems above.

:::example
title: A website crashes 2 times a month on average, at random. What is the chance of at least 3 crashes next month?

1. Work with the opposite: 0, 1 or 2 crashes.
   why: "At least 3" has no end. The opposite has only three cases.
   uses: []

2. e⁻² is about 0.1353.
   why: Every term needs it, so find it once.
   uses: [algebra:alg-natural]

3. None: 0.1353. One: 2 × 0.1353 = 0.2706. Two: 4 × 0.1353 ÷ 2 = 0.2706.
   why: Use the formula with k = 0, 1 and 2.
   uses: []

4. Add: 0.1353 + 0.2706 + 0.2706 = 0.6765.
   why: A month cannot have both 1 and 2 crashes in total, so add.
   uses: []

5. At least 3: 1 − 0.6765 = 0.3235, or **about 32%**.
   why: Subtract the opposite from 1.
   uses: []
:::

:::practice
q: A page has 1.5 typing mistakes on average. What is the chance that a page has none? Use e^(−1.5) ≈ 0.223.
answer: With k = 0 the formula is just e^(−1.5), so **0.223**. About 1 page in 4 or 5 is clean.
:::

:::problems
q: A shop gets 12 customers an hour. What is λ for a 15-minute period?
answer: 12 ÷ 4 = **3**.

q: λ = 4. What are the mean and standard deviation?
answer: Mean **4**, standard deviation √4 = **2**.

q: Find 4!.
answer: 4 × 3 × 2 × 1 = **24**.

q: λ = 1 and e⁻¹ ≈ 0.368. Find the chance of exactly 0 and exactly 1.
answer: Both are **0.368**, because λ is 1.

q: λ = 4 and e⁻⁴ ≈ 0.0183. Find the chance of exactly 2.
answer: 16 × 0.0183 ÷ 2 ≈ **0.146**.

q: A road has 0.8 accidents a week on average. What is the chance of at least one next week? Use e^(−0.8) ≈ 0.449.
answer: 1 − 0.449 = **0.551**.

q: A town had 25 burglaries last year and 31 this year. The mayor says that crime is up. What do you say?
answer: √25 = 5, so a wobble of 5 or 6 is ordinary. **It may be only luck.**

q: Would you use a Poisson for the number of people arriving at a station, if they come by train?
answer: **No**. They arrive in large groups, not independently.

q: 1,000 people each have a 0.002 chance of calling today. Use a Poisson to find the chance that nobody calls. Use e⁻² ≈ 0.1353.
answer: λ = 1,000 × 0.002 = 2. The chance is **0.135**. The exact binomial, 0.998¹⁰⁰⁰, also gives 0.135.

q: A store's daily count of returns has a mean of 10 and a variance of 60. Is a Poisson a good model?
answer: **No**. The variance should be close to the mean. Returns probably come in bunches, or some days are much busier than others.
:::
