---
id: stat-lln
title: The law of large numbers
prereqs: [stat-expected]
big: One result is a surprise. The average of thousands is not.
recap: "The {{lln|law of large numbers}} says that as you repeat something, the average of your results gets closer and closer to the expected value. The share settles down. The count does not."
check:
  q: A coin is tossed 100 times and then 10,000 times. In which case is the share of heads likely to be closer to 0.5?
  options: ["10,000 tosses", "100 tosses", "Both the same", "It depends on the first few tosses"]
  answer: 0
  why: The more you repeat, the closer the share settles to 0.5. A few odd tosses at the start are swamped by thousands of others.
---

## Why the casino does not gamble

You walk into a casino with 20 dollars. You might double it or lose it. For you, it is a gamble.

For the casino, it is not. It takes a huge number of bets a day, and each one gives it a small advantage. The average of that many bets hardly moves. It knows very nearly what it will earn.

This is the {{lln|law of large numbers}}: **the more often you repeat something, the closer your average gets to the expected value.**

:::widget flips
p: 0.1666667
name: sixes
mode: share
caption: Roll a die again and again. The dashed line is 1/6. The first few rolls jump around, and thousands of rolls barely move.
:::

## Why it works

One extreme result matters a lot in 10 tries and very little in 10,000. If the first roll is a six, the share of sixes is 100%. By roll 1,000 that one six is only 1/1,000 of the total.

The early luck is not *corrected*. It is **diluted**, like a drop of ink in a growing bucket of water.

## The share settles. The count does not.

Here is how far from half the number of heads typically lands.

| Tosses | Typical miss, in heads | Typical miss, as a share |
|---|---|---|
| 100 | 5 | 0.05 |
| 10,000 | 50 | 0.005 |
| 1,000,000 | 500 | 0.0005 |

Look at the middle column. The *count* drifts further from half. But the last column shrinks, because 500 out of a million is tiny. The law is about the share, not the count.

## What it needs

- The repeats must be the **same kind of thing**, with the same chances.
- They should be **independent**, or close to it.
- You need **a lot**. It makes no promise about 20 tries.

It also needs an average that exists and is not ruled by a few giant values. When one result can be bigger than all the others together, such as losses from the worst storms, averages settle very slowly.

:::example
title: An insurance company expects to pay 200 dollars per customer a year on average. Most customers cost nothing, and a few cost 200,000. Why is it risky with 50 customers and safe with 500,000?

1. With 50 customers, one claim means 200,000 ÷ 50 = 4,000 dollars per customer.
   why: One event swings the average to 20 times what was expected.
   uses: [stat-expected]

2. With 500,000 customers, one claim adds 200,000 ÷ 500,000 = 0.40 dollars per customer.
   why: The same event is diluted by the large number.
   uses: []

3. With a chance of 0.001 each, the large company expects about 500 claims, and it will get close to that share.
   why: The average settles near the expected value.
   uses: [stat-expected]

4. This works only if the claims are separate. One flood that hits every customer at once is a single event, not 500,000.
   why: The law needs results that do not all move together.
   uses: []
:::

:::practice
q: Hospital A has 15 births a day. Hospital B has 60. Over a year, which has more days on which over 60% of the babies are boys?
answer: **Hospital A**. Its days are smaller, so its daily share jumps around more. At B, the share stays closer to one half.
:::

:::problems
q: A die has an expected value of 3.5. You roll it 5,000 times. What should the average be close to?
answer: **3.5**.

q: Does the law say what the next roll will be?
answer: **No**. It is about the average of many rolls, not about any single one.

q: You toss 10 coins and get 8 heads. Is the coin unfair?
answer: You **cannot say**. With only 10 tosses, this happens now and then with a fair coin.

q: You toss 10,000 coins and get 8,000 heads. Now what do you think?
answer: The share is 0.8, and with so many tosses it should be very close to 0.5. **Something is wrong with the coin.**

q: After 1,000 tosses there are 520 heads. After 100,000 there are 50,300. In which case is the count further from half? In which is the share further from half?
answer: Counts: 20 over and 300 over, so **the second**. Shares: 0.520 and 0.503, so **the first**.

q: The best and the worst average test scores in a state are both found at very small schools. Why should that not surprise you?
answer: Averages of **few students swing widely**, up and down. A small school can be at the top or the bottom partly by luck.

q: A new restaurant has a 5.0 rating from 3 reviews. An older one has 4.6 from 2,000. Which number do you trust more?
answer: **4.6 from 2,000**. Three reviews can easily all be lucky.

q: A slot machine keeps 8% of the money on average. Someone plays 2 dollars. Someone else plays 20,000 dollars, 2 at a time. Whose result is more predictable, as a share?
answer: **The second**. Over 10,000 plays, the share lost will usually be close to 8%, or about 1,600 dollars.
:::
