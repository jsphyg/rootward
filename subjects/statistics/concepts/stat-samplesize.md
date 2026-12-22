---
id: stat-samplesize
title: How big a sample do I need?
prereqs: [stat-ciprop, algebra:alg-radical]
big: "Decide how close you need to be. Then the size of the sample is a calculation."
recap: "For a percentage: n = 1.96² × p(1 − p) ÷ m², where m is the margin of error. If you do not know p, use 0.5. For a mean: n = (1.96 × σ ÷ m)². Always round up. Half the margin needs four times the sample."
check:
  q: A sample of 400 gives a margin of 5 points. How many people do you need for a margin of 2.5 points?
  options: ["800", "600", "1,600", "3,200"]
  answer: 2
  why: Half the margin needs four times the sample, because of the square root. Doubling to 800 only brings the margin down to about 3.5 points.
---

## Ask before you collect

People often collect as much data as they can and then see how precise it is. It is better to do it the other way around. **How close do I need to be?** Then work out how many answers that takes.

If a store will change its plan only when more than 60% of customers want it, a margin of 10 points may be useless. If you just want to know whether it is "a few" or "most", 10 points is plenty.

## Solve for n

The margin of error for a percentage is

m = 1.96 × √(p(1 − p) ÷ n)

You know the margin *m* you want. You are looking for *n*, and it is under a root. Square both sides and rearrange:

$$n = \frac{1.96^2 \; p(1-p)}{m^2}$$

Write *m* as a decimal: 3 points is 0.03.

## But I do not know p!

That is what you are trying to find out. There are two ways around it.

- **Use 0.5.** It makes p(1 − p) as large as it can be, 0.25. So your sample is big enough whatever the truth turns out to be.
- **Use a rough guess** from an earlier survey. If you are sure that p is around 0.1, you need far fewer people.

## For an average

In the same way, from m = 1.96 × σ ÷ √n:

$$n = \left(\frac{1.96\,\sigma}{m}\right)^2$$

You need a guess for σ. Take it from an earlier study or a small trial run.

## Two last steps

1. **Always round up.** 1,067.1 becomes 1,068. Rounding down would miss your target.
2. **Allow for people who do not answer.** If only 40% reply and you need 1,068, you have to contact 1,068 ÷ 0.40 = 2,670.

:::example
title: A hospital wants to know what percent of patients are satisfied, within 4 points, with 95% confidence. How many patients should it ask?

1. m = 0.04. The share is unknown, so use p = 0.5.
   why: 0.5 gives the largest sample you could need.
   uses: [stat-ciprop]

2. n = 1.96² × 0.25 ÷ 0.04² = 3.8416 × 0.25 ÷ 0.0016 = 600.25.
   why: Put the numbers in after solving for n.
   uses: [algebra:alg-radical]

3. Round up: **601 patients**.
   why: 600 would give a margin very slightly above 4 points.
   uses: []

4. If half of those asked reply, send it to 1,202.
   why: You need 601 *answers*. But a low reply rate can also bring bias, which no sample size fixes.
   uses: []
:::

:::practice
q: How many people do you need for a margin of 3 points, with 95% confidence, if you know nothing about p?
answer: 3.8416 × 0.25 ÷ 0.0009 ≈ 1,067.1, so **1,068**.
:::

:::problems
q: The formula gives 384.2. How many people do you need?
answer: **385**. Always round up.

q: Which value of p is the safe choice if you know nothing?
answer: **0.5**.

q: How many people do you need for a margin of 5 points, with 95% confidence?
answer: 3.8416 × 0.25 ÷ 0.0025 ≈ 384.2, so **385**.

q: And for a margin of 1 point?
answer: 3.8416 × 0.25 ÷ 0.0001 = 9,604. **9,604**. That is 25 times as many.

q: Earlier surveys say that p is about 0.2. How many do you need for 3 points?
answer: 3.8416 × 0.16 ÷ 0.0009 ≈ 682.95, so **683**.

q: You want the average trip time within 2 minutes. σ is about 15. How many trips do you need?
answer: 1.96 × 15 ÷ 2 = 14.7. 14.7² = 216.09, so **217**.

q: You want an average within 1 kg, and σ is about 8 kg. How many do you need?
answer: 1.96 × 8 = 15.68. 15.68² ≈ 245.9, so **246**.

q: You can afford only 100 answers. What margin will you get for a percentage near 50%?
answer: 1.96 × √(0.25 ÷ 100) = 1.96 × 0.05 = **about 10 points**. Decide whether that is good enough before you spend the money.

q: You need 500 replies, and about 1 in 4 people answers. How many do you contact?
answer: 500 ÷ 0.25 = **2,000**.

q: Someone says, "Our city is ten times larger, so we need ten times the sample." Are they right?
answer: **No**. The size of the population is not in the formula. The same sample gives nearly the same margin.
:::
