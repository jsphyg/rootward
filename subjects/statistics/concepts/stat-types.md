---
id: stat-types
title: Categories and measurements
prereqs: [stat-data]
big: Some variables put each case in a group. Others measure an amount. That one difference decides which charts and sums make sense.
recap: A {{categorical|categorical}} variable puts each case in a group, like bus or car. A {{quantitative|quantitative}} variable measures or counts an amount, like minutes. To tell them apart, ask whether adding two values or finding a difference would mean anything.
check:
  q: Which of these is a categorical variable, even though it is written with digits?
  options: ["ZIP code", "Height in inches", "Number of pets", "Minutes of sleep"]
  answer: 0
  why: A ZIP code names a place. Adding two ZIP codes, or taking one from another, tells you nothing. Height, pets and minutes are all amounts, so differences between them mean something.
---

## Two columns, two kinds of question

Look at two columns from the office survey.

| Person | Way to work | Minutes |
|---|---|---|
| 1 | Car | 22 |
| 2 | Bus | 38 |
| 3 | Bike | 14 |

You can ask how many people take the bus. You can ask how much longer person 2 travels than person 1: 38 − 22 = 16 minutes. But you cannot subtract Car from Bus. The two columns hold different kinds of things.

## Groups and amounts

A variable that puts each case in a group is {{categorical|categorical}}. Way to work, eye color and blood type are all categorical. Its values are names.

A variable that measures or counts an amount is {{quantitative|quantitative}}. Minutes, height and number of children are all quantitative. Its values are numbers with a unit, like 22 minutes or 2 children.

## The test: does arithmetic mean anything?

Take two values. Find the difference. Ask what it tells you.

- 38 minutes and 22 minutes: one trip is 16 minutes longer. It means something, so minutes is quantitative.
- Jersey 38 and jersey 22: a difference of 16 tells you nothing about the players. Jersey number is categorical.

**Why digits fool people.** Phone numbers, ZIP codes and ID numbers are names that happen to be spelled with digits. A computer will happily average them. The answer is a number, and it is useless.

## Some groups come in order

Shirt sizes go small, medium, large. These are groups, but they have an order. A variable like this is called {{ordinal|ordinal}}. It is still categorical, because the gaps are not amounts. Large minus medium has no answer.

Star ratings sit on the border. A 4-star review is better than a 2-star review, but the step from 1 to 2 may not be the same size as the step from 4 to 5. People often average stars anyway. Treat that average with some care.^[n_stars]

## Counted or measured

Quantitative variables come in two sorts, and the difference matters later.

- **Counted:** number of pets can be 0, 1 or 2, with nothing in between. This is {{discrete|discrete}}.
- **Measured:** a trip can take 22 minutes, or 22.4, or 22.41. This is {{continuous|continuous}}.

## You can turn amounts into groups

You can sort minutes into "under 20" and "20 or more". Now it is categorical. You cannot go back. Once you only know that someone is in the "20 or more" group, the exact time is gone. So record the amount first and group it later.

## Why it matters

| | Categorical | Quantitative |
|---|---|---|
| Ask | How many in each group? | How big, and how spread out? |
| Draw | Bar chart | Histogram |
| Do not | Average the values | Give every value its own bar |

*Notice: you pick the tool after you know the kind of variable. Choosing the chart first is the usual mistake.*

:::example
title: A clinic records each patient's blood type, age in years, patient ID, and pain level (none, mild, severe). Sort the four variables.

1. Blood type is **categorical**.
   why: The values, like A and O, are names of groups.
   uses: [stat-data]

2. Age is **quantitative**.
   why: A 40-year-old is 10 years older than a 30-year-old. The difference means something.
   uses: []

3. Patient ID is **categorical**, and it is only a label.
   why: It is written with digits, but the difference between two IDs tells you nothing. It names the row.
   uses: [stat-data]

4. Pain level is **categorical with an order**.
   why: Severe is worse than mild, so there is an order. But severe minus mild is not an amount.
   uses: []
:::

:::practice
q: A bookstore records each book's genre, price, number of pages and shelf number. Which are quantitative?
answer: **Price and number of pages**. A difference in price or pages is an amount. Genre is a group. Shelf number only says where the book sits, so it is categorical.
:::

:::problems
q: Is eye color categorical or quantitative?
answer: Its values are names of groups. **Categorical**.

q: Is weight in pounds categorical or quantitative?
answer: One dog can weigh 8 pounds more than another. **Quantitative**.

q: Is a phone number categorical or quantitative?
answer: Subtracting two phone numbers tells you nothing. **Categorical**, and it is only a label.

q: Is number of siblings counted or measured?
answer: You can have 2 or 3 siblings, but not 2.5. It is **counted**, so it is discrete.

q: Is the time to run a mile counted or measured?
answer: It could be 8 minutes, or 8.25, or anything between. It is **measured**, so it is continuous.

q: A survey asks, "How often do you cook: never, sometimes, often?" What kind of variable is this?
answer: The values are groups, and they go in order. **Categorical with an order (ordinal)**.

q: A computer reports that the average ZIP code of your customers is 41,327. What does that tell you?
answer: **Nothing**. A ZIP code is a name for a place. Averaging names has no meaning, even when the names are digits.

q: A form asks for age as a choice: under 18, 18 to 64, or 65 and over. Is this variable categorical or quantitative? What was lost?
answer: The answers are groups in order, so it is **categorical**. The **exact ages** are lost. You cannot tell a 20-year-old from a 60-year-old.

q: A table of cities has population, state, average July temperature and time zone. Sort the four.
answer: **Quantitative:** population and average July temperature. **Categorical:** state and time zone.

q: You want to know how much taller sunflowers grow with more water. Should you record height as "short, medium, tall" or in inches? Why?
answer: **In inches**. "How much taller" asks for a difference, and only an amount has differences. You can still sort the heights into groups afterward.
:::
