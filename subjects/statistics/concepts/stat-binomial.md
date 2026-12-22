---
id: stat-binomial
title: The binomial distribution
prereqs: [stat-rv, stat-independent, algebra:alg-binomial]
big: Try something a fixed number of times. How likely is each number of successes?
recap: "The {{binomial|binomial distribution}} gives the chance of *k* successes in *n* independent tries, each with chance *p*. It is C(*n*, *k*) × pᵏ × (1 − p)ⁿ⁻ᵏ: the number of orders, times the chance of each order."
check:
  q: Each of 3 seeds grows with chance 0.6, independently. What is the chance that exactly 2 grow?
  options: ["0.6² × 0.4 = 0.144", "3 × 0.6² × 0.4 = 0.432", "0.6² = 0.36", "2/3"]
  answer: 1
  why: One order, such as grow, grow, fail, has chance 0.144. There are 3 such orders, because any one of the seeds can be the one that fails. If you got 0.144, you counted only one order.
---

## One order first, then all of them

A player makes 30% of her long shots. She takes 5. What is the chance that she makes exactly 2?

**One order.** Suppose she makes the first two and misses the rest. The shots are independent, so multiply:

0.3 × 0.3 × 0.7 × 0.7 × 0.7 = 0.3² × 0.7³ = 0.03087

**All the orders.** The two hits can be any 2 of the 5 shots. There are C(5, 2) = 10 ways to choose which. Every order has the same chance, because it has the same numbers multiplied in a different order.

10 × 0.03087 = 0.3087

So the chance is about 31%.

## The formula

$$P(X = k) = \binom{n}{k}\, p^k\, (1-p)^{n-k}$$

- **n** is the number of tries, and **p** is the chance of a success on each.
- **k** is the number of successes you ask about.
- The first part counts the orders. The rest is the chance of one order.

Those counts, 1, 5, 10, 10, 5, 1, are the same ones that appear when you multiply out (a + b)⁵. That is why this is called the {{binomial|binomial distribution}}.

:::widget dist
kind: binomial
start: 5,0.3
caption: Start with the player's 5 shots at 0.3. Then raise the number of tries. The bars spread out and begin to look like a bell.
:::

## Four things to check

1. There is a **fixed number** of tries.
2. Each try is a **yes or no**. We call one of them "success", even if it is a bad thing such as a fault.
3. The chance *p* is the **same** every time.
4. The tries are **independent**.

"Rolling until you get a six" fails the first one. Drawing 5 cards from a deck without putting them back fails the last two. If you draw a few people from a huge population, each draw changes the chances so little that the binomial is still a good fit.

:::example
title: A quiz has 5 questions with 4 choices each. You guess every one. What is the chance of getting at least 3 right?

1. n = 5 and p = 0.25. The guesses are independent.
   why: Check the four conditions first.
   uses: [stat-independent]

2. Exactly 3: 10 × 0.25³ × 0.75² ≈ 0.0879.
   why: C(5, 3) = 10 orders.
   uses: [algebra:alg-binomial]

3. Exactly 4: 5 × 0.25⁴ × 0.75 ≈ 0.0146.
   why: There are 5 places for the one wrong answer.
   uses: [algebra:alg-binomial]

4. Exactly 5: 0.25⁵ ≈ 0.0010.
   why: There is only one order.
   uses: []

5. Add: 0.0879 + 0.0146 + 0.0010 = 0.1035, or **about 10%**.
   why: You cannot get exactly 3 and exactly 4 on the same quiz, so the chances add.
   uses: [stat-rv]
:::

:::practice
q: You toss a fair coin 6 times. What is the chance of exactly 3 heads?
answer: C(6, 3) = 20. 20 × 0.5⁶ = 20 ÷ 64 = **0.3125**. The "expected" result happens less than a third of the time.
:::

:::problems
q: Is this binomial? You roll a die 12 times and count the fives.
answer: **Yes**. n = 12 and p = 1/6.

q: Is this binomial? You count the calls that arrive in an hour.
answer: **No**. There is no fixed number of tries.

q: How many orders are there with 2 successes in 6 tries?
answer: C(6, 2) = (6 × 5) ÷ 2 = **15**.

q: A shot goes in with chance 0.5. What is the chance of making exactly 1 of 3?
answer: 3 × 0.5³ = 3 ÷ 8 = **0.375**.

q: 90% of packages arrive on time. You send 8. What is the chance that all are on time?
answer: 0.9⁸ ≈ **0.430**.

q: For those 8 packages, what is the chance that exactly 7 are on time?
answer: 8 × 0.9⁷ × 0.1 ≈ **0.383**.

q: And what is the chance that at least 2 are late?
answer: 1 − 0.430 − 0.383 = **0.187**.

q: 20% of customers want a receipt. Of the next 10, what is the chance that at most 1 does?
answer: None: 0.8¹⁰ ≈ 0.107. Exactly one: 10 × 0.2 × 0.8⁹ ≈ 0.268. Together: **0.376**, or 0.375 from the rounded pieces.

q: You draw 5 cards from a deck without putting them back, and count the hearts. Why is this not binomial?
answer: Each card taken **changes the chance** for the next, so the draws are not independent.

q: Someone claims to guess coin tosses. They get 8 or more right out of 10. How likely is that by pure luck?
answer: 8: 45 ways, 9: 10 ways, 10: 1 way. 56 ÷ 1,024 ≈ **0.055**. So it is unusual, but far from impossible.
:::
