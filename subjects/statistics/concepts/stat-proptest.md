---
id: stat-proptest
title: Testing a percentage
prereqs: [stat-signif, stat-propdist]
big: How many standard errors is your percentage from the claimed one?
recap: "To test H₀: p = p₀, compute z = (p̂ − p₀) ÷ √(p₀(1 − p₀) ÷ n). Use the claimed p₀ in the standard error, because you assume that H₀ is true. Check that np₀ and n(1 − p₀) are at least 10."
check:
  q: A coin is tossed 100 times and gives 60 heads. What is z for H₀, "the coin is fair"?
  options: ["2", "10", "0.1", "6"]
  answer: 0
  why: SE = √(0.5 × 0.5 ÷ 100) = 0.05, and (0.60 − 0.50) ÷ 0.05 = 2. If you got 0.1, that is the gap before you divide by the standard error.
---

## The recipe

A website says that half of its users are happy with it. You ask 400 random users, and 56% say so. Is the true share different from 50%, or is it luck?

1. **Hypotheses.** H₀: p = 0.5. H₁: p ≠ 0.5. Take α = 0.05.
2. **Check.** Expected: 400 × 0.5 = 200 yes and 200 no. Both are at least 10.
3. **Standard error, as if H₀ were true.** √(0.5 × 0.5 ÷ 400) = 0.025.
4. **Test statistic.** z = (0.56 − 0.50) ÷ 0.025 = 2.4.
5. **P-value.** The area beyond 2.4 on both sides is about 0.016.
6. **Decide and say it.** 0.016 is below 0.05. There is good evidence that the true share is not 50%. It looks higher.

$$z = \frac{\hat{p} - p_0}{\sqrt{p_0(1-p_0)/n}}$$

p₀ ("p-naught") is the claimed value.

## Why p₀ and not p̂?

In a confidence interval, you put p̂ in the standard error, because you have no claim about the truth. In a test, you *do* have a claim, and you are asking what the data would look like if it were true. So use the claim.

The two standard errors are usually very close.

## Always add an interval

The test says "not 50%". It does not say what the share is. An interval does: 0.56 ± 1.96 × 0.0248 gives 51.1% to 60.9%. That is much more useful to the owner of the website.

## Small numbers

If you expect fewer than about 10 on either side, do not use z. Work out the chance directly with the binomial.

:::example
title: 10% of parcels used to arrive late. After a change of company, 24 of 300 are late. Is the rate different now? Use α = 0.05.

1. H₀: p = 0.10. H₁: p ≠ 0.10.
   why: "Nothing has changed" is the null.
   uses: [stat-signif]

2. Expected if H₀ is true: 300 × 0.10 = 30 late and 270 on time. Fine.
   why: Both must be at least 10 for the bell curve.
   uses: [stat-propdist]

3. SE = √(0.10 × 0.90 ÷ 300) ≈ 0.0173.
   why: Use the claimed 0.10.
   uses: [stat-propdist]

4. p̂ = 24 ÷ 300 = 0.08, so z = (0.08 − 0.10) ÷ 0.0173 ≈ −1.16.
   why: Measure the gap in standard errors.
   uses: [stat-propdist]

5. p ≈ 0.25, which is above 0.05. **Do not reject H₀.**
   why: A fair share of samples of 300 would show 8% even if nothing had changed.
   uses: [stat-signif]

6. This does not prove that the rate is still 10%.
   why: A real drop to 8% would be hard to see with only 300 parcels.
   uses: [stat-signif]
:::

:::practice
q: H₀: p = 0.20. In a sample of 400, 26% say yes. Find z.
answer: SE = √(0.2 × 0.8 ÷ 400) = 0.02. z = 0.06 ÷ 0.02 = **3**. This is strong evidence against 20%.
:::

:::problems
q: H₀: p = 0.5 and n = 100. Find the standard error.
answer: √(0.25 ÷ 100) = **0.05**.

q: p̂ = 0.46, p₀ = 0.50, SE = 0.02. Find z.
answer: −0.04 ÷ 0.02 = **−2**.

q: Can you use z for H₀: p = 0.03 with n = 200?
answer: 200 × 0.03 = 6. **No**, that is fewer than 10.

q: A seed company says that 80% of its seeds grow. You plant 100, and 72 grow. Find z.
answer: SE = √(0.8 × 0.2 ÷ 100) = 0.04. z = (0.72 − 0.80) ÷ 0.04 = **−2**.

q: With α = 0.05, what do you decide about the seed company?
answer: p ≈ 0.046, which is below 0.05. **Reject the claim**, though only just.

q: A coin gives 520 heads in 1,000 tosses. Find z. Is it unfair at α = 0.05?
answer: SE = √(0.25 ÷ 1,000) ≈ 0.0158. z = 0.02 ÷ 0.0158 ≈ 1.27. That is less than 1.96, so **there is no clear evidence**.

q: The same share, 52%, in 10,000 tosses. Find z.
answer: SE = 0.005. z = 0.02 ÷ 0.005 = **4**. Now it is very strong evidence. The same gap means more with more data.

q: You find z = 4 for that coin. Is it a badly unfair coin?
answer: **No**. It lands on heads about 52% of the time. The evidence is strong, but the effect is small.

q: Why does the test use p₀ in the standard error, and the interval p̂?
answer: The test asks what would happen **if the claim were true**. The interval has no claim to use, so it takes the best estimate.
:::
