---
id: stat-atleast
title: At least one
prereqs: [stat-complement, stat-independent]
big: Do not chase every way it can happen. Find the chance that it never happens, and subtract.
recap: "P(at least one) = 1 − P(none). For *n* independent tries, each with chance *p*, that is 1 − (1 − *p*)ⁿ. Small chances grow large when you try often enough."
check:
  q: You roll a die 4 times. What is the chance of at least one six?
  options: ["4 × 1/6, about 0.67", "(1/6)⁴, about 0.0008", "1/6, about 0.17", "1 − (5/6)⁴, about 0.52"]
  answer: 3
  why: The chance of no six in 4 rolls is (5/6)⁴, about 0.48. Subtract from 1. Adding 1/6 four times counts rolls with two sixes twice. With 7 rolls it would give more than 1.
---

## Too many ways to count

You roll a die 4 times. What is the chance of at least one six? You might get one, two, three or four of them, in many different orders. That is a lot of cases.

Its opposite has only one case: **no six at all**.

- One roll misses with chance 5/6.
- The rolls are independent, so four misses in a row have chance 5/6 × 5/6 × 5/6 × 5/6 = 0.482.
- At least one six: 1 − 0.482 = 0.518.

**P(at least one) = 1 − P(none)**

For *n* independent tries with chance *p* each:

$$P(\text{at least one}) = 1 - (1-p)^n$$

## Small chances add up

Something has a 1% chance each day. That sounds safe. Over a year:

1 − 0.99³⁶⁵ ≈ 1 − 0.0255 ≈ 0.974.

It is almost certain to happen at least once. This is why rare failures show up in big systems, and why "it probably won't happen this time" is a poor plan for something you do every day.

## The birthday surprise

How many people do you need before two of them probably share a birthday? Many people guess about 180. The answer is **23**.

Work with the opposite: nobody shares. The second person must miss the first one's birthday, with chance 364/365. The third must miss two, 363/365. Keep going to the 23rd person and multiply. The product is about 0.493. So the chance of a shared birthday is 1 − 0.493 = 0.507.

It works because 23 people make 253 *pairs*, and every pair is another chance to match.^[n_birthday]

:::example
title: A web page has 20 parts. Each loads correctly 99.5% of the time, independently. What is the chance that something fails?

1. "Something fails" means at least one failure. The opposite is that all 20 load.
   why: The opposite is a single case.
   uses: [stat-complement]

2. P(all load) = 0.995²⁰ ≈ 0.905.
   why: The parts are independent, so multiply 0.995 by itself 20 times.
   uses: [stat-independent]

3. P(at least one failure) = 1 − 0.905 = 0.095, or **about 9.5%**.
   why: Subtract from 1.
   uses: [stat-complement]

4. So nearly 1 visit in 10 has a problem, though each part fails only 1 time in 200.
   why: Many small risks add up.
   uses: []
:::

:::practice
q: Each seed grows with chance 0.7, independently. You plant 3. What is the chance that at least one grows?
answer: One fails with chance 0.3. All fail: 0.3 × 0.3 × 0.3 = 0.027. 1 − 0.027 = **0.973**.
:::

:::problems
q: The chance that none of your 5 tickets wins is 0.8. What is the chance that at least one wins?
answer: 1 − 0.8 = **0.2**.

q: You toss a coin 5 times. What is the chance of at least one tail?
answer: 0.5⁵ = 0.03125. 1 − 0.03125 = **0.96875**, or about 0.97.

q: A shot goes in with chance 0.4. You take 3 independent shots. What is the chance that at least one goes in?
answer: 0.6 × 0.6 × 0.6 = 0.216. 1 − 0.216 = **0.784**.

q: A prize is in 10% of cereal boxes. You buy 5. What is the chance of at least one prize?
answer: 0.9⁵ ≈ 0.590. 1 − 0.590 = **0.41**. It is not 50%.

q: Two alarms each go off with chance 0.9 when they should, independently. What is the chance that at least one wakes you?
answer: Both fail: 0.1 × 0.1 = 0.01. 1 − 0.01 = **0.99**.

q: In that problem, when would the real chance be lower than 0.99?
answer: When the alarms **share a cause of failure**, such as one power outlet. Then they are not independent.

q: A flood that happens in a given year with chance 1/100 is called a "100-year flood". What is the chance of at least one in a 30-year mortgage?
answer: 0.99³⁰ ≈ 0.740. 1 − 0.740 = **0.26**. That is about 1 in 4.

q: A friend says, "A 25% chance, four tries, so it is certain." What is the real chance?
answer: 0.75⁴ ≈ 0.316. 1 − 0.316 = **0.684**.

q: Each of 50 employees opens a fake email with chance 0.04, independently. What is the chance that at least one opens it?
answer: 0.96⁵⁰ ≈ 0.130. 1 − 0.130 = **0.87**.

q: A drill bit breaks with chance 0.02 per hole. After how many holes is the chance of at least one break above one half: 25, 30 or 35?
answer: No break: 0.98²⁵ ≈ 0.603, 0.98³⁰ ≈ 0.545, 0.98³⁵ ≈ 0.493. Only **35** brings it below 0.5, so the chance of a break is above one half.
:::
