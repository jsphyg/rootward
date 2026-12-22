---
id: stat-median
title: The median
prereqs: [stat-data]
big: Put the values in order. The one in the middle is the median.
recap: The {{median|median}} is the middle value once the data is sorted. With an even number of values, it is halfway between the middle two. Half the data is at or below it, and half is at or above.
check:
  q: What is the median of 9, 2, 7, 3, 5?
  options: ["7", "5.2", "5", "3"]
  answer: 2
  why: In order, the values are 2, 3, 5, 7, 9, and the middle one is 5. Answering 7 takes the middle of the list before sorting it. The number 5.2 is the mean.
---

## The middle person

Line up five people by height and point at the one in the middle. Two are shorter and two are taller. That person's height is the {{median|median}}.

You do not need to add anything. You only need the order.

## An odd number of values

Find the median of 8, 3, 12, 5, 9.

1. Sort: 3, 5, 8, 9, 12.
2. Cross off one from each end, again and again, until one is left: **8**.

**Always sort first.** The middle of an unsorted list means nothing. This is the most common mistake with medians.

## An even number of values

Now there are two in the middle. Go halfway between them.

For 3, 5, 8, 9, 12, 20, the middle two are 8 and 9. Halfway is (8 + 9) ÷ 2 = 8.5.

The median does not have to be a value in the data. Its job is to split the data in half: three values below 8.5 and three above.

:::widget dots
data: 3, 5, 8, 9, 12, 20
show: median
move: 13, 60
unit: 
caption: Drag the last value as far as you like. The median stays at 8.5, because the order has not changed.
:::

## Finding the spot in a long list

For n values in order, the median sits at position (n + 1) ÷ 2.

- With 5 values: (5 + 1) ÷ 2 = 3, so take the 3rd.
- With 20 values: (20 + 1) ÷ 2 = 10.5, so go halfway between the 10th and the 11th.

**Why n + 1?** The spots run from 1 to n. The middle of that run is the mean of the two ends, 1 and n.

Remember that this gives a *position*, not the answer. Count along to that spot and read the value there.

:::example
title: Find the median of the 20 travel times: 5, 8, 11, 12, 14, 16, 17, 18, 19, 21, 22, 23, 24, 26, 28, 31, 34, 38, 47, 62.

1. The list is already in order.
   why: Check this every time before you go on.
   uses: [stat-data]

2. The position is (20 + 1) ÷ 2 = 10.5.
   why: There are 20 values, so no single one is in the middle.
   uses: []

3. The 10th value is 21 and the 11th is 22.
   why: Count along the sorted list.
   uses: []

4. The median is (21 + 22) ÷ 2 = **21.5 minutes**.
   why: Go halfway between the middle two.
   uses: []

5. Check: 10 values are below 21.5 and 10 are above.
   why: The median must split the data in half.
   uses: []
:::

:::practice
q: Find the median of 14, 6, 10, 22, 8, 12.
answer: Sorted: 6, 8, 10, 12, 14, 22. The middle two are 10 and 12. (10 + 12) ÷ 2 = **11**.
:::

:::problems
q: Find the median of 1, 4, 6.
answer: The list is sorted, and the middle is **4**.

q: Find the median of 7, 1, 5.
answer: Sorted: 1, 5, 7. The middle is **5**.

q: Find the median of 2, 4, 8, 10.
answer: The middle two are 4 and 8. (4 + 8) ÷ 2 = **6**.

q: Find the median of 5, 5, 5, 9, 1.
answer: Sorted: 1, 5, 5, 5, 9. The middle is **5**. Repeated values all keep their places.

q: Find the median of −4, 3, 0, −1, 8.
answer: Sorted: −4, −1, 0, 3, 8. The middle is **0**.

q: There are 31 values in order. Which one is the median?
answer: (31 + 1) ÷ 2 = 16. It is the **16th value**.

q: There are 100 values in order. Which ones do you use?
answer: (100 + 1) ÷ 2 = 50.5. Go halfway between the **50th and the 51st**.

q: The median of 9 house prices is 240,000 dollars. The most expensive house is sold again for twice as much. What happens to the median?
answer: **Nothing**. The house was already at the top, so the order is the same and the middle house is the same.

q: The median of 5 numbers is 20. Can all the others be less than 20?
answer: **No**. In order, two values come at or above the median. At least two others must be 20 or more.

q: A table shows how many people live in each of 15 homes: 4 homes have 1 person, 5 have 2, 3 have 3 and 3 have 4. Find the median.
answer: The position is (15 + 1) ÷ 2 = 8. The first 4 homes have 1 person and the next 5 have 2, so the 8th home has **2 people**.
:::
