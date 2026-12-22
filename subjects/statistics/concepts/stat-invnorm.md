---
id: stat-invnorm
title: From a probability back to a value
prereqs: [stat-normarea, algebra:alg-formula]
big: "You know the share. You want the cutoff. Run the steps in reverse."
recap: "To find the value with a given share below it: find the z-score for that share, then compute x = μ + zσ. For the top 10%, use the z with 90% below it."
check:
  q: You want the score that only the top 10% beat. Which area do you look up?
  options: ["0.10 below", "0.90 below", "0.10 above and below", "0.05 below"]
  answer: 1
  why: If 10% are above the cutoff, 90% are below it, and tables give the area below. Looking up 0.10 gives the cutoff for the *bottom* 10%.
---

## The question turned around

Before, you had a value and wanted a share: "What percent score above 650?" Now you have the share and want the value: **"What score puts you in the top 10%?"**

Go backward.

1. **Turn the question into an area below.** Top 10% means that 90% are below.
2. **Find the z with that area.** For 0.90, z = 1.28.
3. **Turn z back into a value.**

The last step comes from rearranging z = (x − μ) ÷ σ. Multiply by σ, and then add μ:

**x = μ + zσ**

Read it as "start at the mean and walk z standard deviations". For scores with mean 500 and standard deviation 100: 500 + 1.28 × 100 = 628.

## The z-scores you will meet

| Area below | 0.05 | 0.10 | 0.25 | 0.50 | 0.75 | 0.90 | 0.95 | 0.975 | 0.99 |
|---|---|---|---|---|---|---|---|---|---|
| z | −1.645 | −1.28 | −0.67 | 0 | 0.67 | 1.28 | 1.645 | 1.96 | 2.33 |

Below the middle, z is negative, so you walk to the left of the mean.

In a spreadsheet, NORM.INV(0.90, 500, 100) does all of this at once.

:::widget bell
mode: inverse
mean: 500
sd: 100
start: 90
caption: Choose the share below. The curve shows the cutoff. Notice how fast the value climbs as you go past 95%.
:::

## Where does 1.96 come from?

You want the *middle* 95%. That leaves 5% outside, with 2.5% in each tail. So the upper cutoff has 97.5% below it, and its z is 1.96. The "2" in the 68–95–99.7 rule is 1.96, rounded. You will see 1.96 again in every 95% confidence interval.

:::example
title: A phone battery lasts 20 hours on average with a standard deviation of 2, and is normal. The maker wants to promise a time that 95% of phones beat. What should it promise?

1. If 95% are above the cutoff, 5% are below it.
   why: Tables give the area below.
   uses: [stat-normarea]

2. The z for 0.05 is −1.645.
   why: The cutoff is on the low side, so z must be negative.
   uses: [stat-normarea]

3. x = 20 + (−1.645) × 2 = 20 − 3.29 = 16.71.
   why: Walk 1.645 standard deviations down from the mean.
   uses: [algebra:alg-formula]

4. Promise **"at least 16.7 hours"**, or 16.5 to be safe.
   why: Rounding down keeps the promise true for slightly more phones.
   uses: []
:::

:::practice
q: Heights have mean 170 cm and standard deviation 8. How tall must a door be so that 99% of people fit under it?
answer: z = 2.33. 170 + 2.33 × 8 = 188.64, so **about 189 cm**.
:::

:::problems
q: Which z has half of the area below it?
answer: **0**.

q: You want the top 5%. What area do you look up, and what is z?
answer: Below: **0.95**. z = **1.645**.

q: Mean 50, standard deviation 10. Find the value with 90% below it.
answer: 50 + 1.28 × 10 = **62.8**.

q: Mean 50, standard deviation 10. Find the value with 25% below it.
answer: 50 − 0.67 × 10 = **43.3**. This is the first quartile.

q: What is the interquartile range of that curve?
answer: Q3 = 50 + 6.7 = 56.7. 56.7 − 43.3 = **13.4**. For any normal curve it is about 1.34σ.

q: Deliveries take 30 minutes with a standard deviation of 4. What time do only 1% go over?
answer: 30 + 2.33 × 4 = 39.32, so **about 39 minutes**.

q: Between which two values does the middle 95% of those deliveries fall? Use 1.96.
answer: 30 ± 1.96 × 4 = 30 ± 7.84. **22.2 to 37.8 minutes.**

q: The middle 80% of scores lie between which z-scores?
answer: 20% is outside, 10% on each side. **−1.28 and 1.28.**

q: A value is 74, the mean is 62 and z is 1.5. What is the standard deviation?
answer: 74 = 62 + 1.5σ, so 12 = 1.5σ and **σ = 8**.

q: A machine fills bottles with a standard deviation of 3 ml. The label says 500 ml, and only 1% of bottles may hold less. Where should the mean be set?
answer: 500 = μ − 2.33 × 3, so μ = 500 + 6.99 = **about 507 ml**.
:::
