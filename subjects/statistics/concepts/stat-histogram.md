---
id: stat-histogram
title: Histograms
prereqs: [stat-types, stat-freq]
big: A histogram sorts measurements into equal ranges and draws a bar for each range, so you can see where the values pile up.
recap: A {{histogram|histogram}} splits a number line into equal ranges called {{bin|bins}}. The height of each bar is how many values fall in that bin. The bars touch, because the number line has no gaps. Changing the bin width can change what you see.
check:
  q: A histogram of trip times has bins of 10 minutes. The bar from 20 to 30 has height 6. What does that mean?
  options: ["One trip took 6 minutes", "6 trips took from 20 up to 30 minutes", "6% of trips took 20 minutes", "The trips took 26 minutes on average"]
  answer: 1
  why: The height is a count of cases, and the bin says which values were counted. It does not give the exact times or an average. The height would only be a percent if the axis said so.
---

## Why bars for each value fail

Here are the travel times for all 20 people in the office survey, in minutes, sorted.

5, 8, 11, 12, 14, 16, 17, 18, 19, 21, 22, 23, 24, 26, 28, 31, 34, 38, 47, 62

Try a bar for each value. Every time appears once, so you get 20 bars of height 1. That shows nothing. Measurements rarely repeat exactly, so you have to group them.

## Sort the values into bins

Cut the number line into equal ranges. Each range is a {{bin|bin}}. Then count how many values land in each.

| Minutes | Values | Count |
|---|---|---|
| 0 to 10 | 5, 8 | 2 |
| 10 to 20 | 11, 12, 14, 16, 17, 18, 19 | 7 |
| 20 to 30 | 21, 22, 23, 24, 26, 28 | 6 |
| 30 to 40 | 31, 34, 38 | 3 |
| 40 to 50 | 47 | 1 |
| 50 to 60 | none | 0 |
| 60 to 70 | 62 | 1 |

*Notice: the counts add to 20. The empty bin stays in the table, because the gap is part of the story.*

**What about a value on the edge?** A trip of exactly 20 minutes could go in either bin. Pick one rule and keep it. Here, a bin includes its left edge but not its right edge, so 20 goes in "20 to 30".^[n_edges]

Draw a bar over each bin, as tall as its count. That is a {{histogram|histogram}}.

:::widget bins
data: 5, 8, 11, 12, 14, 16, 17, 18, 19, 21, 22, 23, 24, 26, 28, 31, 34, 38, 47, 62
widths: 2, 5, 10, 15, 20, 35
start: 10
unit: minutes
caption: Most trips take 10 to 30 minutes, and one is far longer than the rest. Drag the slider to change the width of the bins.
:::

## The bin width changes the picture

Drag the slider all the way down. With bins 2 minutes wide, you get a row of short bars and gaps. You can see single people, but no pattern.

Drag it all the way up. With bins 35 minutes wide, there are only two bars. The pattern is hidden inside them.

Somewhere between, the picture makes sense. There is no single right width. Try a few. If something shows up at several widths, believe it. If it shows up at only one, be careful.^[n_howmany]

**Why it matters.** Someone else chose the bins in every histogram you are shown. A different choice might tell a different story.

## A histogram is not a bar chart

| | Bar chart | Histogram |
|---|---|---|
| Shows | Groups | Amounts |
| Bars | Have gaps | Touch |
| Order | You choose | Fixed by the number line |

The bars touch because one bin starts exactly where the last one stops. An empty space in a histogram means that no values were there.

## Reading one

Count the people whose trip takes 30 minutes or more. Add the bars from 30 up: 3 + 1 + 0 + 1 = 5 people. That is 5 ÷ 20 = 25% of the office.

You cannot count the people over 35 minutes. That cuts through the middle of a bin, and the bar does not say where inside the bin its values are.

:::example
title: Ten quiz scores are 52, 58, 61, 67, 70, 74, 75, 79, 83, 95. Make a histogram table with bins 10 wide, starting at 50. What share scored 70 or more?

1. The bins are 50 to 60, 60 to 70, 70 to 80, 80 to 90 and 90 to 100.
   why: The bins must be equal in width and cover every score from 52 to 95.
   uses: [stat-types]

2. 50 to 60 holds 52 and 58: **2**. 60 to 70 holds 61 and 67: **2**.
   why: A bin includes its left edge, not its right edge, so the score of 70 is not counted here.
   uses: [stat-freq]

3. 70 to 80 holds 70, 74, 75 and 79: **4**. 80 to 90 holds 83: **1**. 90 to 100 holds 95: **1**.
   why: The 70 goes here, by the same rule.
   uses: [stat-freq]

4. Check: 2 + 2 + 4 + 1 + 1 = 10.
   why: Every score must land in exactly one bin.
   uses: []

5. Scores of 70 or more: 4 + 1 + 1 = 6, and 6 ÷ 10 = **60%**.
   why: Add the bars from 70 up, then divide by the total.
   uses: [stat-freq]
:::

:::practice
q: The heights of 8 plants in inches are 3, 5, 6, 10, 11, 12, 14, 19. Use bins 5 wide, starting at 0. How tall is each bar?
answer: 0 to 5 holds 3: **1**. 5 to 10 holds 5 and 6: **2**. 10 to 15 holds 10, 11, 12 and 14: **4**. 15 to 20 holds 19: **1**. Check: 1 + 2 + 4 + 1 = 8.
:::

:::problems
q: Should you use a histogram for favorite color? Why?
answer: **No**. Color is categorical, and a histogram needs amounts on a number line. Use a bar chart.

q: Bins are 0 to 10, 10 to 20 and 20 to 30, with the left edge included. Where does 10 go?
answer: The left edge is included, so 10 goes in **10 to 20**.

q: The bars of a histogram have heights 3, 8, 6 and 3. How many values are there?
answer: Every value is in one bin: 3 + 8 + 6 + 3 = **20**.

q: Sort 2, 4, 5, 7, 9, 12, 13 into bins 5 wide, starting at 0. Give the counts.
answer: 0 to 5 holds 2 and 4: **2**. 5 to 10 holds 5, 7 and 9: **3**. 10 to 15 holds 12 and 13: **2**. The total is 7.

q: Why do the bars of a histogram touch?
answer: **One bin starts where the last one stops**. The number line has no gaps between bins.

q: A histogram has an empty space between 40 and 50. What does it tell you?
answer: **No values fell from 40 up to 50**. It is a real gap in the data, not a style choice.

q: The bars for ages 0 to 20, 20 to 40, 40 to 60 and 60 to 80 have heights 5, 12, 10 and 3. What percent are 40 or older?
answer: The total is 5 + 12 + 10 + 3 = 30. From 40 up: 10 + 3 = 13. Then 13 ÷ 30 ≈ 0.433, or about **43%**.

q: Using the same bars, can you find how many people are 50 or older?
answer: **No**. Age 50 is in the middle of the 40 to 60 bin, and the bar does not say where its 10 people are. The answer is somewhere from 3 to 13.

q: A histogram of 500 values uses 2 bins. What is the likely problem, and what would you do?
answer: Two bars **hide any pattern** inside them. Use narrower bins, and try several widths.

q: Two students graph the same 30 values. One sees a single peak and the other sees five. How can both be right?
answer: They used **different bin widths**. Narrow bins turn small accidents into peaks. They should try widths in between and trust what keeps showing up.

q: Sort 12, 15, 15, 18, 20, 21, 24, 27, 30, 36 into bins 6 wide, starting at 12. What share is in the tallest bin?
answer: 12 to 18 holds 12, 15 and 15: 3. 18 to 24 holds 18, 20 and 21: 3. 24 to 30 holds 24 and 27: 2. 30 to 36 holds 30: 1. 36 to 42 holds 36: 1. The total is 10. Two bins tie for tallest, and each has 3 ÷ 10 = **30%**.
:::
