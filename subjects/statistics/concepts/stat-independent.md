---
id: stat-independent
title: Independent events
prereqs: [stat-multiply]
big: Two events are independent if knowing one tells you nothing about the other.
recap: "A and B are {{independent|independent}} when P(B | A) = P(B). Then, and only then, P(A and B) = P(A) × P(B). Independent is not the same as mutually exclusive."
check:
  q: Two events cannot happen at the same time. Are they independent?
  options: ["No, because if one happens you know the other did not", "Yes, because they are separate", "Yes, if both chances are small", "It cannot be known"]
  answer: 0
  why: Knowing that one happened tells you a lot. It tells you that the other did not. That is the opposite of independent.
---

## Does it change your mind?

You toss a coin and get heads. Does that change the chance of heads on the next toss? No. The coin does not remember. The two tosses are {{independent|independent}}.

You see someone with a wet umbrella. Does that change the chance that it is raining? Yes, a lot. Those two are *not* independent.

So the test is a question: **if I learn that A happened, does the chance of B change?**

- No change: independent. P(B | A) = P(B).
- Any change: dependent.

## The shortcut

For any two events, P(A and B) = P(A) × P(B | A). If they are independent, P(B | A) is just P(B). So:

**Independent: P(A and B) = P(A) × P(B)**

The chance of two sixes in a row is 1/6 × 1/6 = 1/36. The chance of five heads in a row is 0.5 × 0.5 × 0.5 × 0.5 × 0.5 = 0.03125.

## The price of getting it wrong

This shortcut is easy, so people use it when they should not.

An airplane has two engines. Each fails on a flight with chance 1 in 1,000. (Made-up number.) If the failures are independent, both fail 0.001 × 0.001 = 0.000001 of the time, or 1 in a million.

But what if both engines use the same dirty fuel? Then one failure makes the other much more likely. The real chance could be hundreds of times higher. **Things that share a cause are not independent.**

## Not the same as "cannot both happen"

*Mutually exclusive* means that they never happen together. *Independent* means that they do not affect each other. If one of two exclusive events happens, the other is impossible. So exclusive events are strongly dependent.

## Check it with a table

| | Likes tea | Does not | Total |
|---|---|---|---|
| **Morning person** | 30 | 20 | 50 |
| **Night person** | 90 | 60 | 150 |
| **Total** | 120 | 80 | 200 |

P(tea) = 120 ÷ 200 = 0.60. P(tea | morning person) = 30 ÷ 50 = 0.60. They are equal, so in this group the two are independent.

Real data is never exactly equal, because of luck. A later lesson, the chi-square test, asks whether a gap is too big to be luck.

:::example
title: A light needs a working bulb (chance 0.95) and a working battery (chance 0.90). Assume that the two are independent. What is the chance that it works?

1. Both are needed, so this is an "and".
   why: One broken part is enough to keep the light off.
   uses: [stat-multiply]

2. Are they independent? A dead battery does not break the bulb, so it is reasonable to say yes.
   why: Always say why before you use the shortcut.
   uses: []

3. 0.95 × 0.90 = 0.855, or **about 86%**.
   why: Multiply. It is lower than either part alone, because either one can spoil it.
   uses: []
:::

:::practice
q: P(A) = 0.4, P(B) = 0.5, and P(A and B) = 0.3. Are A and B independent?
answer: If they were, P(A and B) would be 0.4 × 0.5 = 0.20. It is 0.30, so **no**. They happen together more often than that.
:::

:::problems
q: You toss a coin and roll a die. What is the chance of heads and a 6?
answer: 0.5 × 1/6 = **1/12**, or about 0.083.

q: A fair coin landed on heads four times in a row. What is the chance of heads on the next toss?
answer: **0.5**. The coin does not remember.

q: Are "it is snowing" and "the bus is late" likely to be independent?
answer: **No**. Snow makes a late bus more likely.

q: P(A) = 0.7, P(B) = 0.2, and they are independent. Find P(A and B).
answer: 0.7 × 0.2 = **0.14**.

q: Draw two cards. When are the two draws independent: if you put the first back, or if you keep it?
answer: If you **put it back** and shuffle. If you keep it, the second draw comes from a changed deck.

q: A system has 3 parts that all must work. Each works with chance 0.98, independently. What is the chance that the system works?
answer: 0.98 × 0.98 × 0.98 ≈ **0.941**.

q: In a survey, P(owns a bike) = 0.30 and P(owns a bike | lives downtown) = 0.45. Are they independent?
answer: **No**. Living downtown raises the chance from 0.30 to 0.45.

q: P(A) = 0.3, P(B) = 0.6, independent. Find P(A or B).
answer: P(A and B) = 0.3 × 0.6 = 0.18. Then 0.3 + 0.6 − 0.18 = **0.72**.

q: Two weather apps each say rain. They use the same forecast. Is this twice the evidence?
answer: **No**. They share a source, so they are not independent. It is one forecast shown twice.

q: One basement floods with chance 0.05 a year. The house next door also has 0.05. Is the chance that both flood 0.0025?
answer: Only if they are independent, and **they are not**. The same storm would flood both. The real chance is much closer to 0.05.
:::
