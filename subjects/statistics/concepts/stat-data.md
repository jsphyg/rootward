---
id: stat-data
title: Data and variables
prereqs: []
big: Data is a table. Each row is one thing you looked at, and each column is one fact you recorded about it.
recap: Data fits in a table. Each row is one {{case|case}}, meaning one person, thing or event. Each column is one {{variable|variable}}, meaning one fact recorded for every case. To name the case, ask what one row describes.
check:
  q: A shelter keeps a table of its dogs. Each row has one dog's name, breed and weight. There are 30 rows. What is a case here?
  options: ["One dog", "One breed", "The weight column", "The whole table"]
  answer: 0
  why: Each row describes one dog, so one dog is a case. Breed and weight are facts about a dog, so they are variables. The whole table is the data set.
---

## Start with a table

Suppose you ask 20 people at an office how they get to work and how long it takes. Here are the first five answers. The people are made up, but the table looks like any real one.

| Person | Way to work | Minutes | Has a parking pass |
|---|---|---|---|
| 1 | Car | 22 | Yes |
| 2 | Bus | 38 | No |
| 3 | Bike | 14 | No |
| 4 | Car | 17 | Yes |
| 5 | Car | 62 | Yes |

Read across a row and you learn about one person. Read down a column and you see how one fact changes from person to person.

*Notice: every row has the same columns, in the same order. That is what makes it a table and not a pile of notes.*

## Rows are cases, columns are variables

One row is a {{case|case}}. Here, a case is one person.

One column is a {{variable|variable}}. It is called that because it varies: the value changes from row to row. This table has three variables: way to work, minutes, and parking pass. The person number only names the row. It is a {{label|label}}, not a fact to study.

One cell, where a row meets a column, holds one {{value|value}}. Person 3's value for minutes is 14.

**Why set it up this way?** Every question in statistics compares cases on some variable. If each case has its own row, you can count rows, sort by a column, or compare two columns without rearranging anything.

## Ask what one row is

This is the first question to ask about any table. The answer is not always a person.

- In a list of store receipts, one row is one sale. The same shopper can appear many times.
- In a weather log, one row is one day.
- In a table of countries, one row is one country.

Getting this wrong leads to wrong answers. Say a store has 500 receipts. That does not mean it had 500 shoppers. If 100 people each came 5 times, there are 500 rows and only 100 shoppers.

## How many cases?

The number of cases gets the letter **n**. The office survey has n = 20. Five rows are shown above, but all 20 people are in the data.

A blank cell is still worth noticing. If two people skipped the minutes question, there are 20 cases but only 18 values for minutes. Say which number you used.^[n_missing]

:::example
title: A gym records every visit. Each row has the member's name, the date, the time in, and the minutes stayed. One month has 900 rows. Name the case and the variables. Can you say how many members came?

1. The case is **one visit**.
   why: Ask what one row describes. A row is made each time someone walks in, so it describes a visit and not a member.
   uses: []

2. The variables are **member name, date, time in and minutes stayed**.
   why: Each is a fact recorded for every visit. Member name counts as one, because it changes from visit to visit.
   uses: []

3. The number of cases is **n = 900**.
   why: There is one row per case, and there are 900 rows.
   uses: []

4. You **cannot** say that 900 members came.
   why: One member can visit many times and fill many rows. You would have to count the different names.
   uses: []
:::

:::practice
q: A teacher's table has one row per student. The columns are grade level, books read this year, and favorite subject. There are 26 rows. What is a case, what are the variables, and what is n?
answer: A case is **one student**. The variables are **grade level, books read and favorite subject**. There is one row per student, so **n = 26**.
:::

:::problems
q: A table has one row for each car in a parking lot, with its color and its age. What is a case?
answer: Each row describes **one car**, so one car is a case.

q: In the same parking lot table, name the variables.
answer: The facts recorded for each car are **color and age**.

q: A weather log has one row per day, with the high temperature and the rainfall. It covers all of June. What is n?
answer: One row is one day, and June has 30 days. **n = 30**.

q: A table of 50 songs has the columns title, length and year. Which column only names the row?
answer: **Title**. It tells you which song the row is about. Length and year are facts you could compare.

q: A café saves one row for every order. It has 240 rows for Monday. Someone says, "We had 240 customers." What could be wrong?
answer: A row is an order, not a customer. **One customer may have ordered more than once**, so there may have been fewer than 240 people.

q: A survey has 40 rows. The age column has 3 blank cells. How many cases are there, and how many values of age?
answer: Every row is still a case, so there are **40 cases**. There are 40 − 3 = **37 values of age**.

q: A runner's table has one row per run. She ran 4 times a week for 6 weeks. The columns are date, distance and minutes. Give the case, the variables and n.
answer: The case is **one run**. The variables are **date, distance and minutes**. There were 4 × 6 = 24 runs, so **n = 24**.

q: You want to know whether taller players score more points in a season. What should one row be, and which two variables do you need?
answer: You are comparing players, so one row should be **one player for one season**. The variables are **height and points scored**.
:::
