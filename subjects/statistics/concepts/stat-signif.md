---
id: stat-signif
title: Statistical significance
prereqs: [stat-pvalue]
big: Decide how surprising is surprising enough, before you look at the data.
recap: "Choose a bar α, usually 0.05, before you start. If p is at or below α, the result is {{significant|statistically significant}}, and you reject H₀. "Significant" means "hard to explain by luck". It does not mean "important"."
check:
  q: A result is "statistically significant". What does that tell you?
  options: ["It is large", "It would be unusual if nothing were going on", "It is important", "It is certainly true"]
  answer: 1
  why: In statistics, the word means only that the p-value is under the bar. A result can be significant and tiny, or large and not significant.
---

## Draw the line first

A p-value is a sliding scale. But sometimes you have to decide: launch or not, treat or not. Then you need a line.

The line is called the {{alpha|significance level}}, **α** (alpha). By custom it is 0.05.

- **p ≤ α:** reject H₀. The result is {{significant|statistically significant}}.
- **p > α:** do not reject H₀.

**Choose α before you see the data.** Otherwise it is like shooting an arrow and then painting the target around it.

## What α means

If nothing is going on, p falls below 0.05 in 5% of studies, purely by luck. So α is **the false alarm rate you accept**. With α = 0.05, one test in 20 of things that do nothing will still come out "significant".

Is that acceptable? It depends on what a false alarm costs.

- Trying a new button color: 0.05, or even 0.10, is fine.
- Approving a drug with side effects: ask for much more.
- Announcing a new particle in physics: the bar is about 1 in 3.5 million, on one side.

## Nothing special about 0.05

It is a habit, not a law of nature. p = 0.049 and p = 0.051 are practically the same evidence. So do not just write "significant". Give the p-value and the size of the effect, and let the reader judge.

## The same thing as an interval

If a 95% confidence interval does *not* contain the H₀ value, then p is below 0.05. If it does, p is above. They are two views of the same calculation.

The interval tells you more. It also shows how large the effect might be.

## The word causes trouble

In everyday language, "significant" means "important". In statistics it does not. "A significant weight loss" in a news story may be 200 grams. Always ask: **how much?**

:::example
title: A store wants to know whether a new layout changes the average purchase, now 60 dollars. It picks α = 0.05. A random 100 customers spend 63 dollars on average, with a standard error of 1.4. Decide.

1. H₀: μ = 60. H₁: μ ≠ 60. α = 0.05.
   why: All of this is fixed before looking.
   uses: [stat-pvalue]

2. z = (63 − 60) ÷ 1.4 ≈ 2.14.
   why: Measure the gap in standard errors.
   uses: [stat-pvalue]

3. p ≈ 0.032.
   why: That is the area beyond 2.14 on both sides.
   uses: [stat-pvalue]

4. 0.032 is below 0.05, so **reject H₀**.
   why: The rule was set in advance.
   uses: []

5. 95% interval: 63 ± 1.96 × 1.4, or about 60.3 to 65.7. The increase could be as small as 30 cents or as large as almost 6 dollars.
   why: 60 is just outside, which agrees with the test. The interval also shows what is at stake.
   uses: []
:::

:::practice
q: α = 0.01 and p = 0.03. What do you decide?
answer: 0.03 is above 0.01, so **do not reject H₀**. With α = 0.05 you would have rejected it. This is why α must be fixed first.
:::

:::problems
q: α = 0.05 and p = 0.20. Is the result significant?
answer: **No**.

q: α = 0.05 and p = 0.004. Is it significant?
answer: **Yes**.

q: 1,000 drugs that do nothing are tested with α = 0.05. About how many look significant?
answer: 0.05 × 1,000 = **about 50**.

q: A 95% interval for a difference is 0.4 to 2.8. Is the difference significant at 0.05, with H₀ saying zero?
answer: **Yes**. Zero is outside the interval.

q: A 95% interval is −1.0 to 5.0. Is it significant at 0.05?
answer: **No**. Zero is inside.

q: A test that shuts down a dam on a false alarm costs millions. Would you raise or lower α?
answer: **Lower** it, if false alarms are the main worry. But then you will miss more real problems. The next lesson looks at this trade.

q: A researcher gets p = 0.06 with α = 0.05 and then says that he meant α = 0.10 all along. What is the problem?
answer: He **moved the line after seeing the result**. His real false alarm rate is higher than he says.

q: "The new diet led to significant weight loss (p = 0.001)." What question do you ask next?
answer: **How much weight?** The p-value does not say.

q: Study A finds p = 0.04 and study B finds p = 0.06. A newspaper says, "The studies disagree." Do they?
answer: **Not really**. The two p-values are very close. They only fall on different sides of an arbitrary line.
:::
