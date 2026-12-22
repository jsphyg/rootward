---
id: stat-counting
title: Counting outcomes
prereqs: [stat-space, algebra:alg-count]
big: When every outcome is equally likely, the whole question is "how many?", asked twice.
recap: Count all the outcomes. Count the ones you want. Divide. Use the same way of counting, ordered or not, on top and bottom.
check:
  q: A club of 10 people picks 2 at random. You and your friend are both in it. What is the chance that you two are picked?
  options: ["1/45", "1/90", "2/10", "1/20"]
  answer: 0
  why: There are 45 possible pairs, and only one of them is you two. If you got 1/90, you counted each pair twice, once in each order.
---

## Two counts and a division

When outcomes are equally likely, P(event) = outcomes in the event ÷ all outcomes. For small problems you can write the list. For big ones you count without writing it.

You need three tools from algebra.

- **Several steps:** multiply the choices. A 4-digit PIN has 10 × 10 × 10 × 10 = 10,000 possibilities.
- **Order matters, no repeats:** count down as you multiply. First, second and third place among 8 runners can be filled in 8 × 7 × 6 = 336 ways.
- **Order does not matter:** use combinations. "Choose *k* from *n*" is written C(*n*, *k*).

For example, C(10, 2) = (10 × 9) ÷ (2 × 1) = 45. Divide by 2 × 1 because each pair was counted in both orders.

## Which one?

Ask: **if I swap two of the chosen things, is it a different result?** Swap gold and silver, and yes. Swap two people on a committee, and no.

For a probability, either way can work. But you must count the top and the bottom **in the same way**. Mixing them is the most common mistake here.

## Why lotteries are hopeless

Pick 6 numbers from 49. There are C(49, 6) = 13,983,816 possible tickets, and one of them wins.

To feel how small that is: with one ticket a week, you would wait about 269,000 years on average.

:::example
title: A box has 12 batteries, and 3 of them are dead. You take 2 without looking. What is the chance that both work?

1. All pairs: C(12, 2) = (12 × 11) ÷ 2 = 66.
   why: It does not matter which battery you take first.
   uses: [algebra:alg-count]

2. There are 12 − 3 = 9 good batteries. Good pairs: C(9, 2) = (9 × 8) ÷ 2 = 36.
   why: Both must come from the good ones. Count in the same unordered way.
   uses: [algebra:alg-count]

3. P(both work) = 36 ÷ 66 ≈ 0.545, or **about 55%**.
   why: Every pair is equally likely, so divide the counts.
   uses: [stat-space]

4. Check by ordering: (9 × 8) ÷ (12 × 11) = 72 ÷ 132 ≈ 0.545.
   why: The answer agrees, because both the top and the bottom use order.
   uses: []
:::

:::practice
q: 5 people line up at random. What is the chance that they stand in order of age, youngest first?
answer: There are 5 × 4 × 3 × 2 × 1 = 120 orders, and one is right. **1/120**, or about 0.008.
:::

:::problems
q: A PIN has 4 digits. What is the chance of guessing it on the first try?
answer: **1/10,000**.

q: How many ways can you choose 2 toppings from 6?
answer: (6 × 5) ÷ 2 = **15**.

q: A team of 3 is drawn from 7 people. How many teams are possible?
answer: (7 × 6 × 5) ÷ (3 × 2 × 1) = 210 ÷ 6 = **35**.

q: You are one of the 7. How many of those teams include you, and what is your chance?
answer: The other 2 come from the remaining 6: 15 teams. 15 ÷ 35 = 3/7, or **about 0.43**.

q: 8 runners finish in a random order. What is the chance that you guess the top 3 in order?
answer: **1/336**.

q: What is the chance that you name the right three, in any order?
answer: C(8, 3) = 336 ÷ 6 = 56. So **1/56**. It is 6 times easier, because 3 people can be ordered in 6 ways.

q: A bag has 4 red and 6 blue marbles. You take 2. What is the chance that both are red?
answer: Red pairs: (4 × 3) ÷ 2 = 6. All pairs: (10 × 9) ÷ 2 = 45. 6 ÷ 45 ≈ **0.133**.

q: From the same bag, what is the chance of one of each color?
answer: 4 × 6 = 24 mixed pairs. 24 ÷ 45 ≈ **0.533**.

q: You toss a coin 5 times. What is the chance of exactly 2 heads?
answer: There are 2 × 2 × 2 × 2 × 2 = 32 outcomes. Choose which 2 tosses are heads: (5 × 4) ÷ 2 = 10. 10 ÷ 32 = **0.3125**.

q: A 5-card hand is dealt from 52 cards. There are 2,598,960 hands, and 5,148 are flushes, counting straight flushes too. What is the chance of one?
answer: 5,148 ÷ 2,598,960 ≈ 0.00198, or **about 1 in 505**.
:::
