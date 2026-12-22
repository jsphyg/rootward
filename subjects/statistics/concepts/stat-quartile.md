---
id: stat-quartile
title: Quartiles and percentiles
prereqs: [stat-median, stat-freq]
big: The median cuts the data in half. Quartiles cut it into quarters, and percentiles cut it into hundredths.
recap: The first {{quartile|quartile}}, Q1, is the median of the lower half. Q3 is the median of the upper half. The {{iqr|interquartile range}}, Q3 − Q1, is the width of the middle half. A {{percentile|percentile}} is the value with a given percent of the data at or below it.
check:
  q: A baby is at the 80th percentile for weight. What does that mean?
  options: ["The baby is 80% of the usual weight", "About 80% of babies weigh more", "The baby gained 80%", "About 80% of babies that age weigh the same or less"]
  answer: 3
  why: A percentile gives the share of the group at or below a value. So about 80% weigh the same or less, and about 20% weigh more. It says nothing about a percent of the weight itself.
---

## Cut each half in half

The median splits the data into a lower half and an upper half. Take the median of each half, and you have four quarters.

Here are the 20 travel times. The median is 21.5, so 10 values fall in each half.

- Lower half: 5, 8, 11, 12, 14, 16, 17, 18, 19, 21. Its median is (14 + 16) ÷ 2 = 15.
- Upper half: 22, 23, 24, 26, 28, 31, 34, 38, 47, 62. Its median is (28 + 31) ÷ 2 = 29.5.

These cut points are {{quartile|quartiles}}.

- **Q1 = 15.** About a quarter of the trips are shorter.
- **Q2 = 21.5.** This is the median.
- **Q3 = 29.5.** About three quarters are shorter.

If the number of values is odd, leave the middle one out of both halves.^[n_quartile]

## The middle half

The distance from Q1 to Q3 is the {{iqr|interquartile range}}, or IQR.

**IQR = Q3 − Q1**

For the trips, it is 29.5 − 15 = 14.5 minutes. The middle half of the people have trips within a 14.5-minute window.

**Why use this and not the full range?** The {{range|range}}, largest minus smallest, is 62 − 5 = 57 minutes. One person with a long trip sets it. The IQR ignores the top and bottom quarters, so a single extreme value cannot stretch it.

## Percentiles

Quartiles are three special {{percentile|percentiles}}. The 90th percentile is the value with 90% of the data at or below it. Q1 is the 25th percentile, the median is the 50th, and Q3 is the 75th.

To find what percentile a value is at, count how many values are at or below it and divide by the total. A 38-minute trip has 18 of the 20 values at or below it: 18 ÷ 20 = 0.90. It is at the 90th percentile.

## A percentile is not a percent score

You can get 60% of the questions right on a hard test and be at the 95th percentile. The 60% is your score. The 95th percentile says how you compare with everyone else.

:::example
title: Eleven people did this many push-ups: 3, 4, 6, 6, 7, 8, 9, 10, 12, 15, 30. Find the quartiles and the IQR.

1. The median is the 6th value: **8**.
   why: (11 + 1) ÷ 2 = 6, and the list is in order.
   uses: [stat-median]

2. The lower half is 3, 4, 6, 6, 7. Its median is **Q1 = 6**.
   why: There is an odd number of values, so the middle one, 8, belongs to neither half.
   uses: [stat-median]

3. The upper half is 9, 10, 12, 15, 30. Its median is **Q3 = 12**.
   why: Same step on the other side.
   uses: [stat-median]

4. The IQR is 12 − 6 = **6**.
   why: It is the width of the middle half.
   uses: []

5. In words: the middle half of the group did between 6 and 12.
   why: The person who did 30 has no effect on this summary.
   uses: []
:::

:::practice
q: Find Q1, the median, Q3 and the IQR of 2, 4, 4, 4, 5, 5, 7, 9.
answer: The median is (4 + 5) ÷ 2 = **4.5**. The lower half is 2, 4, 4, 4, so Q1 = **4**. The upper half is 5, 5, 7, 9, so Q3 = (5 + 7) ÷ 2 = **6**. The IQR is 6 − 4 = **2**.
:::

:::problems
q: Q1 is 20 and Q3 is 34. Find the IQR.
answer: 34 − 20 = **14**.

q: What percentile is the median?
answer: Half the data is at or below it, so the **50th**.

q: Find the range of 10, 12, 14, 16, 18, 20, 22.
answer: 22 − 10 = **12**.

q: Find Q1 and Q3 of 10, 12, 14, 16, 18, 20, 22.
answer: The median is 16, and it belongs to neither half. Lower half: 10, 12, 14, so Q1 = **12**. Upper half: 18, 20, 22, so Q3 = **20**.

q: 45 of 60 runners finished in 30 minutes or less. What percentile is a time of 30 minutes?
answer: 45 ÷ 60 = 0.75. It is the **75th percentile**.

q: A student is at the 35th percentile in a grade of 200 students. About how many scored the same or lower?
answer: 0.35 × 200 = **70 students**.

q: For running times, is it better to be at the 5th percentile or the 95th?
answer: A low time is a fast time. The **5th percentile** means only about 5% were as fast or faster.

q: Find the quartiles and IQR of 20, 22, 25, 27, 31, 33, 38, 40, 44.
answer: The median is the 5th value, 31. Lower half: 20, 22, 25, 27, so Q1 = (22 + 25) ÷ 2 = **23.5**. Upper half: 33, 38, 40, 44, so Q3 = (38 + 40) ÷ 2 = **39**. The IQR is 39 − 23.5 = **15.5**.

q: The largest value in a data set is doubled. What happens to the range and the IQR?
answer: The **range grows**. The **IQR stays the same**, because it does not use the largest value.

q: Two cities have the same median rent, 1,200 dollars. City A has an IQR of 200 and City B has an IQR of 900. What is different?
answer: In City A, the middle half of rents sit within 200 dollars of each other. In City B they are spread over 900. **Rents vary much more in City B**, though the middle is the same.
:::
