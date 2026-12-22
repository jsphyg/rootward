---
id: stat-expected
title: Expected value
prereqs: [stat-rv, stat-weighted]
big: If you could play forever, this is your average per game.
recap: "The {{expected-value|expected value}} E(X) is the long-run average of a random variable. Multiply each value by its chance, and add. It does not have to be a value that can actually happen."
check:
  q: A ticket costs 5 dollars. It wins 100 dollars with chance 0.02 and nothing otherwise. What do you gain or lose per ticket on average?
  options: ["Lose 3 dollars", "Lose 5 dollars", "Win 2 dollars", "Win 95 dollars"]
  answer: 0
  why: The average prize is 100 × 0.02 = 2 dollars. You paid 5, so you lose 3 dollars per ticket on average. The 2 dollars is only the prize, before you take away the cost.
---

## What is a game worth?

You roll a die. A 6 pays 10 dollars, a 4 or 5 pays 3 dollars, and anything else pays nothing. What should you pay to play?

Imagine 600 games. You expect about 100 sixes, 200 fours and fives, and 300 of the rest. You win 100 × 10 + 200 × 3 = 1,600 dollars. Per game, that is 1,600 ÷ 600 ≈ 2.67 dollars.

So if a game costs less than 2.67 dollars, you come out ahead in the long run. If it costs more, you lose.

## The shortcut

You do not need the 600. Multiply each value by its chance and add.

10 × 1/6 + 3 × 2/6 + 0 × 3/6 = 16/6 = 2.67

This is a [[stat-weighted|weighted average]], with the chances as weights. It is called the {{expected-value|expected value}}, written **E(X)** or μ.

$$E(X) = \sum x \cdot P(X = x)$$

The sign Σ means "add these up for every value of x".

## "Expected" is a strange name

You never win exactly 2.67 dollars in one game. The possible winnings are 0, 3 and 10. The expected value of one roll of a die is 3.5, and no side says 3.5.

So do not read it as "what I expect to happen this time". Read it as **"my average if I did this many, many times"**.

It is also the balance point of the bars, like the mean of a set of data.

## Do not forget the cost

For a decision, use the *net* result: what you get minus what you pay. If a game pays 2.67 on average and costs 3 dollars, your net is 2.67 − 3 = −0.33. You lose about 33 cents a game.

## When a losing bet still makes sense

Insurance has a negative expected value for you. The company has to pay its staff and make a profit. But a fire that costs you your house would be a disaster, and a small fee every year is not. Expected value is a good guide when you play many times with small amounts. It is a poor guide when one bad result could ruin you.

:::example
title: A company sells a one-year insurance policy for 300 dollars. It pays 200,000 dollars if a certain disaster happens, with chance 0.001. (Made-up numbers.) What does the company make per policy on average?

1. The two results for the company: it keeps 300, or it loses 200,000 − 300 = 199,700.
   why: It has the 300 in either case.
   uses: [stat-rv]

2. The chances: 0.999 and 0.001.
   why: They must add to 1.
   uses: [stat-rv]

3. 300 × 0.999 = 299.70, and −199,700 × 0.001 = −199.70.
   why: Multiply each value by its chance. A loss is negative.
   uses: [stat-weighted]

4. 299.70 − 199.70 = **100 dollars** per policy.
   why: Add the two pieces.
   uses: []

5. Quick check: expected payout 200,000 × 0.001 = 200, and 300 − 200 = 100.
   why: Income minus the average payout must agree.
   uses: []
:::

:::practice
q: A repair shop gets 0, 1, 2, 3 or 4 phones an hour with chances 0.10, 0.20, 0.35, 0.25 and 0.10. How many does it get per hour on average?
answer: 0 × 0.10 + 1 × 0.20 + 2 × 0.35 + 3 × 0.25 + 4 × 0.10 = 0 + 0.20 + 0.70 + 0.75 + 0.40 = **2.05**.
:::

:::problems
q: X is 10 with chance 0.5 and 20 with chance 0.5. Find E(X).
answer: 10 × 0.5 + 20 × 0.5 = **15**.

q: X is 0 with chance 0.9 and 50 with chance 0.1. Find E(X).
answer: 50 × 0.1 = **5**.

q: Find the expected value of one roll of a fair die.
answer: (1 + 2 + 3 + 4 + 5 + 6) ÷ 6 = **3.5**.

q: A raffle sells 1,000 tickets at 5 dollars each. The only prize is 2,000 dollars. What is your average net result per ticket?
answer: 2,000 ÷ 1,000 = 2 dollars of prize per ticket. 2 − 5 = −3. You **lose 3 dollars**.

q: X is 1, 2 or 3 with chances 0.2, 0.3 and 0.5. Find E(X).
answer: 1 × 0.2 + 2 × 0.3 + 3 × 0.5 = **2.3**.

q: A friend says, "The expected number of children is 1.9, so the data is wrong. Nobody has 1.9 children." Reply.
answer: The expected value is **an average over many families**. It does not have to be a number that one family can have.

q: An American roulette wheel has 38 slots, and 18 are red. You bet 1 dollar on red. You win 1 dollar if it is red and lose your dollar if not. Find your average net result.
answer: 1 × 18/38 − 1 × 20/38 = −2/38, or **about −0.053**. You lose about 5 cents per dollar.

q: You bet 1 dollar on red 1,000 times. About how much do you expect to lose?
answer: 1,000 × 0.053 = **about 53 dollars**.

q: Job A pays 50,000 dollars for sure. Job B pays 40,000 with chance 0.7 and 80,000 with chance 0.3. Which has the higher expected pay?
answer: B: 40,000 × 0.7 + 80,000 × 0.3 = 28,000 + 24,000 = 52,000. **Job B**, by 2,000 dollars.

q: Why might someone still choose job A?
answer: B has a **70% chance of paying less** than A. If a bad year would hurt, the certain amount may be worth more to them than the higher average.
:::
