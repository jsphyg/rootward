---
id: stat-twogroup
title: Comparing two groups
prereqs: [stat-ttest, stat-experiment]
big: Is the gap between the two averages larger than the wobble in the gap?
recap: "For two separate groups, SE = √(s₁² ÷ n₁ + s₂² ÷ n₂), and t = (x̄₁ − x̄₂) ÷ SE. The variances add even though the averages subtract. If chance decided who was in which group, a clear difference points to a cause."
check:
  q: Group A averages 78 and group B 74. The standard error of the difference is 2.1. What is the right conclusion at α = 0.05?
  options: ["The gap is 1.9 standard errors, just short of clear evidence", "A is better, because 78 is more than 74", "The groups are the same", "The gap is 4 standard errors"]
  answer: 0
  why: 4 ÷ 2.1 is about 1.9, a little less than the usual bar near 2. Two samples will nearly always have different averages. The question is whether the gap is more than luck.
---

## Two samples always differ

Split one class into two halves at random and compare their average heights. They will not be equal. Any two samples differ.

So "A had a higher average than B" means nothing by itself. The question is whether the gap is larger than you would expect from luck.

## The wobble of a gap

Each average has its own standard error. When you subtract one from the other, both uncertainties are still there. As with any difference of independent values, **the variances add**.

$$\text{SE} = \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}} \qquad t = \frac{\bar{x}_1 - \bar{x}_2}{\text{SE}}$$

You square the two standard errors, add them, and take the root.

## The test

H₀: μ₁ = μ₂. There is no true difference.

The exact degrees of freedom come from a long formula, and software does it for you.^[n_welch] By hand, use the smaller of n₁ − 1 and n₂ − 1. This is a little cautious. With more than about 30 in each group, the bar is close to 2.

## Do not stop at the p-value

Give the **interval for the difference** as well:

(x̄₁ − x̄₂) ± about 2 × SE

It tells you how large the difference could be. That is what people need to decide anything.

## A common mistake with intervals

People draw a 95% interval for each group, see that they overlap, and say "no difference". That is not right. Two intervals can overlap a little while the difference is still significant. Look at one interval, the one for the *difference*.

## What can you conclude?

- **Groups formed by chance** (an experiment): a clear difference means that the treatment caused it.
- **Groups that already existed** (smokers and non-smokers): a clear difference means only that the groups differ. There may be a confounder.

The arithmetic is the same. The conclusion is not.

:::example
title: 100 volunteers are divided at random. 36 learn with method A and score 24 on average (s = 6). 64 learn with method B and score 20 (s = 8). Is A better?

1. H₀: the two methods have the same true average.
   why: Start by assuming that nothing is going on.
   uses: [stat-ttest]

2. SE = √(6² ÷ 36 + 8² ÷ 64) = √(1 + 1) = √2 ≈ 1.41.
   why: The variances of the two averages add.
   uses: [stat-ttest]

3. t = (24 − 20) ÷ 1.41 ≈ 2.8.
   why: The gap is 2.8 standard errors.
   uses: [stat-ttest]

4. The bar for 35 degrees of freedom is 2.03. **Reject H₀.** (p is about 0.006 from software.)
   why: Use the smaller group's n − 1 to be cautious.
   uses: [stat-ttest]

5. Interval: 4 ± 2.03 × 1.41, or about 1.1 to 6.9 points.
   why: A is better by at least about 1 point, and perhaps by 7.
   uses: []

6. Chance decided who learned with which method, so **the method is the likely cause** for people like these volunteers.
   why: Random assignment balances everything else on average.
   uses: [stat-experiment]
:::

:::practice
q: Two groups of 45 each have s = 15. They average 105 and 98. Find t. Is it significant at 0.05?
answer: SE = √(225 ÷ 45 + 225 ÷ 45) = √10 ≈ 3.16. t = 7 ÷ 3.16 ≈ **2.2**. The bar is close to 2, so **yes**.
:::

:::problems
q: The standard errors of two averages are 3 and 4. What is the standard error of the difference?
answer: √(9 + 16) = **5**.

q: The averages are 52 and 47, and the standard error of the difference is 2. Find t.
answer: 5 ÷ 2 = **2.5**.

q: s₁ = 10, n₁ = 50, s₂ = 12, n₂ = 60. Find the standard error of the difference.
answer: √(100 ÷ 50 + 144 ÷ 60) = √(2 + 2.4) = √4.4 ≈ **2.1**.

q: The interval for the difference is −1.2 to 3.8. Is the difference significant at 0.05?
answer: **No**. Zero is inside.

q: A difference of 6 has a standard error of 2. Give an approximate 95% interval.
answer: 6 ± 4: **2 to 10**.

q: Paired or two groups? 40 people are divided at random, and half get a new pillow.
answer: **Two groups**. No one in one half belongs with someone in the other.

q: People who own dogs walk 20 minutes more a day than people who do not, and t = 6. Does owning a dog make people walk more?
answer: The difference is real, but people **chose** to own a dog. Active people may be more likely to get one. The test cannot tell cause from choice.

q: Two groups of 100 each have s = 20. How large must the gap between the averages be to reach t = 2?
answer: SE = √(400 ÷ 100 + 400 ÷ 100) = √8 ≈ 2.83. 2 × 2.83 ≈ **5.7**.

q: In a study, drug A is significantly better than a placebo, and drug B is not. Can you say that A is better than B?
answer: **No**. A may be just over the bar and B just under it. You have to compare **A with B directly**.
:::
