---
id: stat-space
title: Outcomes and events
prereqs: [stat-chance]
big: List everything that could happen, then mark the part you care about.
recap: The {{sample-space|sample space}} is the full list of possible outcomes. An {{event|event}} is any part of that list. When all outcomes are equally likely, the chance of an event is the number of outcomes in it divided by the number in the whole list.
check:
  q: You roll a fair die. What is the chance of a number greater than 4?
  options: ["4/6", "2/6", "3/6", "1/6"]
  answer: 1
  why: The outcomes above 4 are 5 and 6. That is 2 of 6. If you chose 3/6, you counted the 4 as well, but 4 is not greater than 4.
---

## Make the list first

Most mistakes with chance come from guessing instead of listing. So list.

Roll one die. The possible results are 1, 2, 3, 4, 5 and 6. This full list is the {{sample-space|sample space}}. Each item in it is an {{outcome|outcome}}.

Now pick what you care about, such as "an even number". That is 2, 4 and 6. A part of the list like this is an {{event|event}}.

Write **P(event)** for the chance of an event. Read it as "the probability of".

If the outcomes are **equally likely**:

**P(event) = outcomes in the event ÷ outcomes in the whole list**

P(even) = 3 ÷ 6 = 0.5.

## Two dice

With two dice, each result is a pair. The first die has 6 results, and for each of them the second has 6. So there are 6 × 6 = 36 pairs.

Here is the sum for every pair.

| | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| **1** | 2 | 3 | 4 | 5 | 6 | 7 |
| **2** | 3 | 4 | 5 | 6 | 7 | 8 |
| **3** | 4 | 5 | 6 | 7 | 8 | 9 |
| **4** | 5 | 6 | 7 | 8 | 9 | 10 |
| **5** | 6 | 7 | 8 | 9 | 10 | 11 |
| **6** | 7 | 8 | 9 | 10 | 11 | 12 |

A sum of 7 appears 6 times. So P(sum is 7) = 6 ÷ 36 = 1/6. A sum of 12 appears once: P(sum is 12) = 1/36.

## The trap: outcomes that are not equal

The sums run from 2 to 12. That is 11 different sums. Is P(sum is 7) equal to 1/11?

No. **The 11 sums are not equally likely.** Seven can be made in 6 ways, and twelve in only one. You may divide only when every item on your list has the same chance. The 36 pairs do. The 11 sums do not.

The same trap in words: "I either win the lottery or I don't, so it's 50–50." There are two outcomes, but they are far from equal.

## When outcomes are not equal

Give each outcome its own chance. All of them must add up to 1, because something has to happen. The chance of an event is then the sum of the chances of its outcomes.

A spinner lands on red with chance 0.5, blue 0.3 and green 0.2. Then P(red or green) = 0.5 + 0.2 = 0.7.

:::example
title: You toss a fair coin three times. What is the chance of exactly two heads?

1. List the outcomes: HHH, HHT, HTH, THH, HTT, THT, TTH, TTT. There are 8.
   why: Each toss doubles the list, and 2 × 2 × 2 = 8.
   uses: []

2. All 8 are equally likely.
   why: The coin is fair, so no order of heads and tails is special.
   uses: [stat-chance]

3. Mark those with exactly two heads: HHT, HTH and THH.
   why: The event is a part of the list.
   uses: []

4. P(two heads) = 3 ÷ 8 = **0.375**.
   why: Divide the outcomes in the event by all outcomes. "0, 1, 2 or 3 heads" makes four cases, but they are not equally likely, so 1/4 would be wrong.
   uses: []
:::

:::practice
q: You roll two dice. What is the chance that the sum is 4?
answer: The pairs are 1 and 3, 2 and 2, 3 and 1. That is 3 of 36. 3 ÷ 36 = 1/12, or **about 0.083**.
:::

:::problems
q: You roll one die. What is the chance of a 3?
answer: **1/6**.

q: A bag has 5 red and 15 blue marbles. You draw one without looking. What is the chance of red?
answer: 5 ÷ 20 = **0.25**.

q: You toss a coin twice. List the sample space.
answer: **HH, HT, TH, TT**.

q: Using that list, what is the chance of exactly one head?
answer: HT and TH: 2 ÷ 4 = **0.5**.

q: You roll two dice. What is the chance of a double, where both show the same number?
answer: There are 6 doubles: 6 ÷ 36 = **1/6**.

q: You roll two dice. What is the chance that the sum is 10 or more?
answer: 10 appears 3 times, 11 twice and 12 once. That is 6. 6 ÷ 36 = **1/6**.

q: A wheel lands on A with chance 0.45, on B with chance 0.35, and otherwise on C. What is the chance of C?
answer: They add to 1. 0.45 + 0.35 = 0.80, and 1 − 0.80 = **0.20**.

q: Your team will win, lose or draw. A friend says the chance of a win is 1/3. What is wrong?
answer: There are three outcomes, but they are **not equally likely**. You may divide by 3 only if they are.

q: You toss a coin three times. What is the chance that all three match?
answer: HHH and TTT: 2 ÷ 8 = **0.25**.

q: Two children are born. Assume boys and girls are equally likely. What is the chance of one of each?
answer: The list is BB, BG, GB, GG. BG and GB fit. 2 ÷ 4 = **0.5**, not 1/3.
:::
