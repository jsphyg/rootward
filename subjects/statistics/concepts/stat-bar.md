---
id: stat-bar
title: Honest bar charts
prereqs: [stat-types, stat-freq]
big: A bar chart turns each group's count into a length. It only tells the truth if every bar starts at zero.
recap: A {{bar-chart|bar chart}} draws one bar for each group. The length of the bar shows the count or the share. Readers compare lengths, so the axis must start at zero. If it starts higher, small differences look huge.
check:
  q: One bar stands for 50 and another for 55. The axis starts at 45. How do the bars look?
  options: ["The second looks twice as tall", "The second looks a little taller", "They look the same", "The second looks 5 times as tall"]
  answer: 0
  why: Above 45, the first bar is 50 − 45 = 5 units tall and the second is 55 − 45 = 10. So the second looks twice as tall. The real difference is only 10%.
---

## From a table to bars

Here are the office survey counts again.

:::widget bars
Car: 11
Bus: 5
Bike: 3
Walk: 1
unit: people
caption: The car bar is a little more than twice as long as the bus bar, because 11 is a little more than twice 5.
:::

A {{bar-chart|bar chart}} gives each group its own bar. The length of the bar is the count. You see the biggest group at once, without reading a single number.

The bars have gaps between them. The gaps say that these are separate groups, not points along a scale.

## Length is the message

When you look at bars, you compare lengths. A bar twice as long reads as "twice as many". That only works if the length really does match the amount. And that only happens when the bar starts at zero.

Drag the slider to move where the axis starts.

:::widget axis-start
Brand A: 80
Brand B: 84
unit: points
caption: The numbers never change. Only the starting point of the axis does.
:::

At zero, the two scores look almost equal, and they are. Start the axis at 76, and Brand B looks twice as good.

**Why it happens.** Cutting the axis chops the same amount off every bar. Take 76 off both and you are left with 4 and 8. The {{ratio|ratio}} of the lengths is now 2 to 1, but the ratio of the real scores is 84 ÷ 80 = 1.05.

## How to check a bar chart

1. **Find where the axis starts.** If it is not zero, stop comparing lengths and read the numbers.
2. **Read what the bars count.** Counts and percents can tell different stories when the groups are different sizes.
3. **Look at the shape of the bars.** They should differ in length only.

That third point catches a common trick. Suppose a chart uses pictures of houses, and the second house is drawn twice as tall *and* twice as wide. Its area is 2 × 2 = 4 times as big. A doubling now looks like four times as much.

## Put the bars in a useful order

Groups like car and bus have no order of their own, so sort them from biggest to smallest. The ranking is then easy to read. If the groups do have an order, like small, medium, large, keep it.

## When zero is not needed

The zero rule is for bars, because bars are read by length. A line chart shows change by its slope, so it can start elsewhere, as long as the axis is clearly labeled.^[n_linezero]

:::example
title: A chart compares two phone plans. Plan X scores 72 for customer happiness and Plan Y scores 78. The axis runs from 70 to 80. How does it look, and what is true?

1. Length of the X bar: 72 − 70 = 2. Length of the Y bar: 78 − 70 = 8.
   why: The axis starts at 70, so only the part above 70 is drawn.
   uses: []

2. The Y bar looks 8 ÷ 2 = **4 times** as tall.
   why: Readers compare lengths.
   uses: []

3. The real scores give 78 ÷ 72 ≈ 1.08, so Y is about **8% higher**.
   why: Compare the full amounts, measured from zero.
   uses: [algebra:alg-percent]

4. The fix: start the axis at 0, or show the two numbers without bars.
   why: Then the lengths match the amounts again.
   uses: [stat-freq]
:::

:::practice
q: Two bars show 30 and 36. The axis starts at 24. How many times as tall does the second bar look? What is the real ratio?
answer: The drawn lengths are 30 − 24 = 6 and 36 − 24 = 12. The second looks **2 times** as tall. The real ratio is 36 ÷ 30 = **1.2**.
:::

:::problems
q: Should you use a bar chart for favorite ice cream flavor? Why?
answer: **Yes**. Flavor is categorical, and a bar chart shows how many cases are in each group.

q: On a bar chart that starts at zero, one bar is 3 times as long as another. The short bar stands for 12. What does the long bar stand for?
answer: Lengths match amounts when the axis starts at zero. 3 × 12 = **36**.

q: Two bars show 40 and 44. The axis starts at 36. How many times as tall does the second look?
answer: 40 − 36 = 4 and 44 − 36 = 8. It looks **2 times** as tall.

q: For the same two bars, what is the real ratio?
answer: 44 ÷ 40 = **1.1**. The second is 10% bigger.

q: In what order would you put the bars for "never, sometimes, often, always"? Why?
answer: **Keep that order**. The groups already have one, so sorting by size would scramble it.

q: A poster shows sales doubling with two coins. The second coin is twice as wide and twice as tall as the first. What is wrong?
answer: The second coin covers 2 × 2 = **4 times the area**. A doubling looks like four times as much. Make both coins the same width, or use plain bars.

q: School A had 30 students absent out of 600. School B had 20 absent out of 200. Which bars would you draw to compare the schools fairly, and what would they show?
answer: The schools are different sizes, so draw **percents**. School A: 30 ÷ 600 = 5%. School B: 20 ÷ 200 = 10%. **School B's bar is twice as long**.

q: A news chart shows an unemployment rate of 5.0% last year and 5.5% this year. The axis starts at 4.8%. How does the change look, and what is it really?
answer: Drawn lengths: 5.0 − 4.8 = 0.2 and 5.5 − 4.8 = 0.7. This year looks 0.7 ÷ 0.2 = **3.5 times** as high. Really, 5.5 ÷ 5.0 = 1.1, so the rate is **10% higher** than it was, a rise of half a percentage point.

q: Two bars show 40 and 60. How many times as tall does the second look if the axis starts at 0? At 20? At 30?
answer: From 0: 60 ÷ 40 = **1.5**. From 20: 40 ÷ 20 = **2**. From 30: 30 ÷ 10 = **3**. The higher the axis starts, the bigger the gap looks. Only the first answer is true.
:::
