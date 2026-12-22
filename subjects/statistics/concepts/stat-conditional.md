---
id: stat-conditional
title: Conditional probability
prereqs: [stat-space, stat-twoway]
big: New information shrinks the list. Then you count again, inside the smaller list.
recap: "**P(A | B)** is the chance of A when you already know B. Keep only the cases where B is true, and find the share of those that are A: P(A | B) = P(A and B) ÷ P(B). P(A | B) and P(B | A) are different questions."
check:
  q: Most professional basketball players are tall. Does this mean that most tall people are professional basketball players?
  options: ["Yes, they mean the same thing", "Yes, if the sample is large", "No, the two questions use different groups", "Only for men"]
  answer: 2
  why: The first looks inside the group of players. The second looks inside the group of all tall people, which is enormous. Swapping them is a very common mistake.
---

## The list gets shorter

Someone rolls a die and hides it. The chance of a 6 is 1/6.

Now they tell you, "It is even." The numbers 1, 3 and 5 are gone. Only 2, 4 and 6 are left, so the chance of a 6 is now 1/3.

The die did not change. What you *know* changed. A chance that uses extra information is a {{conditional-prob|conditional probability}}.

Write it **P(6 | even)**. Read the bar as "given that".

## The rule

To find P(A | B):

1. Keep only the cases where B is true. That is your new whole.
2. Find how many of those are also A.
3. Divide.

$$P(A \mid B) = \frac{P(A \text{ and } B)}{P(B)}$$

What comes **after** the bar goes on the bottom. It is the group you look inside.

## In a table

A store looked at 200 orders. (Made-up numbers.)

| | Returned | Kept | Total |
|---|---|---|---|
| **Online** | 24 | 96 | 120 |
| **In store** | 4 | 76 | 80 |
| **Total** | 28 | 172 | 200 |

- P(returned) = 28 ÷ 200 = 0.14. Look at everyone.
- P(returned | online) = 24 ÷ 120 = 0.20. Look only along the online row.
- P(online | returned) = 24 ÷ 28 ≈ 0.857. Look only down the returned column.

The same 24 is on top both times. The bottom changes, and so does the meaning.

## Do not flip it

P(returned | online) is 20%. P(online | returned) is about 86%. Both are true.

"20% of online orders come back" and "86% of returns were bought online" sound alike, but they answer different questions. In a courtroom or a clinic, mixing them up can do real harm. The next lessons show how to turn one into the other properly.

:::example
title: You draw one card and are told it is a face card (jack, queen or king). What is the chance that it is a king?

1. Face cards: 3 in each of 4 suits, so 3 × 4 = 12.
   why: Being told "face card" throws away the other 40 cards. These 12 are the new whole.
   uses: [stat-space]

2. Of those 12, there are 4 kings.
   why: Count only inside the new whole.
   uses: []

3. P(king | face card) = 4 ÷ 12 = 1/3, or **about 0.33**.
   why: Divide by the group after the bar.
   uses: []

4. Check with the rule: (4/52) ÷ (12/52) = 4 ÷ 12.
   why: Every king is a face card, so P(king and face card) is just P(king). The 52s cancel.
   uses: []
:::

:::practice
q: 30% of days are windy. 12% of days are windy and rainy. Given that it is windy, what is the chance of rain?
answer: 0.12 ÷ 0.30 = **0.40**.
:::

:::problems
q: Read P(late | snow) in words.
answer: **The chance of being late, given that it snows.**

q: A die shows an odd number. What is the chance that it is a 5?
answer: Only 1, 3 and 5 are left. **1/3**.

q: P(A and B) = 0.15 and P(B) = 0.60. Find P(A | B).
answer: 0.15 ÷ 0.60 = **0.25**.

q: Use the store table. What is the chance that an in-store order is returned?
answer: 4 ÷ 80 = **0.05**.

q: Use the store table. Given that an order was kept, what is the chance that it was made online?
answer: 96 ÷ 172 ≈ **0.558**.

q: A card is red. What is the chance that it is a heart?
answer: 13 hearts among 26 red cards: 13 ÷ 26 = **0.5**.

q: You roll two dice, and the sum is 8. What is the chance that one die shows a 6?
answer: The pairs for 8 are 2 and 6, 3 and 5, 4 and 4, 5 and 3, 6 and 2. That is 5. Two of them have a 6. 2 ÷ 5 = **0.4**.

q: Of 100 patients, 40 smoke, 25 cough, and 20 do both. Find P(cough | smoke) and P(smoke | cough).
answer: P(cough | smoke) = 20 ÷ 40 = **0.50**. P(smoke | cough) = 20 ÷ 25 = **0.80**.

q: A family has two children, and at least one is a girl. Assume boys and girls are equally likely. What is the chance that both are girls?
answer: BB is ruled out. BG, GB and GG are left, and one of them fits: **1/3**.

q: A headline says, "Most car accidents happen close to home, so driving far away is safer." What is missing?
answer: Most *driving* also happens close to home. You need the accidents **given the miles driven** near home and far away. P(near home | accident) is not P(accident | near home).
:::
