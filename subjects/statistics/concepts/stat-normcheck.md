---
id: stat-normcheck
title: Does the bell curve fit?
prereqs: [stat-rule68, stat-shape]
big: The formulas will give you an answer even when the bell curve is wrong. So check first.
recap: "Before you use a normal model, look at the histogram, count how many values lie within 1 and 2 standard deviations, and ask whether the curve predicts impossible values. Trust it most near the middle and least in the far tails."
check:
  q: Data has a mean of 12 minutes and a standard deviation of 11, and no value is below 0. Is a normal curve a good model?
  options: ["Yes, because it has a mean and a standard deviation", "Yes, if there are over 30 values", "No, it would put about 14% of values below zero", "It is impossible to say anything"]
  answer: 2
  why: Zero is only about 1.1 standard deviations below the mean, so the curve would put many values below zero, where there are none. Having more data does not change the shape of the data.
---

## The formula never complains

You can type any mean and standard deviation into a normal calculator. It will always give you a neat answer. It will not tell you that your data looks nothing like a bell. That is your job.

Here are four quick checks.

## 1. Look

Draw a [[stat-shape|histogram]]. Is there one hill? Are the two sides roughly alike? A long tail, two hills or a sharp wall all say no.

Do not expect perfection. Twenty values from a perfect bell curve can look quite lumpy.

## 2. Count

Compare the share within 1 and 2 standard deviations with 68% and 95%.

Take the 20 commuters. Their mean is 23.8 minutes and their standard deviation is 13.7. Within 1 standard deviation, from 10.1 to 37.5, there are 15 of 20 values, or 75%. That is close to 68%. So far, so good.

## 3. Ask about impossible values

Two standard deviations below the mean is 23.8 − 27.4 = −3.6 minutes. The curve says that about 2.5% of trips take *less* than that. No trip takes negative time.

The data also reaches 62 minutes, which is (62 − 23.8) ÷ 13.7 ≈ 2.8 standard deviations above. Nothing is anywhere near as far below. The shape leans, and a normal curve does not.

**A quick rule for things that cannot be negative:** if the mean is less than 2 standard deviations, do not use a normal curve.

## 4. Look at the tails

The middle of many shapes looks like a bell. The tails are where they differ, and the tails are usually what you care about: the late deliveries, the big losses.

Daily changes in stock prices look bell-shaped in the middle. But very large moves happen far more often than a normal curve allows. People who relied on the curve have been badly surprised.

## If it does not fit

- Report the **median and quartiles** instead. They work for any shape.
- **Count directly.** With 5,000 values, you do not need a curve to say what share is above 60.
- Take **logarithms**. Data with a long right tail often becomes bell-shaped. A later lesson does this.
- If you care about an *average*, relax. The next unit shows that averages are close to normal even when the data is not.

:::example
title: A clinic's 200 visits have a mean of 18 minutes and a standard deviation of 5. The histogram has one hill, slightly longer on the right. 138 visits are within 1 standard deviation and 191 within 2. Is a normal curve reasonable?

1. Within 1: 138 ÷ 200 = 69%.
   why: Compare with 68%. It is very close.
   uses: [stat-rule68]

2. Within 2: 191 ÷ 200 = 95.5%.
   why: Compare with 95%. Also very close.
   uses: [stat-rule68]

3. Impossible values: 18 ÷ 5 = 3.6, so zero is 3.6 standard deviations below the mean.
   why: The curve puts almost nothing below zero. No problem here.
   uses: [stat-rule68]

4. The shape has one hill and only a slight lean.
   why: Small differences are normal in real data.
   uses: [stat-shape]

5. **Yes, for questions about ordinary visits.** Be careful about very long ones.
   why: The slight right tail means that the curve may give too few of those.
   uses: []
:::

:::practice
q: Of 400 values, 310 are within 1 standard deviation of the mean. Does this look normal?
answer: 310 ÷ 400 = 77.5%, well above 68%. With 400 values that is a clear sign that it is **not quite normal**. Look at the histogram.
:::

:::problems
q: A histogram has two separate hills. Should you use a normal curve?
answer: **No**. A normal curve has one hill. There may be two different groups in the data.

q: About what share should be within 2 standard deviations, if the data is normal?
answer: **About 95%.**

q: Mean 40, standard deviation 30, and values cannot be negative. Apply the quick rule.
answer: 40 is less than 2 × 30 = 60, so **do not use a normal curve**.

q: Mean 40, standard deviation 6, and values cannot be negative. Does the quick rule rule it out?
answer: 40 ÷ 6 ≈ 6.7, so **no**. You still need to look at the shape.

q: The mean is much larger than the median. What does this suggest about using a normal curve?
answer: The data has a **long right tail**, so a normal curve fits badly.

q: You have only 8 values. Can a histogram tell you whether the data is normal?
answer: **Hardly.** So few values can look like almost anything. Use what you know about where the data comes from.

q: In 1,000 values, 12 are more than 3 standard deviations from the mean. How many would a normal curve predict?
answer: 0.3% of 1,000 is **about 3**. There are 4 times as many, so the tails are heavier than a bell curve's.

q: Exam scores run from 0 to 100, with a mean of 91 and a standard deviation of 8. What goes wrong with a normal curve?
answer: 100 is only 9 ÷ 8 ≈ 1.1 standard deviations above the mean. The curve would give **many scores over 100**. The scores are piled up near the top.
:::
