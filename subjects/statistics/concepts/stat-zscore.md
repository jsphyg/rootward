---
id: stat-zscore
title: Z-scores
prereqs: [stat-sd]
big: A z-score says how many standard deviations a value is from the mean.
recap: Subtract the mean, then divide by the {{sd|standard deviation}}. The answer is the {{zscore|z-score}}. A z of 2 means 2 standard deviations above the mean, and −1 means 1 below. Z-scores let you compare values from different scales.
check:
  q: A test has a mean of 70 and a standard deviation of 8. What is the z-score of 82?
  options: ["12", "−1.5", "10.25", "1.5"]
  answer: 3
  why: 82 is 82 − 70 = 12 points above the mean, and 12 ÷ 8 = 1.5 standard deviations. The number 12 is the distance in points, before dividing. It is positive, because 82 is above the mean.
---

## Which score is better?

You get 82 on a history test and 75 on a physics test. Which did you do better on, compared with everyone else?

| | Your score | Mean | Standard deviation |
|---|---|---|---|
| History | 82 | 78 | 8 |
| Physics | 75 | 63 | 6 |

In history you beat the mean by 4 points. Scores there usually vary by 8, so 4 is not much. In physics you beat the mean by 12 points, and scores usually vary by only 6. That is a lot.

## Count in standard deviations

Divide each distance by its standard deviation.

- History: (82 − 78) ÷ 8 = 0.5
- Physics: (75 − 63) ÷ 6 = 2

You were half a standard deviation above the mean in history and two above in physics. Physics was better.

That number is a {{zscore|z-score}}.

**z = (value − mean) ÷ standard deviation**

**Why divide?** Dividing by the standard deviation measures the distance in units of "usual distance". The points cancel, so a z-score has no unit. That is why you can compare tests, or even compare heights with weights.

## Reading a z-score

- **Positive:** above the mean. **Negative:** below it. **Zero:** exactly at the mean.
- **Between −1 and 1:** an ordinary value.
- **Beyond 2 or −2:** unusual in most data.
- **Beyond 3 or −3:** very unusual. Take a closer look.

These are habits, not laws. How rare a z-score is depends on the shape of the data.

## Going back

Turn the formula around to find the value: value = mean + z × standard deviation. A z of 1.5 on the history test is 78 + 1.5 × 8 = 90.

## Z-scores keep the shape

If you change every value in a data set to its z-score, the new mean is 0 and the new standard deviation is 1. Nothing else changes. A skewed histogram is still skewed. You have only relabeled the axis.

:::example
title: The 20 travel times have a mean of 23.8 minutes and a standard deviation of 13.7. Find the z-scores of the 62-minute trip and the 12-minute trip.

1. The distance for 62 is 62 − 23.8 = 38.2 minutes.
   why: Start with how far the value is from the mean.
   uses: [stat-sd]

2. z = 38.2 ÷ 13.7 ≈ **2.79**.
   why: Divide by the usual distance.
   uses: [stat-sd]

3. The distance for 12 is 12 − 23.8 = −11.8 minutes.
   why: Keep the sign. It says the trip is shorter than the mean.
   uses: []

4. z = −11.8 ÷ 13.7 ≈ **−0.86**.
   why: Same step.
   uses: [stat-sd]

5. The long trip is unusual. The short one is ordinary.
   why: 2.79 is beyond 2, and −0.86 is between −1 and 1.
   uses: []
:::

:::practice
q: Newborns in a hospital average 7.5 pounds with a standard deviation of 1.2. Find the z-score of a 5.7-pound baby.
answer: (5.7 − 7.5) ÷ 1.2 = −1.8 ÷ 1.2 = **−1.5**. The baby is 1.5 standard deviations below the mean.
:::

:::problems
q: The mean is 50 and the standard deviation is 10. Find the z-score of 70.
answer: (70 − 50) ÷ 10 = **2**.

q: Same data. Find the z-score of 45.
answer: (45 − 50) ÷ 10 = **−0.5**.

q: Same data. Find the z-score of 50.
answer: (50 − 50) ÷ 10 = **0**. The value is the mean.

q: The mean is 100 and the standard deviation is 15. Find the z-score of 121.
answer: (121 − 100) ÷ 15 = **1.4**.

q: The mean is 20 and the standard deviation is 4. What value has a z-score of 2.5?
answer: 20 + 2.5 × 4 = **30**.

q: The mean is 20 and the standard deviation is 4. What value has a z-score of −1.25?
answer: 20 − 1.25 × 4 = **15**.

q: A cat weighs 14 pounds and a dog weighs 70. Cats average 10 with a standard deviation of 2. Dogs like this average 60 with a standard deviation of 8. Which is heavier for its kind?
answer: Cat: (14 − 10) ÷ 2 = 2. Dog: (70 − 60) ÷ 8 = 1.25. The **cat**.

q: Your z-score on a test is −0.3. Did you do badly?
answer: You were **a little below the mean**, about a third of a standard deviation. That is an ordinary result.

q: A value of 64 has a z-score of 2, and the mean is 50. Find the standard deviation.
answer: 64 is 14 above the mean, and that is 2 standard deviations. 14 ÷ 2 = **7**.

q: In swimming, a time of 58 seconds has z = −2. In a throwing event, 41 meters has z = 1.5. Which is the better performance?
answer: For times, lower is better, so −2 is 2 standard deviations on the good side. The throw is 1.5 on the good side. The **swim** is better.

q: All the heights in a group are changed from inches to centimeters. What happens to the z-scores?
answer: The distances and the standard deviation are multiplied by the same number, so it cancels. **They do not change**.
:::
