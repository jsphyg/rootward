---
id: stat-shape
title: The shape of data
prereqs: [stat-histogram]
big: Look at where the data piles up, which way it trails off, and what sits apart. That is its shape.
recap: To describe the shape of a histogram, say how many {{peak|peaks}} it has, whether it is {{symmetric|symmetric}} or {{skew|skewed}}, and whether there are gaps or {{outlier|outliers}}. Skew is named for the side with the long tail, not the side with the peak.
check:
  q: Most houses in a town cost around 250,000 dollars, and a few cost over 2 million. What shape is a histogram of the prices?
  options: ["Skewed left", "Symmetric", "Two equal peaks", "Skewed right"]
  answer: 3
  why: The few very high prices stretch a long tail to the right, and skew is named for the tail. Answering "left" means naming it for the pile of ordinary prices instead.
---

## One picture, four questions

Go back to the travel times. The bars climb to a peak at 10 to 20 minutes, then fall away slowly to the right. After an empty stretch, one last trip sits alone at 62 minutes.

That is a description of a shape. To describe any [[stat-histogram|histogram]], answer four questions.

1. **Where are the peaks?**
2. **Are the two sides alike?**
3. **Which way is the long tail?**
4. **Does anything sit apart?**

Try them on these.

:::widget shapes
caption: Pick a shape. Look at the tail first, because the tail gives the shape its name.
:::

## Peaks

A {{peak|peak}} is a place where the values pile up. One peak means there is one usual sort of case.

Two clear peaks often mean that two different groups were mixed together. A histogram of when people arrive at a restaurant does this: one pile at lunch and another at dinner. When you see two peaks, ask what the two groups might be, and try drawing one histogram for each.

## Two sides alike, or not

If the left side is close to a mirror image of the right, the shape is {{symmetric|symmetric}}. Real data is never a perfect mirror. Close is good enough.

If one side trails off much further, the shape is {{skew|skewed}}. The long thin part is the {{tail|tail}}.

- **Skewed right:** the tail points to the high values. Travel times, house prices and incomes often look like this.
- **Skewed left:** the tail points to the low values. Scores on an easy test look like this: most people do well, and a few do badly.

**Why right skew is so common.** Many amounts cannot go below zero, but nothing stops them from being very large. No trip takes less than 0 minutes. A bad day can make one take 90. There is a wall on the left and open space on the right.

## Name it for the tail

This trips up almost everyone. The peak of a right-skewed shape is on the *left*. It is still called skewed right, because the tail goes right. Find the thin end, then name it.

## Gaps and outliers

A value that sits far from the rest is an {{outlier|outlier}}. The 62-minute trip looks like one.

An outlier is a question, not a mistake. Go and look at that case.

- It may be an error, like a missing decimal point.
- It may be real and unusual, like someone who lives two towns away.
- It may be the most important case in the data.

Fix errors. Do not delete a value just because it is far away.^[n_outlier]

## A caution about small data

With 20 values, one or two people can make or break a bump. Change the bin width and see whether the shape holds. With only a few values, describe what you see and claim no more.

:::example
title: A histogram shows how long 40 light bulbs lasted, with bins of 200 hours. From 0 to 1,400 hours, the bar heights are 1, 1, 2, 4, 8, 14, 10. Describe the shape.

1. There is **one peak**, at 1,000 to 1,200 hours.
   why: The bins are 0 to 200, 200 to 400, and so on. The tallest bar, 14, is the sixth one, so it starts at 5 × 200 = 1,000.
   uses: [stat-histogram]

2. The two sides are **not alike**.
   why: On the right there is one more bar and then nothing. On the left, five bars shrink slowly.
   uses: []

3. The tail points to the low values, so it is **skewed left**.
   why: Skew is named for the long thin side.
   uses: []

4. There are **no gaps**, and nothing sits apart.
   why: Every bin from 0 to 1,400 has at least one bulb.
   uses: [stat-histogram]

5. In words: most bulbs last 800 to 1,400 hours, and a few burn out early.
   why: A shape is only useful when you say what it means for the cases. Those three bins hold 8 + 14 + 10 = 32 of the 40 bulbs.
   uses: []
:::

:::practice
q: A histogram of visits to a doctor last year, one value per person, has bar heights 30, 18, 9, 4, 2, 1 for 0, 1, 2, 3, 4 and 5 visits. Describe the shape.
answer: There is **one peak, at 0 visits**. The bars shrink toward the high values, so it is **skewed right**. There are no gaps. Most people went once or not at all, and a few went often.
:::

:::problems
q: A histogram has a long thin tail on the left. What is it called?
answer: Skew is named for the tail. **Skewed left**.

q: The bar heights are 2, 5, 9, 5, 2. Describe the shape.
answer: One peak in the middle, and the two sides match. **Symmetric, with one peak**.

q: The bar heights are 12, 8, 4, 2, 1. Which way is it skewed?
answer: The bars trail off to the right. **Skewed right**.

q: The bar heights are 3, 9, 4, 1, 4, 10, 3. How many peaks are there, and what might that mean?
answer: There are **two peaks**, at the 9 and the 10. **Two different groups may be mixed together**.

q: Would you expect the ages of people at a playground on a Saturday to have one peak or two? Why?
answer: **Two**. Young children make one pile, and the adults who brought them make another.

q: Everyone in a class does well on an easy quiz except three students. Which way are the scores skewed?
answer: The few low scores stretch the tail to the left. **Skewed left**.

q: A histogram of people's yearly pay has most bars on the left and a thin tail far to the right. A friend says, "It's skewed left, because everything is on the left." Correct them.
answer: Skew is named for the tail, not the pile. The tail points right, so it is **skewed right**.

q: In a table of adult heights in inches, one value is 710. What should you do?
answer: No adult is 710 inches tall. It is probably 71.0 with a **missing decimal point**. Check the source and fix it. If you cannot check, say so and leave it out, and report that you did.

q: The bar heights for bins 0 to 10, 10 to 20, and so on are 4, 11, 7, 3, 0, 0, 1. Describe the shape fully.
answer: **One peak**, at 10 to 20. The tail points to the high values, so it is **skewed right**. There is a **gap from 40 to 60**, and **one value from 60 to 70 sits apart** as a possible outlier.

q: You graph 8 values and see two peaks. Should you say there are two groups?
answer: **Not from this alone**. With 8 values, moving one or two changes the picture. Try other bin widths and collect more data first.
:::
