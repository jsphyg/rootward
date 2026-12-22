---
id: stat-mean
title: The mean
prereqs: [stat-data, algebra:alg-order]
big: The mean is the fair share. Pool everything, then split it evenly.
recap: The {{mean|mean}} is the sum of all the values divided by how many there are. It is the balance point of the data. Multiply the mean by the number of values to get the total back.
check:
  q: Four people have 3, 5, 7 and 9 books. What is the mean?
  options: ["6", "24", "7", "8"]
  answer: 0
  why: The sum is 3 + 5 + 7 + 9 = 24, and 24 ÷ 4 = 6. The number 24 is the total before sharing. Getting 8 means dividing by 3, the number of plus signs, and not by 4 people.
---

## Share it out evenly

Three friends pick apples. They pick 2, 4 and 9. If they pool the apples and split them evenly, each gets the same number. There are 2 + 4 + 9 = 15 apples and 3 friends, so each gets 15 ÷ 3 = 5.

That fair share is the {{mean|mean}}. In everyday speech it is "the average".

**mean = sum of the values ÷ number of values**

The mean is written x̄, said "x bar".^[n_mu]

## The balance point

Think of the number line as a plank, with one equal weight at each value. The mean is the spot where the plank balances.

:::widget dots
data: 2, 4, 9
show: mean
move: 0, 30
caption: The triangle marks the mean. Drag the orange value far to the right, and the mean has to follow.
:::

**Why it balances.** Look at how far each value is from 5. The 2 is 3 below, the 4 is 1 below, and the 9 is 4 above. Below: 3 + 1 = 4. Above: 4. The distances on the two sides always match. That is exactly what sharing evenly does: the people above the mean give up just enough to lift the people below it.

## The mean need not be a real value

If families have 1, 2 and 4 children, the mean is 7 ÷ 3 ≈ 2.33. No family has 2.33 children. The mean describes the group, not any one case.

## Going back to the total

Turn the rule around: total = mean × number of values. If 20 commuters have a mean trip of 23.8 minutes, together they spend 23.8 × 20 = 476 minutes on the road each morning.

This is how you find a missing value. You know what the total must be, so you subtract what you have.

## When you cannot take a mean

A mean needs amounts. Zip codes, jersey numbers and colors have no mean, even if a computer will give you one.

:::example
title: Five test scores are 70, 72, 74, 76 and 78. Find the mean. Then find the score a sixth test needs to bring the mean up to 75.

1. Sum: 70 + 72 + 74 + 76 + 78 = 370.
   why: The mean starts by pooling everything.
   uses: [stat-data]

2. Mean: 370 ÷ 5 = **74**.
   why: There are 5 values. Add first, then divide.
   uses: [algebra:alg-order]

3. For a mean of 75 over 6 tests, the total must be 75 × 6 = 450.
   why: The total is the mean times the number of values.
   uses: []

4. The sixth score must be 450 − 370 = **80**.
   why: The first five tests already supply 370.
   uses: []
:::

:::practice
q: A shop sells 12, 15, 9, 20 and 14 umbrellas over five days. What is the mean per day?
answer: The sum is 12 + 15 + 9 + 20 + 14 = 70. Then 70 ÷ 5 = **14 umbrellas a day**.
:::

:::problems
q: Find the mean of 4 and 10.
answer: 14 ÷ 2 = **7**.

q: Find the mean of 6, 8, 10, 12 and 14.
answer: The sum is 50. Then 50 ÷ 5 = **10**.

q: Find the mean of 5, 0, 7 and 8.
answer: The sum is 20, and the zero still counts as a value. 20 ÷ 4 = **5**.

q: Find the mean of −3, 1 and 8.
answer: The sum is −3 + 1 + 8 = 6. Then 6 ÷ 3 = **2**.

q: Someone types 10 + 20 + 30 ÷ 3 into a calculator and gets 40. What went wrong?
answer: The calculator divides only the 30. Use brackets: (10 + 20 + 30) ÷ 3 = **20**.

q: The mean of 8 values is 12. What is their sum?
answer: 12 × 8 = **96**.

q: Four of five values are 3, 6, 6 and 9. The mean of all five is 7. Find the fifth.
answer: The total must be 7 × 5 = 35. The four add to 24. The fifth is 35 − 24 = **11**.

q: The mean of 5 numbers is 10. Each number goes up by 3. What is the new mean?
answer: The total goes up by 5 × 3 = 15, from 50 to 65. Then 65 ÷ 5 = **13**. The mean goes up by 3 too.

q: Each of those 5 numbers is doubled instead. What is the new mean?
answer: The total doubles from 50 to 100. Then 100 ÷ 5 = **20**. The mean doubles.

q: A value of 25 is 15 above the mean of its group. The other two values are 3 and 2. Check the balance.
answer: The mean is (25 + 3 + 2) ÷ 3 = 10. Below the mean: 10 − 3 = 7 and 10 − 2 = 8, which add to 15. Above: 25 − 10 = 15. **The two sides match**.

q: Nine people have a mean height of 66 inches. A tenth person, 76 inches tall, joins. What is the new mean?
answer: The old total is 66 × 9 = 594. The new total is 594 + 76 = 670. Then 670 ÷ 10 = **67 inches**.
:::
