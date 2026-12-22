---
id: stat-box
title: Box plots and outliers
prereqs: [stat-quartile]
big: Five numbers make a picture. The box holds the middle half of the data, and the lines reach out to the rest.
recap: A {{box-plot|box plot}} shows the smallest value, Q1, the median, Q3 and the largest value. The box runs from Q1 to Q3. A value more than 1.5 box lengths outside the box is flagged as a possible {{outlier|outlier}} and drawn as a dot.
check:
  q: In a box plot, what share of the data is inside the box?
  options: ["About a quarter", "About half", "All of it", "It depends on how long the box is"]
  answer: 1
  why: The box runs from Q1 to Q3. A quarter of the data is below Q1 and a quarter is above Q3, so about half is left inside. A long box means that half is spread out, not that it holds more values.
---

## Five numbers

You can sum up a whole data set with five numbers: the smallest value, Q1, the median, Q3 and the largest value. This is the {{five-number|five-number summary}}.

For the travel times, it is 5, 15, 21.5, 29.5 and 62.

A {{box-plot|box plot}} draws them to scale.

:::widget boxplot
Travel times: 5, 8, 11, 12, 14, 16, 17, 18, 19, 21, 22, 23, 24, 26, 28, 31, 34, 38, 47, 62
unit: minutes
caption: Each part holds about a quarter of the people. The right side is stretched out, which fits a tail to the right.
:::

- The **box** runs from Q1 to Q3.
- The **line in the box** is the median.
- The **whiskers** reach out to the smallest and largest values that are not outliers.
- A **dot** marks a possible outlier.

## Long does not mean more

Each of the four parts holds about the same number of values. A long part means the values in it are spread out. A short part means they are packed together. This feels backward at first, so check yourself each time.

## A rule for outliers

How far is too far? The usual rule uses the length of the box, the {{iqr|IQR}}.

1. Find 1.5 × IQR.
2. Go that far below Q1 and that far above Q3. These are the **fences**.
3. Anything outside the fences is a possible outlier.

For the trips, the IQR is 14.5, so 1.5 × 14.5 = 21.75.

- Lower fence: 15 − 21.75 = −6.75. No trip is below that.
- Upper fence: 29.5 + 21.75 = 51.25. The 62-minute trip is above it.

So 62 gets a dot, and the whisker stops at 47, the largest value inside the fence.^[n_fence]

**The rule flags. It does not judge.** In a large, skewed data set, many honest values land outside the fences. Look at the case before you call it an error.

## The best use: comparing groups

One box plot tells you less than a histogram. It cannot show two peaks. But several box plots side by side are easy to compare.

:::widget boxplot
Route A: 18, 19, 20, 21, 22, 23, 24
Route B: 10, 14, 17, 20, 26, 33, 41
unit: minutes
caption: Route B is a little faster on a typical day. Route A is far more dependable.
:::

:::example
title: Eleven push-up counts are 3, 4, 6, 6, 7, 8, 9, 10, 12, 15, 30. Q1 is 6 and Q3 is 12. Check for outliers and describe the box plot.

1. The IQR is 12 − 6 = 6.
   why: It is the length of the box.
   uses: [stat-quartile]

2. 1.5 × 6 = 9.
   why: The rule allows 1.5 box lengths on each side.
   uses: []

3. The fences are 6 − 9 = −3 and 12 + 9 = 21.
   why: Go down from Q1 and up from Q3.
   uses: []

4. The value **30 is a possible outlier**.
   why: It is above 21. Nothing is below −3.
   uses: []

5. The box runs from 6 to 12 with a line at 8. The whiskers reach 3 and 15, and a dot sits at 30.
   why: Each whisker stops at the last value inside the fence. The largest value that is not above 21 is 15.
   uses: [stat-quartile]
:::

:::practice
q: Q1 is 40 and Q3 is 60. Would a value of 95 be flagged?
answer: The IQR is 20, and 1.5 × 20 = 30. The upper fence is 60 + 30 = 90. Since 95 is above 90, **yes**.
:::

:::problems
q: Name the five numbers in a five-number summary.
answer: **Smallest value, Q1, median, Q3, largest value**.

q: What share of the data is above Q3?
answer: **About a quarter**.

q: A box runs from 30 to 50. How long is it, and what is that length called?
answer: 50 − 30 = **20**. It is the **interquartile range**.

q: Q1 is 10 and Q3 is 18. Find the fences.
answer: The IQR is 8, and 1.5 × 8 = 12. The fences are 10 − 12 = **−2** and 18 + 12 = **30**.

q: With those fences, which of −5, 0, 29 and 31 are flagged?
answer: Outside −2 to 30: **−5 and 31**.

q: The median line is close to the left end of the box, and the right whisker is long. What shape does that suggest?
answer: The upper values are more spread out. That suggests **skewed right**.

q: Two box plots have the same median. One box is twice as long as the other. What do you know?
answer: The typical values match, but **the middle half of one group is twice as spread out**.

q: Give the five-number summary of 2, 4, 4, 4, 5, 5, 7, 9, and check for outliers.
answer: Smallest 2, Q1 = 4, median 4.5, Q3 = 6, largest 9. The IQR is 2, and 1.5 × 2 = 3. The fences are 4 − 3 = 1 and 6 + 3 = 9. The value 9 is on the fence, not outside it. **No outliers**.

q: A friend says, "The right half of the box is longer, so more people are in it." Correct them.
answer: Each half of the box holds **about a quarter of the people**. Longer means more spread out, not more people.

q: What can a histogram show that a box plot hides?
answer: **The number of peaks**, and any gaps in the middle. Two very different histograms can have the same five numbers.
:::
