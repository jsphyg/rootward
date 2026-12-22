---
id: stat-cimean
title: Interval for a mean
prereqs: [stat-tdist]
big: "The estimate, plus or minus a few standard errors. That is all."
recap: "A 95% interval for a mean is x̄ ± t × s ÷ √n, with n − 1 degrees of freedom. Check that the sample is random and that, for small samples, there are no strong outliers. Then say it in words about the population average."
check:
  q: n = 16, x̄ = 52, s = 8, and t = 2.13. What is the 95% interval?
  options: ["35.0 to 69.0", "50.0 to 54.0", "49.9 to 54.1", "47.7 to 56.3"]
  answer: 3
  why: SE = 8 ÷ 4 = 2 and 2.13 × 2 = 4.26. If you got 35 to 69, you used s instead of the standard error. If you got 50 to 54, you forgot the multiplier.
---

## Five steps

1. **Check.** Is it a random sample? If n is below about 30, is the data free of strong outliers?
2. **Standard error:** s ÷ √n.
3. **Multiplier:** t for n − 1 degrees of freedom.
4. **Margin:** multiplier × standard error. Go that far on both sides of x̄.
5. **Say it**, about the average of the *population*, with units.

$$\bar{x} \pm t^{*} \cdot \frac{s}{\sqrt{n}}$$

## The commuters, one last time

The 20 commuters average 23.8 minutes with s = 13.7. Suppose they are a random sample from a town.

- SE = 13.7 ÷ √20 ≈ 3.06.
- With 19 degrees of freedom, t is 2.09.
- Margin: 2.09 × 3.06 ≈ 6.4.
- Interval: 23.8 ± 6.4, or **17.4 to 30.2 minutes**.

So the average for the town could be 18 or 29. Twenty people do not tell you much! With 2,000 people and the same spread, the margin would be only about 0.6 minutes.

One worry: the data leans to the right, and one trip takes 62 minutes. With n = 20, the interval is only a rough guide.

## What makes it narrow or wide

| Change | Effect on the interval |
|---|---|
| More data | Narrower |
| Data that varies more | Wider |
| More confidence | Wider |

You choose the first and the third. The second is a fact about the world, though careful measuring helps.

## Using it to decide

A maker says its bulbs last 1,000 hours on average. Your interval is 940 to 985. The claim is outside, so it does not fit your data. If your interval were 960 to 1,010, the claim would still be believable. That is *not* proof that it is true. It only means that your data cannot rule it out.

:::example
title: A random sample of 25 rental listings has a mean of 1,400 dollars and s = 200. Give a 95% interval. A site claims that the average rent is 1,500. Does this fit?

1. n = 25 is a little small, so look at the data. There are no strong outliers here.
   why: The t interval needs this for small samples.
   uses: [stat-tdist]

2. SE = 200 ÷ √25 = 40.
   why: Divide by the root of n.
   uses: [stat-tdist]

3. With 24 degrees of freedom, t = 2.06. The margin is 2.06 × 40 = 82.4.
   why: Multiply the standard error by t.
   uses: [stat-tdist]

4. 1,400 ± 82: **about 1,318 to 1,482 dollars**.
   why: This is the range of believable values for the average of all listings.
   uses: []

5. 1,500 is **outside**, so the claim does not fit these data well.
   why: Either the average is lower than claimed, or the sample is one of the unlucky 5%.
   uses: []
:::

:::practice
q: 100 parcels have a mean weight of 3.2 kg and s = 1.5 kg. Give a 95% interval. Use t = 1.98.
answer: SE = 1.5 ÷ 10 = 0.15. Margin: 1.98 × 0.15 ≈ 0.30. **2.9 to 3.5 kg.**
:::

:::problems
q: s = 20 and n = 100. Find the standard error.
answer: 20 ÷ 10 = **2**.

q: x̄ = 75, SE = 2 and t = 2.0. Give the interval.
answer: 75 ± 4: **71 to 79**.

q: n = 10, x̄ = 30, s = 6. Give the 95% interval. Use t = 2.26 and √10 ≈ 3.16.
answer: SE = 6 ÷ 3.16 ≈ 1.90. Margin ≈ 4.3. **25.7 to 34.3.**

q: n = 5, x̄ = 12, s = 2. Give the 95% interval. Use t = 2.78 and √5 ≈ 2.24.
answer: SE = 2 ÷ 2.24 ≈ 0.89. Margin ≈ 2.5. **9.5 to 14.5.**

q: A gym says that members train 4 hours a week on average. Your interval is 2.8 to 3.6. Does the claim fit?
answer: **No**. 4 is outside the interval.

q: Your interval for average waiting time is 8 to 14 minutes. The manager says, "So no one waits more than 14 minutes." Reply.
answer: The interval is about the **average**. Single customers can wait much longer.

q: Two studies measure the same thing. One gives 10 to 30, the other 18 to 22. Which one probably has more data?
answer: **The second.** Its interval is much narrower. (Less spread in the data could also be the reason.)

q: A sample of 15 incomes includes one of 4 million dollars. Should you report x̄ ± t × SE?
answer: **No**. One value controls both the mean and s. Report the median, or use the bootstrap with more data.

q: x̄ = 60, s = 12, n = 36, and you use a multiplier of 2. What is the interval? What if n were 144?
answer: SE = 2, so **56 to 64**. With 144, SE = 1, so **58 to 62**.
:::
