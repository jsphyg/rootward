---
id: stat-addrule
title: "Either one: the addition rule"
prereqs: [stat-space]
big: Add the two chances, then take away what you counted twice.
recap: P(A or B) = P(A) + P(B) − P(A and B). In statistics, "or" includes both. If A and B cannot happen together, they are {{exclusive|mutually exclusive}}, and you just add.
check:
  q: In a class, 50% have a dog, 30% have a cat, and 10% have both. What percent have a dog or a cat?
  options: ["80%", "90%", "15%", "70%"]
  answer: 3
  why: 50 + 30 − 10 = 70. If you got 80, the students with both were counted twice.
---

## The people counted twice

A class has 20 students. 10 have a dog, 6 have a cat, and 2 have both. How many have a dog *or* a cat?

If you say 10 + 6 = 16, you counted the two students with both pets twice: once as dog owners and once as cat owners. Take them away once. 10 + 6 − 2 = 14.

Chances work the same way.

**P(A or B) = P(A) + P(B) − P(A and B)**

Here that is 10/20 + 6/20 − 2/20 = 14/20 = 0.70.

**"Or" means one, the other, or both.** That is how the word is always used in probability.

## When there is no overlap

One roll of a die cannot be both a 2 and a 5. Two events that cannot happen together are {{exclusive|mutually exclusive}}. Then P(A and B) = 0, and there is nothing to subtract.

P(2 or 5) = 1/6 + 1/6 = 2/6.

So before you add, ask: **could both happen at once?** If yes, subtract the overlap.

A warning sign: if your sum is more than 1, you certainly counted something twice.

## See it in a table

| | Cat | No cat | Total |
|---|---|---|---|
| **Dog** | 2 | 8 | 10 |
| **No dog** | 4 | 6 | 10 |
| **Total** | 6 | 14 | 20 |

"Dog or cat" is every box except "no dog and no cat". That is 2 + 8 + 4 = 14. A small table like this often solves the whole problem.

:::example
title: You draw one card from a standard deck of 52. What is the chance of a heart or a king?

1. P(heart) = 13/52.
   why: There are 13 hearts in the deck.
   uses: [stat-space]

2. P(king) = 4/52.
   why: There are 4 kings, one in each suit.
   uses: [stat-space]

3. Can both happen? Yes: the king of hearts. P(heart and king) = 1/52.
   why: That one card is in both groups, so it was counted twice.
   uses: []

4. P(heart or king) = 13/52 + 4/52 − 1/52 = 16/52, or **about 0.308**.
   why: Take the overlap away once.
   uses: []
:::

:::practice
q: 40% of a town's homes have a garden, 25% have a garage and 15% have both. What percent have a garden or a garage?
answer: 40 + 25 − 15 = **50%**.
:::

:::problems
q: You roll a die. What is the chance of a 1 or a 6?
answer: They cannot both happen. 1/6 + 1/6 = 2/6, or **1/3**.

q: P(A) = 0.5, P(B) = 0.4, P(A and B) = 0.2. Find P(A or B).
answer: 0.5 + 0.4 − 0.2 = **0.7**.

q: Are "the card is red" and "the card is a queen" mutually exclusive?
answer: **No**. The queen of hearts and the queen of diamonds are both.

q: You draw one card. What is the chance of a queen or a jack?
answer: No card is both. 4/52 + 4/52 = **8/52**, or about 0.154.

q: You draw one card. What is the chance of a red card or a queen?
answer: 26/52 + 4/52 − 2/52 = **28/52**, or about 0.538.

q: You roll a die. What is the chance of an even number or a number above 3?
answer: Even: 2, 4, 6. Above 3: 4, 5, 6. Together: 2, 4, 5, 6. That is 4 of 6, or **2/3**. The rule agrees: 3/6 + 3/6 − 2/6 = 4/6.

q: A friend says, "There is a 60% chance of rain on Saturday and 60% on Sunday, so 120% this weekend." What did they forget?
answer: It can rain on **both days**. The overlap must be taken away. A chance can never be more than 100%.

q: 65% of customers buy bread, 45% buy milk and 80% buy at least one. What percent buy both?
answer: Turn the rule around: 65 + 45 − 80 = **30%**.

q: In that store, what percent buy bread but not milk?
answer: 65 − 30 = **35%**.

q: Out of 200 people, 90 read news online, 60 read it on paper, and 80 do neither. How many do both?
answer: 200 − 80 = 120 do at least one. 90 + 60 − 120 = **30**.
:::
