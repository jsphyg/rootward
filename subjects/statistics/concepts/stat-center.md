---
id: stat-center
title: Mean or median?
prereqs: [stat-mean, stat-median, stat-shape]
big: A few extreme values drag the mean toward them. The median hardly moves.
recap: The mean uses every value, so {{outlier|outliers}} and long tails pull it. The median uses only the order, so it resists them. When data is {{skew|skewed}} right, the mean is usually above the median. For a typical value in skewed data, use the median.
check:
  q: House prices in a town are skewed right. Which is most likely?
  options: ["The mean is above the median", "The mean is below the median", "The two are equal", "You cannot take a mean of prices"]
  answer: 0
  why: A few very expensive houses pull the mean up. They count as only a few more values above the middle, so the median hardly changes.
---

## A millionaire walks in

Five people earn 30, 35, 40, 45 and 50 thousand dollars a year. The mean is 200 ÷ 5 = 40. The median is 40 too.

Now the person earning 50 leaves, and someone who earns 1,000 thousand takes the seat. The values are 30, 35, 40, 45 and 1,000.

- Mean: 1,150 ÷ 5 = 230 thousand.
- Median: still 40 thousand.

"The average person here earns 230,000" is a correct mean. It also describes nobody in the room.

:::widget dots
data: 30, 35, 40, 45, 50
show: mean, median
move: 46, 200
unit: thousand
caption: Drag the last value. The mean chases it. The median does not move at all.
:::

## Why they behave so differently

The mean adds up every value, so size matters. One huge value adds a huge amount.

The median only asks what is in the middle of the line. A value that is far above the middle counts the same as one that is just above it.

A summary that extreme values cannot push around is called {{resistant|resistant}}. The median is resistant. The mean is not.

## Shape tells you what to expect

- **Symmetric:** the two are close together.
- **Skewed right:** the mean is usually higher. The long tail pulls it right.
- **Skewed left:** the mean is usually lower.^[n_skewrule]

Our 20 commuters have a mean of 23.8 minutes and a median of 21.5. The mean is higher, which fits the tail to the right.

It works the other way too. If someone reports a mean far above the median, suspect a long right tail before you even see the data.

## Which should you use?

**Use the median** to describe a typical case when the data is skewed or has outliers. Incomes and house prices are nearly always reported this way.

**Use the mean** when the data is fairly symmetric, or when the total matters. Suppose 20 people share the cost of parking. The mean times 20 gives the bill. The median cannot tell you that.

**When in doubt, give both.** The gap between them is information.

## Do not hide behind the average

"Average" can mean either one. When a report says "average", ask which. Someone who wants a big number for salaries will choose the mean.

:::example
title: Eight homes on a street sold for 31, 34, 36, 38, 40, 41, 45 and 95 (in ten thousands of dollars). Give the mean and the median. Which describes the street better?

1. The sum is 360, so the mean is 360 ÷ 8 = **45**.
   why: Add every value and divide by how many there are.
   uses: [stat-mean]

2. The middle two are 38 and 40, so the median is (38 + 40) ÷ 2 = **39**.
   why: The list is in order and has 8 values.
   uses: [stat-median]

3. Only two of the eight homes sold for 45 or more.
   why: Compare the mean with the actual values.
   uses: []

4. The one home at 95 pulls the mean up.
   why: It sits far from the rest, out on the right.
   uses: [stat-shape]

5. The **median, 390,000 dollars**, describes the street better.
   why: It is close to what most of the homes sold for.
   uses: []
:::

:::practice
q: Five waiting times are 1, 2, 3, 4 and 40 minutes. Find the mean and the median. Which describes a usual wait?
answer: Mean: 50 ÷ 5 = 10. Median: **3**. Four of the five waits were 4 minutes or less, so the **median** describes a usual wait.
:::

:::problems
q: A histogram is close to symmetric. How do the mean and the median compare?
answer: They are **close together**.

q: The mean of a data set is 80 and the median is 52. Which way is it probably skewed?
answer: The mean is pulled up, so probably **skewed right**.

q: Scores on an easy test have a long tail on the left. Which is probably higher, the mean or the median?
answer: The few low scores pull the mean down. The **median** is probably higher.

q: The largest of 50 values was typed as 900 and should have been 90. What happens to the mean and the median when you fix it?
answer: The total falls by 810, so the **mean falls by 810 ÷ 50 = 16.2**. The **median stays the same**, as long as 90 is still above the middle.

q: A charity wants to know how much it raised from 300 gifts. It knows the mean gift and the median gift. Which one does it need?
answer: The **mean**. Mean × 300 gives the total. The median cannot give a total.

q: For 3, 4, 6, 6, 7, 8, 9, 10, 12, 15 and 30, find both. 
answer: The sum is 110, so the mean is 110 ÷ 11 = **10**. The 6th value of 11 is the median: **8**.

q: In that list, change 30 to 19. What are the mean and median now?
answer: The sum falls by 11, to 99. The mean is 99 ÷ 11 = **9**. The median is still **8**.

q: A company says its average salary is 95,000 dollars. Most workers earn about 50,000. Can both be right?
answer: **Yes**. If a few leaders earn a great deal, they pull the mean far above what most people earn. The company should also give the median.

q: Every value in a data set goes up by 10. What happens to the mean and the median?
answer: **Both go up by 10**. The whole picture slides over, and nothing changes its order.

q: Can the mean and the median be equal when the data is not symmetric?
answer: **Yes**. For example, 1, 5, 5, 6 and 8 has mean 25 ÷ 5 = 5 and median 5, but it is not a mirror image. Equal does not prove symmetric.
:::
