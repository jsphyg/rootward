---
id: stat-multiply
title: "Both: the multiplication rule"
prereqs: [stat-conditional]
big: To get both, first get one. Then take a share of that share.
recap: "P(A and B) = P(A) × P(B | A). Draw a tree: multiply along a path, and add the paths that lead to what you want."
check:
  q: 40% of visitors sign up. Of those who sign up, 25% buy something. What percent of all visitors sign up and buy?
  options: ["65%", "25%", "10%", "15%"]
  answer: 2
  why: Take 25% of 40%, which is 0.40 × 0.25 = 0.10. Adding to 65% makes no sense, because more people cannot do both than sign up at all.
---

## A share of a share

100 people visit a website. 40% sign up, so 40 people. Of those 40, 25% buy, so 10 people. That is 10 out of 100, or 10%.

You took a share of a share, and that is multiplying: 0.40 × 0.25 = 0.10.

**P(A and B) = P(A) × P(B | A)**

The second number is a [[stat-conditional|conditional probability]]. It is the chance of B *after* A has happened.

## Draw the tree

A {{tree|tree diagram}} keeps it straight. Each fork shows what can happen next, with its chance.

:::widget tree
first: 0.4
yes: 0.25
no: 0.02
names: signs up, does not, buys, leaves
caption: A made-up website. Multiply along each path to get the numbers on the right. They add up to 1.
:::

Three rules for a tree:

1. **The branches of one fork add to 1.** Something has to happen.
2. **Along a path, multiply.** Each step takes a share of what is left.
3. **Between paths, add.** Different paths cannot happen together.

Here, P(buys) = 0.10 + 0.012 = 0.112. Buyers come from both paths: those who signed up and those who did not.

## Drawing without putting back

A drawer has 6 black socks and 4 white ones. You take 2 in the dark. What is the chance that both are black?

The first is black with chance 6/10. Now 9 socks are left, and only 5 are black. So the second is black with chance 5/9.

P(both black) = 6/10 × 5/9 = 30/90 = 1/3.

The second chance changed, because the first sock is gone. This is why the rule says P(B | A) and not just P(B).

:::example
title: A factory has two machines. Machine 1 makes 70% of the parts, and 2% of its parts are faulty. Machine 2 makes 30%, and 5% of those are faulty. What percent of all parts are faulty?

1. Path one: 0.70 × 0.02 = 0.014.
   why: The part must come from machine 1 and be faulty. Multiply along the path.
   uses: [stat-conditional]

2. Path two: 0.30 × 0.05 = 0.015.
   why: Same step for machine 2.
   uses: [stat-conditional]

3. Add: 0.014 + 0.015 = 0.029, or **2.9%**.
   why: A part comes from only one machine, so the paths do not overlap.
   uses: []

4. Check: 2.9% is between 2% and 5%, and closer to 2%.
   why: Most parts come from machine 1, so its rate counts more.
   uses: []
:::

:::practice
q: 20% of emails are ads. 60% of ads have a picture, and 10% of other emails do. What percent of all emails have a picture?
answer: 0.20 × 0.60 = 0.12, and 0.80 × 0.10 = 0.08. Together: **20%**.
:::

:::problems
q: P(A) = 0.5 and P(B | A) = 0.3. Find P(A and B).
answer: 0.5 × 0.3 = **0.15**.

q: The chance of rain is 0.4. If it rains, the game is called off with chance 0.7. What is the chance that it rains and the game is called off?
answer: 0.4 × 0.7 = **0.28**.

q: A fork in a tree has branches 0.35 and one more. What is the other?
answer: 1 − 0.35 = **0.65**.

q: You draw 2 cards without putting the first back. What is the chance that both are aces?
answer: 4/52 × 3/51 = 12/2,652, or **about 0.0045**.

q: A bag has 3 red and 7 green apples. You take 2. What is the chance that both are red?
answer: 3/10 × 2/9 = 6/90 = **0.067**.

q: From the same bag, what is the chance of one red and one green?
answer: Red then green: 3/10 × 7/9 = 21/90. Green then red: 7/10 × 3/9 = 21/90. Together: 42/90 = **0.467**.

q: 80% of students study, and 90% of those pass. Of those who do not study, 40% pass. What percent pass?
answer: 0.80 × 0.90 = 0.72, and 0.20 × 0.40 = 0.08. 0.72 + 0.08 = **80%**.

q: In that school, what percent study and still fail?
answer: 0.80 × 0.10 = **8%**.

q: Someone says, "The chance of A and B can be larger than the chance of A." Is that possible?
answer: **No**. Every case of "A and B" is also a case of A. You multiply by a number that is at most 1.

q: A package goes through 3 stops. Each one loses 1% of what reaches it. What share arrives?
answer: 0.99 × 0.99 × 0.99 ≈ 0.970, or **about 97%**.
:::
