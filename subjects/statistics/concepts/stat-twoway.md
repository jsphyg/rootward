---
id: stat-twoway
title: Two-way tables
prereqs: [stat-types, stat-freq]
big: Count two categories at once, and you can see whether one goes with the other.
recap: A {{two-way|two-way table}} counts cases by two categories, one across and one down. To compare groups, turn each row into percents of that row. If the rows have different percents, the two variables are {{associated|associated}}.
check:
  q: Of 40 adults, 10 play a sport. Of 60 teens, 30 do. How do you compare them fairly?
  options: ["25% of adults against 50% of teens", "10 adults against 30 teens", "10% of adults against 30% of teens", "40 against 60"]
  answer: 0
  why: The groups are different sizes, so compare shares of each group. That is 10 ÷ 40 = 25% and 30 ÷ 60 = 50%. The option with 10% and 30% divides both by all 100 people, so it mixes the groups.
---

## Two questions at once

You ask 100 people two things: are you a teen or an adult, and do you play a sport? One table can hold both answers.

| | Plays | Does not | Total |
|---|---|---|---|
| Teens | 30 | 30 | 60 |
| Adults | 10 | 30 | 40 |
| Total | 40 | 60 | 100 |

This is a {{two-way|two-way table}}. Each person is counted in exactly one of the four inside cells. The 30 in the top left are people who are teens *and* play a sport.

The totals along the edge are called {{marginal|marginal totals}}, because they sit in the margins.

## Three different percents

Take that top-left 30. It can be a percent of three different totals.

- **Of everyone:** 30 ÷ 100 = 30% of all the people are teens who play.
- **Of the row:** 30 ÷ 60 = 50% of the teens play.
- **Of the column:** 30 ÷ 40 = 75% of the players are teens.

All three are correct. They answer different questions. Listen for the word after "of". "50% of teens play" and "75% of players are teens" are not the same claim at all.

## Do the two go together?

Compare the rows, each as a percent of its own total.

| | Plays | Does not |
|---|---|---|
| Teens | 50% | 50% |
| Adults | 25% | 75% |

Teens play twice as often as adults. Knowing the age group changes what you expect about sport. When that happens, the two variables are {{associated|associated}}.

If both rows read 40% and 60%, age would tell you nothing about sport. Then there is no association.

**Why use percents of the group?** There are more teens than adults in this table. Raw counts mix up "more likely" with "more people asked". Row percents remove the size of the group.

## Which way should you divide?

Divide by the total of the group you are comparing. If you want to know whether *age* makes a difference to playing, compare age groups, so divide by the age totals.

:::example
title: A shop tests two emails. Email A goes to 200 people and 30 buy. Email B goes to 300 people and 36 buy. Make a two-way table and compare.

1. Not buying: A has 200 − 30 = 170 and B has 300 − 36 = 264.
   why: Everyone in a row either bought or did not.
   uses: [stat-freq]

2. Column totals: 30 + 36 = 66 bought and 170 + 264 = 434 did not.
   why: Add down each column. As a check, 66 + 434 = 500, which is everyone.
   uses: []

3. Email A: 30 ÷ 200 = **15%** bought.
   why: You are comparing emails, so divide by each email's total.
   uses: [stat-freq]

4. Email B: 36 ÷ 300 = **12%** bought.
   why: Same step for the other row.
   uses: [stat-freq]

5. Email A did better, even though B had more buyers.
   why: B had more buyers only because more people got it.
   uses: []
:::

:::practice
q: Of 50 cats, 20 like water. Of 80 dogs, 60 do. What percent of each like water? Is liking water associated with the kind of pet?
answer: Cats: 20 ÷ 50 = **40%**. Dogs: 60 ÷ 80 = **75%**. The percents differ a lot, so **yes**.
:::

:::problems
q: In a two-way table, a row has 12 and 28. What is the row total?
answer: 12 + 28 = **40**.

q: The grand total is 200. One row total is 120. There are two rows. What is the other row total?
answer: 200 − 120 = **80**.

q: 45 of 60 seniors and 40 of 80 juniors have a license. What percent of each group has one?
answer: Seniors: 45 ÷ 60 = **75%**. Juniors: 40 ÷ 80 = **50%**.

q: In that same table, what percent of the license holders are seniors?
answer: There are 45 + 40 = 85 license holders. 45 ÷ 85 ≈ **53%**.

q: In the same table, what percent of all the students are seniors with a license?
answer: There are 140 students. 45 ÷ 140 ≈ **32%**.

q: 30% of men and 30% of women in a survey like jazz. Is liking jazz associated with being a man or a woman here?
answer: **No**. The percent is the same in both groups, so one tells you nothing about the other.

q: "80% of accidents happen close to home, so driving near home is dangerous." What is missing?
answer: That is a percent *of accidents*. You also need **how much driving is done close to home**. If 80% or more of it is, home is no more dangerous than anywhere else.

q: Of 90 people who took a pill, 63 felt better. Of 60 who did not, 30 felt better. Compare them.
answer: Pill: 63 ÷ 90 = **70%**. No pill: 30 ÷ 60 = **50%**. Feeling better is associated with taking the pill. The table alone does not prove that the pill caused it.

q: A table has 25 left-handed people, 5 of whom play guitar, and 175 right-handed people. If there were no association, how many right-handed people would play guitar?
answer: 5 ÷ 25 = 20% of the left-handed play. With no association, 20% of the right-handed would too: 0.20 × 175 = **35**.
:::
