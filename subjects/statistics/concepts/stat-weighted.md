---
id: stat-weighted
title: Weighted averages
prereqs: [stat-mean, stat-freq]
big: When some values stand for more cases than others, multiply each value by its share before you add.
recap: In a {{weighted-average|weighted average}}, each value is multiplied by its {{weight|weight}}, which is its share of the total. The shares add to 1. Bigger groups pull the average harder.
check:
  q: A class has 10 students averaging 80 and another has 30 averaging 90. What is the average of all 40 students?
  options: ["85", "82.5", "87.5", "170"]
  answer: 2
  why: The total is 10 × 80 + 30 × 90 = 3,500, and 3,500 ÷ 40 = 87.5. Answering 85 treats the two classes as equal in size. The bigger class should pull the answer toward 90.
---

## Averages of averages go wrong

Class A has 10 students and a mean of 80. Class B has 30 students and a mean of 90. What is the mean of all 40?

It is tempting to say 85, halfway between. But most of the students are in the class with 90. Work it out from the totals.

- Class A scored 10 × 80 = 800 points in all.
- Class B scored 30 × 90 = 2,700 points.
- Together that is 3,500 points over 40 students: 3,500 ÷ 40 = 87.5.

The answer sits nearer to 90, because the bigger class pulls harder.

## Use shares

Class A is 10 ÷ 40 = 0.25 of the students. Class B is 0.75. Multiply each mean by its share and add:

0.25 × 80 + 0.75 × 90 = 20 + 67.5 = 87.5

Same answer. This is a {{weighted-average|weighted average}}, and each share is a {{weight|weight}}.

**weighted average = each value × its share, added up**

**Why it works.** Dividing the big total by 40 is the same as dividing each part by 40 first. And 10 ÷ 40 is just Class A's share.

## The weights must add to 1

They are shares of a whole, so they have to. If your weights add to 1.2, some part is counted twice. If you have plain counts, divide by their total at the end, as in the first method.

An ordinary mean is a weighted average too. Every case has the same share. With 5 values, each weight is 1 ÷ 5 = 0.2.

## Where you meet them

- **Course grades.** The final counts 40% and homework 60%.
- **Rows that repeat.** A table says 3 houses have 1 bathroom and 7 have 2. The mean is not 1.5.
- **Prices.** You buy 2 pounds at one price and 8 pounds at another.

:::example
title: A course counts homework 50%, a midterm 20% and a final 30%. A student gets 90, 70 and 80. Find the grade.

1. The weights are 0.5, 0.2 and 0.3, and 0.5 + 0.2 + 0.3 = 1.
   why: Shares of the whole grade must add to 1.
   uses: [stat-freq]

2. Homework gives 0.5 × 90 = 45.
   why: Multiply the value by its share.
   uses: []

3. The midterm gives 0.2 × 70 = 14, and the final gives 0.3 × 80 = 24.
   why: Same step for each part.
   uses: []

4. The grade is 45 + 14 + 24 = **83**.
   why: The parts are already shares of the total, so there is nothing left to divide by.
   uses: [stat-mean]

5. Check: the plain mean is (90 + 70 + 80) ÷ 3 = 80. The weighted grade is higher.
   why: The best score has the most weight, so the grade should be pulled up.
   uses: [stat-mean]
:::

:::practice
q: 3 houses have 1 bathroom and 7 houses have 2. What is the mean number of bathrooms?
answer: 3 × 1 + 7 × 2 = 17 bathrooms in 10 houses. 17 ÷ 10 = **1.7**.
:::

:::problems
q: Weights are 0.5, 0.3 and one more. There are only three parts. What is the third weight?
answer: They must add to 1: 1 − 0.5 − 0.3 = **0.2**.

q: Find the weighted average of 10 with weight 0.5 and 20 with weight 0.5.
answer: 0.5 × 10 + 0.5 × 20 = **15**. Equal weights give the plain mean.

q: Find the weighted average of 10 with weight 0.8 and 20 with weight 0.2.
answer: 0.8 × 10 + 0.2 × 20 = 8 + 4 = **12**.

q: Homework is 60% of a grade and the final is 40%. A student has 95 and 70. Find the grade.
answer: 0.6 × 95 + 0.4 × 70 = 57 + 28 = **85**.

q: You buy 2 pounds of nuts at 9 dollars a pound and 8 pounds at 4 dollars. What is the average price per pound?
answer: You spend 2 × 9 + 8 × 4 = 50 dollars on 10 pounds. 50 ÷ 10 = **5 dollars a pound**.

q: A table shows 5 families with 0 pets, 8 with 1 pet, 5 with 2 and 2 with 3. Find the mean number of pets.
answer: Total pets: 5 × 0 + 8 × 1 + 5 × 2 + 2 × 3 = 24. Families: 20. 24 ÷ 20 = **1.2**.

q: 40 men average 180 pounds and 10 women average 140. What is the average for all 50 people?
answer: Total: 40 × 180 + 10 × 140 = 8,600. Then 8,600 ÷ 50 = **172 pounds**.

q: A team averages 100 points over 6 home games and 88 over 4 away games. What is its average overall?
answer: 6 × 100 + 4 × 88 = 952 points in 10 games. 952 ÷ 10 = **95.2**.

q: A student has 80 going into a final worth 25%. What must she score for a final grade of 82?
answer: The first part gives 0.75 × 80 = 60. She needs 82 − 60 = 22 more points, and the final is worth 0.25 of its score. 22 ÷ 0.25 = **88**.

q: You drive 60 miles at 30 miles an hour, then 60 miles at 60. Is your average speed 45?
answer: The first part takes 2 hours and the second takes 1 hour. That is 120 miles in 3 hours: 120 ÷ 3 = **40 miles an hour**. You spend more time going slowly, so the slow speed gets more weight.
:::
