---
id: stat-freq
title: Counts and proportions
prereqs: [stat-data, algebra:alg-percent]
big: Count how many cases fall in each group. Then divide by the total to see how big a share each group has.
recap: A {{frequency|frequency}} is a count of cases. A {{proportion|proportion}} is that count divided by the total, so it is always between 0 and 1. Multiply by 100 to get a percent. Use proportions, not counts, to compare groups of different sizes.
check:
  q: In a class of 25 students, 10 walk to school. What proportion walk?
  options: ["0.4", "2.5", "0.1", "10"]
  answer: 0
  why: Divide the part by the total: 10 ÷ 25 = 0.4, which is 40%. Getting 2.5 means the division was upside down. A proportion can never be more than 1. The number 10 is the count, not the share.
---

## Tally it

Here is how all 20 people in the office survey get to work.

Car, Bus, Bike, Car, Car, Car, Bus, Car, Walk, Car, Bus, Car, Bike, Car, Car, Bus, Car, Bike, Car, Bus

It is hard to see anything in that list. So count each group.

| Way to work | Count |
|---|---|
| Car | 11 |
| Bus | 5 |
| Bike | 3 |
| Walk | 1 |
| Total | 20 |

*Notice: the counts add to 20, the number of people. If they did not, someone was missed or counted twice.*

The number of cases in a group is called its {{frequency|frequency}}. The whole table is a **frequency table**.

## From a count to a share

Is 11 a lot? It depends on how many people were asked. Eleven out of 20 is more than half. Eleven out of 2,000 is hardly anyone.

So divide each count by the total. The result is a {{proportion|proportion}}.

**proportion = count ÷ total**

For cars, that is 11 ÷ 20 = 0.55. To write it as a percent, multiply by 100: 55%. Percent means "out of a hundred", so this says that 55 out of every 100 people would drive, if the pattern held.

| Way to work | Count | Proportion | Percent |
|---|---|---|---|
| Car | 11 | 0.55 | 55% |
| Bus | 5 | 0.25 | 25% |
| Bike | 3 | 0.15 | 15% |
| Walk | 1 | 0.05 | 5% |
| Total | 20 | 1.00 | 100% |

**Why they add to 1.** Everyone is in exactly one group. The pieces together make the whole, and the whole divided by itself is 1.^[n_rounding]

## Compare shares, not counts

A second office has 80 people, and 24 of them take the bus. The first office had 5 bus riders. Is the bus more popular in the second office?

The count is much bigger: 24 against 5. But so is the office. Compare shares.

- First office: 5 ÷ 20 = 0.25, or 25%.
- Second office: 24 ÷ 80 = 0.30, or 30%.

The bus is a little more popular in the second office. It is not five times as popular.

**Why this works.** Dividing by the total asks, "What part of the whole is this?" The answer runs from 0 to 1 for any office, big or small, so the two can be compared.

## Out of what?

Every percent is a percent *of* something. Always ask what the total was.

Of the 11 drivers, suppose 3 are managers. Then 3 ÷ 11, about 27%, of **drivers** are managers. But 3 ÷ 20 = 15% of **all the people** are managers who drive. Both are correct. They answer different questions.

## Going back to a count

If you know the total and the share, multiply. When 30% of 80 people take the bus, that is 0.30 × 80 = 24 people.

:::example
title: Of 40 orders at a café, 18 were coffee, 12 were tea and the rest were juice. Find the proportion and percent for each drink.

1. Juice: 40 − 18 − 12 = 10 orders.
   why: Every order is in one group, so the counts must add to 40.
   uses: [stat-data]

2. Coffee: 18 ÷ 40 = **0.45, or 45%**.
   why: A proportion is the count divided by the total. Multiply by 100 for the percent.
   uses: [algebra:alg-percent]

3. Tea: 12 ÷ 40 = **0.30, or 30%**.
   why: The total is the same 40 orders each time.
   uses: [algebra:alg-percent]

4. Juice: 10 ÷ 40 = **0.25, or 25%**.
   why: Same step again.
   uses: [algebra:alg-percent]

5. Check: 0.45 + 0.30 + 0.25 = 1.00.
   why: The shares of all the groups must add to the whole.
   uses: []
:::

:::practice
q: A parking lot has 50 cars. 20 are white, 15 are black and the rest are other colors. What percent are other colors?
answer: Other colors: 50 − 20 − 15 = 15 cars. Then 15 ÷ 50 = 0.30, which is **30%**.
:::

:::problems
q: 6 of 10 people like olives. What proportion is that?
answer: 6 ÷ 10 = **0.6**.

q: Write the proportion 0.35 as a percent.
answer: 0.35 × 100 = **35%**.

q: 7 of 28 students are left-handed. What percent is that?
answer: 7 ÷ 28 = 0.25, which is **25%**.

q: Three groups have proportions 0.5, 0.2 and one unknown. There are no other groups. Find the unknown.
answer: The shares add to 1. So it is 1 − 0.5 − 0.2 = **0.3**.

q: 45% of 60 seats are taken. How many seats is that?
answer: 0.45 × 60 = **27 seats**.

q: Tally these answers and give the proportion of each: yes, no, yes, yes, no, yes, yes, no.
answer: Yes: 5. No: 3. The total is 8. Yes is 5 ÷ 8 = **0.625**. No is 3 ÷ 8 = **0.375**. Check: they add to 1.

q: Someone reports a proportion of 1.3. How do you know it is wrong?
answer: A group cannot be bigger than the whole, so **a proportion is never more than 1**. The division may be upside down.

q: Team A won 18 of 24 games. Team B won 20 of 32 games. Which team won a bigger share?
answer: Team A: 18 ÷ 24 = 0.75. Team B: 20 ÷ 32 = 0.625. **Team A**, even though it won fewer games.

q: A town of 5,000 people had 40 car thefts. A city of 200,000 had 1,000. Where was the rate higher?
answer: Town: 40 ÷ 5,000 = 0.008, or 0.8%. City: 1,000 ÷ 200,000 = 0.005, or 0.5%. **The town's rate was higher**, though it had far fewer thefts.

q: A frequency table shows 12 cats, 9 dogs and 4 birds. What percent are not cats?
answer: The total is 12 + 9 + 4 = 25. Not cats: 9 + 4 = 13. Then 13 ÷ 25 = 0.52, or **52%**.

q: In a group of 60 people, 24 wear glasses. Of those 24, 6 also wear a hat. What percent of the people with glasses wear a hat? What percent of everyone wears both?
answer: Of the people with glasses: 6 ÷ 24 = 0.25, or **25%**. Of everyone: 6 ÷ 60 = 0.10, or **10%**. The total changed, so the percent changed.

q: An app has a 2% complaint rate from 50,000 users. A new version has a 3% rate from 4,000 users so far. Which had more complaints? Which looks worse for a user?
answer: Old: 0.02 × 50,000 = 1,000 complaints. New: 0.03 × 4,000 = 120 complaints. **The old version had more complaints. The new one looks worse for each user**, because 3% is a bigger share than 2%.
:::
