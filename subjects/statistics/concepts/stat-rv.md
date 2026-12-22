---
id: stat-rv
title: Random variables
prereqs: [stat-space, stat-histogram]
big: Give every chance outcome a number, and you can start to add, average and draw.
recap: "A {{random-variable|random variable}} is a number whose value depends on chance. Its {{distribution|probability distribution}} lists each value and how likely it is. The chances add to 1."
check:
  q: You toss two coins and let X be the number of heads. What are the chances for X = 0, 1 and 2?
  options: ["1/3, 1/3, 1/3", "0.50, 0.25, 0.25", "0.25, 0.25, 0.25", "0.25, 0.50, 0.25"]
  answer: 3
  why: The four outcomes HH, HT, TH and TT are equally likely. One gives 0 heads, two give 1, and one gives 2. The values of X are not equally likely.
---

## From results to numbers

Toss two coins. The outcomes are HH, HT, TH and TT. You cannot average "HT" and "TT". But you can count the heads: 2, 1, 1 and 0. Now you have numbers.

A {{random-variable|random variable}} is a number whose value depends on chance. We usually call it X. Here X is the number of heads.

- **X** is the name of the number before you know it.
- **x** is a value it can take, such as 0, 1 or 2.

P(X = 1) means "the chance that the number of heads is 1".

## The distribution

List each value with its chance, and you have the {{distribution|probability distribution}}.

| Heads x | 0 | 1 | 2 |
|---|---|---|---|
| P(X = x) | 0.25 | 0.50 | 0.25 |

Two rules always hold:

1. Every chance is between 0 and 1.
2. All the chances add to 1.

Drawn as bars, it looks like a histogram. The difference is this: a histogram shows what *did* happen in your data. A distribution shows what to *expect* in the long run.

:::widget dist
kind: custom
name: Phones brought in per hour
values: 0,1,2,3,4
chances: 0.1,0.2,0.35,0.25,0.1
caption: A made-up repair shop. The bars show how likely it is that 0, 1, 2, 3 or 4 phones come in during one hour.
:::

## Reading the bars

For the shop, P(X = 2) = 0.35. For a range, add the bars you need.

- "At least 3" means 3 or 4: 0.25 + 0.10 = 0.35.
- "At most 1" means 0 or 1: 0.10 + 0.20 = 0.30.

You may add, because the shop cannot get exactly 3 and exactly 4 phones in the same hour.

## Counting or measuring

Some random variables jump from value to value: 0, 1, 2 phones. These are {{discrete|discrete}}. Others can land anywhere, such as the exact time until the next bus. These are {{continuous|continuous}}. This unit is about the first kind. The bell curve unit handles the second.

:::example
title: A game costs nothing to play. You roll a die. A 6 pays 10 dollars, a 4 or 5 pays 3 dollars, and anything else pays nothing. Find the distribution of your winnings.

1. The possible winnings are 0, 3 and 10 dollars.
   why: Turn each outcome of the die into a number of dollars.
   uses: []

2. P(X = 10) = 1/6, because only a 6 pays 10.
   why: One outcome of six.
   uses: [stat-space]

3. P(X = 3) = 2/6, from a 4 or a 5.
   why: Two outcomes give the same winnings, so collect them together.
   uses: [stat-space]

4. P(X = 0) = 3/6, from a 1, 2 or 3.
   why: Three outcomes pay nothing.
   uses: [stat-space]

5. Check: 1/6 + 2/6 + 3/6 = 1.
   why: If the chances do not add to 1, you missed an outcome.
   uses: []
:::

:::practice
q: For the repair shop, find P(X is less than 3).
answer: 0.10 + 0.20 + 0.35 = **0.65**. The value 3 is not included.
:::

:::problems
q: X is the number of tails in one toss of a fair coin. Give its distribution.
answer: **P(X = 0) = 0.5 and P(X = 1) = 0.5.**

q: A distribution has chances 0.2, 0.5 and one more. What is the missing chance?
answer: 1 − 0.2 − 0.5 = **0.3**.

q: Is the weight of a letter discrete or continuous?
answer: **Continuous**. It can be any value in a range.

q: Is the number of letters in your mailbox discrete or continuous?
answer: **Discrete**. You count it.

q: A student writes the chances 0.4, 0.4 and 0.4. What is wrong?
answer: They add to **1.2**. They must add to 1.

q: For the repair shop, find P(X is at least 1).
answer: 1 − 0.10 = **0.90**.

q: X is the larger number when you roll two dice. Find P(X = 1) and P(X = 2).
answer: The larger is 1 only for the pair 1 and 1: **1/36**. The larger is 2 for the pairs 1 and 2, 2 and 1, 2 and 2: **3/36**.

q: You toss three coins. Give the distribution of the number of heads.
answer: Of 8 outcomes, 1 has no heads, 3 have one, 3 have two and 1 has three. **0.125, 0.375, 0.375, 0.125.**

q: The chance of x children in a family is 0.3 for 0, 0.25 for 1, 0.25 for 2, and 0.2 for 3 or more. What is the chance of 1 or 2?
answer: 0.25 + 0.25 = **0.50**.

q: A histogram of 50 rolls of a die has uneven bars. The distribution of a fair die has six equal bars. Is something wrong?
answer: **No**. The histogram shows what happened in 50 rolls, and luck makes it uneven. The distribution is what you expect in the long run.
:::
