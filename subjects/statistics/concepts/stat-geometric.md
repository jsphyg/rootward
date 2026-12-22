---
id: stat-geometric
title: Waiting for the first success
prereqs: [stat-expected, stat-independent, algebra:alg-geom]
big: Fail, fail, fail, success. Each extra failure multiplies the chance by the same number.
recap: "The {{geometric-dist|geometric distribution}} gives the chance that the first success comes on try *k*: (1 − p)ᵏ⁻¹ × p. On average you wait 1/p tries. The most likely single value is always the first try."
check:
  q: Each box has a prize with chance 1/5. On average, how many boxes do you open to get your first prize?
  options: ["2.5", "1", "10", "5"]
  answer: 3
  why: The average wait is 1 ÷ p = 1 ÷ (1/5) = 5. The single most likely number is 1, but the long waits pull the average up.
---

## A different question

The binomial fixes the number of tries and counts the successes. Now turn it around. Keep trying, and count **how many tries until the first success**.

You roll a die until you get a six. To get it on roll 3, you must miss, miss, and then hit.

5/6 × 5/6 × 1/6 = 25/216 = 0.116

To get it on roll 4, add one more miss: multiply by 5/6 again.

$$P(X = k) = (1-p)^{k-1}\, p$$

Each value is the one before it times (1 − p). That makes a geometric sequence, which gives the {{geometric-dist|geometric distribution}} its name.

:::widget dist
kind: geometric
start: 0.2
caption: The bars always fall from left to right. Lower the chance p and watch the tail stretch out.
:::

## How long do you wait?

**The average wait is 1 ÷ p.**

If something happens 1 time in 5, you wait 5 tries on average. It makes sense: in 1,000 tries you expect 200 successes, so the successes are about 5 tries apart.

But the average hides a lot. With p = 0.2, look at how waits really go:

- 20% of the time, it comes on the first try.
- About 33% of the time, you are still waiting after 5 tries: 0.8⁵ ≈ 0.328.
- About 11% of the time, you are still waiting after 10: 0.8¹⁰ ≈ 0.107.

So a wait of twice the average is not strange at all.

## Still waiting

The chance that the first *m* tries **all fail** is (1 − *p*) multiplied by itself *m* times. This is the quickest way to answer "more than *m* tries".

## It forgets

You have rolled 10 times with no six. How much longer do you wait, on average? Six more rolls, just as at the start. The die does not remember. Waiting does not use up bad luck.

:::example
title: A machine jams on any given day with chance 0.05, independently. How long until its first jam on average? What is the chance that it runs a full 20 days without one?

1. Average wait: 1 ÷ 0.05 = **20 days**.
   why: Use 1 ÷ p.
   uses: [stat-expected]

2. No jam in 20 days means that 20 days in a row are fine: 0.95²⁰ ≈ 0.358.
   why: The days are independent, so multiply 0.95 by itself 20 times.
   uses: [stat-independent]

3. So there is a **36%** chance to reach day 20 with no jam.
   why: It is less than half, although 20 is the average. A few very long runs pull the average up.
   uses: []
:::

:::practice
q: A shooter scores with chance 0.4. What is the chance that the first score comes on the third shot?
answer: 0.6 × 0.6 × 0.4 = **0.144**.
:::

:::problems
q: p = 0.1. What is the average wait?
answer: 1 ÷ 0.1 = **10 tries**.

q: p = 0.25. What is the chance of success on the first try?
answer: **0.25**.

q: p = 0.25. What is the chance that the first success is on try 2?
answer: 0.75 × 0.25 = **0.1875**.

q: Which question is geometric: "How many of 10 emails are spam?" or "How many emails until the first spam?"
answer: **The second.** The first is binomial.

q: 30% of people answer a call. What is the chance that none of the first 5 do?
answer: 0.7⁵ ≈ **0.168**.

q: How many calls on average until someone answers?
answer: 1 ÷ 0.3 = **about 3.3**.

q: You roll a die. What is the chance that it takes more than 6 rolls to get a six?
answer: (5/6)⁶ = **0.335**. About one third.

q: Two friends each wait for a six. One has rolled 12 times with no luck. The other is just starting. Who has the shorter expected wait from now?
answer: **Neither**. Both wait 6 more rolls on average.

q: Each hour, a server fails with chance 0.02. What is the average time to the first failure, and what is the chance of a failure within the first 20 hours?
answer: 1 ÷ 0.02 = **50 hours**. No failure in 20 hours: 0.98²⁰ ≈ 0.668. So 1 − 0.668 = **0.332**.

q: A game gives a rare item with chance 1/100 per try. A player tries 100 times and gets nothing. How unusual is that?
answer: 0.99¹⁰⁰ ≈ **0.366**. More than a third of players would have the same luck.
:::
