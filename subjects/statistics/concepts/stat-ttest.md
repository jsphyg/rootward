---
id: stat-ttest
title: Testing a mean
prereqs: [stat-signif, stat-tdist]
big: "How far is your average from the claim, counted in standard errors? Then ask the t curve."
recap: "To test H₀: μ = μ₀, compute t = (x̄ − μ₀) ÷ (s ÷ √n), with n − 1 degrees of freedom. If t is farther out than the critical value, or p is at most α, reject H₀. This is a {{t-test|t-test}}."
check:
  q: n = 25, x̄ = 105, s = 10, and H₀ says μ = 100. What is t?
  options: ["0.5", "12.5", "2.5", "5"]
  answer: 2
  why: SE = 10 ÷ √25 = 2, and 5 ÷ 2 = 2.5. If you got 0.5, you divided by s and forgot the root of n.
---

## Signal over noise

A cereal box says 400 g. You weigh 16 boxes. They average 396 g with s = 6 g. Is the maker cheating, or is it luck?

The gap is 4 g. Is this a lot? It depends on how much averages of 16 boxes wobble.

- Standard error: 6 ÷ √16 = 1.5 g.
- Gap in standard errors: −4 ÷ 1.5 ≈ −2.67.

$$t = \frac{\bar{x} - \mu_0}{s / \sqrt{n}}$$

The top is the **signal**: how far from the claim. The bottom is the **noise**: how far off you would expect by luck. The ratio is called t.

Because you used *s* and not σ, compare it with the t curve, not the bell curve. This makes it a {{t-test|t-test}}.

## Decide

There are two ways, and they always agree.

- **P-value.** Software gives p ≈ 0.018 for t = −2.67 with 15 degrees of freedom. That is below 0.05, so reject H₀.
- **Critical value.** The 95% multiplier for 15 degrees of freedom is 2.13. Since 2.67 is farther out, reject H₀.

| Degrees of freedom | 4 | 8 | 9 | 15 | 24 | 35 | 99 |
|---|---|---|---|---|---|---|---|
| Critical t for α = 0.05, two-sided | 2.78 | 2.31 | 2.26 | 2.13 | 2.06 | 2.03 | 1.98 |

In a spreadsheet, T.DIST.2T(2.67, 15) gives the p-value.

## Before you trust it

1. The sample is random.
2. The values are independent of each other.
3. For small samples, there are no strong outliers and no heavy lean.

## Three ways to get a big t

A big t can come from a **big gap**, from **little spread** or from **a lot of data**. So a big t is not the same as a big effect. Always look at the gap itself.

:::example
title: Employees are supposed to spend 30 minutes a day on training. A random sample of 36 averages 27 minutes with s = 9. Is the true average different from 30? Use α = 0.05.

1. H₀: μ = 30. H₁: μ ≠ 30.
   why: The official number is the claim to test.
   uses: [stat-signif]

2. SE = 9 ÷ √36 = 1.5.
   why: This is the noise in an average of 36.
   uses: [stat-tdist]

3. t = (27 − 30) ÷ 1.5 = −2.
   why: Signal over noise.
   uses: []

4. Degrees of freedom: 35. The critical value is 2.03.
   why: Use n − 1, because s was estimated from the same data.
   uses: [stat-tdist]

5. 2 is less than 2.03, so **do not reject H₀**. It is close: p ≈ 0.053.
   why: The rule was set in advance. But do not treat 0.053 as if it were 0.5.
   uses: [stat-signif]

6. The 95% interval is 27 ± 2.03 × 1.5, or about 24.0 to 30.0 minutes.
   why: It shows the real situation better than "not significant": the average could be 30, but most believable values are lower.
   uses: [stat-tdist]
:::

:::practice
q: n = 9, x̄ = 12, s = 3, H₀: μ = 10. Find t and decide at α = 0.05.
answer: SE = 3 ÷ 3 = 1. t = **2**, with 8 degrees of freedom. The critical value is 2.31, so **do not reject**.
:::

:::problems
q: x̄ = 53, μ₀ = 50, SE = 1. Find t.
answer: **3**.

q: n = 16. How many degrees of freedom does the test have?
answer: **15**.

q: t = 2.5 with 24 degrees of freedom. Is it significant at 0.05?
answer: 2.5 is more than 2.06. **Yes**.

q: n = 100, x̄ = 70, s = 20, μ₀ = 66. Find t and decide.
answer: SE = 2. t = 4 ÷ 2 = **2**. The critical value is 1.98, so **reject H₀**, just barely.

q: The same gap and spread, but n = 25. Find t and decide.
answer: SE = 4. t = 4 ÷ 4 = **1**. Not more than 2.06, so **do not reject**.

q: A battery should last 20 hours. 10 batteries average 18.5 hours with s = 2. Use √10 ≈ 3.16.
answer: SE ≈ 0.63. t = −1.5 ÷ 0.63 ≈ −2.4. The critical value is 2.26, so **reject the claim**.

q: Why not use 1.96 as the critical value for 10 batteries?
answer: s is only a guess from 10 values, so extreme ratios happen **more often**. The t curve allows for that with 2.26.

q: t = 0.4. What does this say about the claim?
answer: The gap is **smaller than the ordinary wobble**. The data gives no reason to doubt the claim. It does not prove it.

q: A test of 40,000 customers gives t = 5 for an average of 60.10 dollars against a claim of 60. Should the boss be excited?
answer: **No**. The gap is real but only 10 cents. The large t comes from the huge sample.

q: You measure one person's blood pressure 50 times and run a t-test on "adults in the city". What is wrong?
answer: The 50 values are **not independent people**. They tell you about one person only.
:::
