---
id: stat-rule68
title: The 68–95–99.7 rule
prereqs: [stat-normal]
big: "Within one standard deviation: about two thirds. Within two: almost all. Within three: nearly everyone."
recap: "On a normal curve, about 68% of values lie within 1 standard deviation of the mean, about 95% within 2, and about 99.7% within 3. Use symmetry to split what is left over between the two tails."
check:
  q: Test scores are normal with mean 70 and standard deviation 8. About what percent of scores are above 86?
  options: ["5%", "95%", "16%", "2.5%"]
  answer: 3
  why: 86 is 2 standard deviations above the mean. 95% are within 2, so 5% are outside, and half of those are on the high side. If you got 5%, you counted both tails.
---

## Three numbers to remember

Every normal curve hides the same three facts.

- About **68%** of values are within **1** standard deviation of the mean.
- About **95%** are within **2**.
- About **99.7%** are within **3**.

:::widget bell
mode: rule
mean: 170
sd: 8
unit: cm
caption: Made-up heights with a mean of 170 cm and a standard deviation of 8 cm. Step out one, two and three standard deviations.
:::

You will use the middle one all the time. If someone gives you a mean and a standard deviation for bell-shaped data, you can say at once where nearly everyone is: **the mean, plus or minus two standard deviations.**

## Splitting the tails

The curve is symmetric. So what is left over is shared equally.

| Outside | Total outside | On each side |
|---|---|---|
| 1 standard deviation | 32% | 16% |
| 2 standard deviations | 5% | 2.5% |
| 3 standard deviations | 0.3% | 0.15% |

To find the share *above* 2 standard deviations, use 2.5%, not 5%.

You can also build other shares. Between 1 and 2 standard deviations above the mean: 16% − 2.5% = 13.5%.

## How surprised should you be?

- Within 1: ordinary.
- Between 1 and 2: nothing special.
- Beyond 2: about 1 in 20. Worth a look.
- Beyond 3: about 1 in 370. Something may be going on, *or* the curve is not the right model.

But remember how many values you looked at. Among 1,000 values, about 3 will be beyond 3 standard deviations by luck.

:::example
title: Light bulbs last 1,000 hours on average with a standard deviation of 50 hours, and the lifetimes are normal. What percent last between 950 and 1,100 hours?

1. 950 is 1 standard deviation below, because 1,000 − 50 = 950.
   why: Turn hours into standard deviations.
   uses: [stat-normal]

2. 1,100 is 2 standard deviations above, because 1,000 + 2 × 50 = 1,100.
   why: Same step on the other side.
   uses: [stat-normal]

3. From 1 below up to the mean: half of 68% = 34%.
   why: The curve is symmetric, so each half holds the same share.
   uses: [stat-normal]

4. From the mean up to 2 above: half of 95% = 47.5%.
   why: The two sides reach different distances, so work them out separately.
   uses: [stat-normal]

5. 34% + 47.5% = **81.5%**.
   why: The two pieces touch but do not overlap.
   uses: []
:::

:::practice
q: Delivery times are normal with a mean of 30 minutes and a standard deviation of 4. Between what times do about 95% of deliveries fall?
answer: 30 ± 2 × 4: **from 22 to 38 minutes**.
:::

:::problems
q: On a normal curve, what percent of values are within 1 standard deviation of the mean?
answer: **About 68%.**

q: What percent are above the mean?
answer: **50%.**

q: Mean 50, standard deviation 5. What range holds about 99.7% of the values?
answer: 50 ± 15: **35 to 65**.

q: Mean 50, standard deviation 5. What percent are above 55?
answer: 1 standard deviation above: **about 16%**.

q: Mean 50, standard deviation 5. What percent are below 40?
answer: 2 below: **about 2.5%**.

q: Mean 50, standard deviation 5. What percent are below 55?
answer: 100% − 16% = **84%**.

q: Scores have mean 500 and standard deviation 100. Someone scores 700. About what percent of people scored lower?
answer: 2 above: 100% − 2.5% = **97.5%**.

q: Mean 100, standard deviation 15. What percent are between 85 and 130?
answer: 34% + 47.5% = **81.5%**.

q: A machine fills bags with a mean of 500 g and a standard deviation of 4 g. Bags under 492 g are rejected. How many of 10,000 bags is that?
answer: 492 is 2 below, so 2.5%. 0.025 × 10,000 = **about 250**.

q: Incomes in a town have a mean of 60,000 dollars and a standard deviation of 55,000. A friend says that about 2.5% of people earn less than −50,000 dollars. What went wrong?
answer: Incomes are **not normal**. They cannot go far below zero, and they have a long right tail. The rule does not apply.
:::
