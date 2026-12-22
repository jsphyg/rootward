---
id: stat-paired
title: "Before and after: paired data"
prereqs: [stat-ttest]
big: "Compare each person with themselves. Then one column of differences is all you need."
recap: "Data is {{paired|paired}} when each value in one group belongs with one value in the other, such as before and after for the same person. Subtract to get one difference per pair, and run a t-test on the differences with H₀: mean difference = 0. This removes the differences between people."
check:
  q: You measure the same 20 people before and after a course. What do you test?
  options: ["The 40 values as two separate groups", "Only the after values", "The 20 differences, against zero", "The average of all 40 values"]
  answer: 2
  why: Each person has two values that belong together. Treating them as two separate groups throws away this link and makes the test weaker.
---

## Let people be their own comparison

Ten people try a sleep app. Some always sleep 5 hours, some always 9. If you compare the "before" group with the "after" group, those huge differences between people drown out a gain of half an hour.

But you have both numbers **for each person**. So subtract. Ann went from 5.0 to 5.6: a gain of 0.6. Ben went from 9.0 to 9.4: a gain of 0.4. It no longer matters that Ben sleeps far more than Ann. You have one clean number for each person.

Data like this is {{paired|paired}}.

## How to do it

1. For each pair, compute **after − before**.
2. Now you have *one* column of numbers. Find its average d̄ and its standard deviation.
3. Run an ordinary [[stat-ttest|t-test]] with H₀: the true mean difference is 0.

$$t = \frac{\bar{d}}{s_d / \sqrt{n}}$$

*n* is the number of **pairs**, not the number of measurements.

## When is data paired?

- The same person before and after.
- The left and right hand of one person.
- Twins, one in each group.
- Two brands of paint on the same fence board.

It is *not* paired just because the two groups have the same size. Ask: **is there a reason to put this value next to that one?** If you could shuffle one column and lose nothing, the data is not paired.

## A warning about before and after

Pairing removes the differences between people. It does not remove **time**. People may sleep better in spring, or because they are taking part in a study. So a control group is still needed if you want to say that the app *caused* the change.

:::example
title: Ten workers' output per hour rose by 3, 1, 4, 0, 5, 2, −1, 3, 4 and −1 units after a new layout. Is there evidence of a change? Use α = 0.05.

1. H₀: the true mean difference is 0.
   why: "Nothing changed" means that ups and downs balance out.
   uses: [stat-ttest]

2. The differences add to 20, so d̄ = 20 ÷ 10 = 2.
   why: This is the average gain per worker.
   uses: []

3. Their squared distances from 2 add to 42. s = √(42 ÷ 9) ≈ 2.16.
   why: Use the usual standard deviation, with n − 1 = 9.
   uses: [stat-ttest]

4. SE = 2.16 ÷ √10 ≈ 0.68, and t = 2 ÷ 0.68 ≈ 2.9.
   why: Signal over noise, for one column.
   uses: [stat-ttest]

5. The critical value for 9 degrees of freedom is 2.26. 2.9 is farther out, so **reject H₀**. (p ≈ 0.017)
   why: There are 10 pairs, so 9 degrees of freedom.
   uses: [stat-ttest]

6. Output changed. Whether the *layout* did it is not certain.
   why: There was no control group. A new season or a new boss could be the reason.
   uses: []
:::

:::practice
q: 16 pairs have a mean difference of 3 and a standard deviation of 4. Find t. Is it significant at 0.05?
answer: SE = 4 ÷ 4 = 1. t = **3** with 15 degrees of freedom. The critical value is 2.13, so **yes**.
:::

:::problems
q: Before: 70, 82, 65. After: 74, 81, 70. Find the differences.
answer: **4, −1, 5**.

q: 30 people are measured twice. What is n in the paired test?
answer: **30**.

q: Paired or not? You compare the pulse of 20 runners with the pulse of 20 swimmers.
answer: **Not paired**. No runner belongs with a particular swimmer.

q: Paired or not? You compare the prices of the same 25 products in two stores.
answer: **Paired**, by product.

q: Paired or not? You compare husbands' and wives' hours of sleep in 40 couples.
answer: **Paired**, by couple.

q: 25 pairs have a mean difference of −1.5 and a standard deviation of 5. Find t and decide at 0.05. The critical value is 2.06.
answer: SE = 5 ÷ 5 = 1. t = **−1.5**. It is not beyond 2.06, so **do not reject**.

q: Eight people's weight changed by −4, −2, −6, 1, −3, −5, 0 and −5 kg. Find the mean difference.
answer: −24 ÷ 8 = **−3 kg**.

q: For those eight, s ≈ 2.51 and √8 ≈ 2.83. Find t. The critical value for 7 degrees of freedom is 2.36.
answer: SE ≈ 0.89. t = −3 ÷ 0.89 ≈ **−3.4**. That is beyond 2.36, so **reject H₀**.

q: Why is a paired test usually stronger than comparing two separate groups?
answer: It removes the **differences between people**, which are often much larger than the effect. Less noise means a larger t.

q: Students take a hard test, study for a week and then take an easier test. The scores rise. What is the problem?
answer: The **tests are different**. The rise may come from the easier test and not from the studying.
:::
