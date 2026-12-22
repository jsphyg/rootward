---
id: stat-complement
title: The chance it does not happen
prereqs: [stat-space]
big: Either it happens or it does not. The two chances add up to 1.
recap: The {{complement|complement}} of an event is everything else on the list. P(not A) = 1 − P(A). When an event is hard to count, count what is left over and subtract.
check:
  q: The chance of rain is 0.35. What is the chance of no rain?
  options: ["0.35", "0.65", "1.35", "0.50"]
  answer: 1
  why: 1 − 0.35 = 0.65. Rain and no rain cover everything, so they must add to 1.
---

## Something has to happen

Tomorrow it rains or it does not. There is no third choice. So the two chances share the whole 1.

If P(rain) = 0.35, then P(no rain) = 1 − 0.35 = 0.65.

"Not A" is called the {{complement|complement}} of A. It is every outcome that is not in A.

**P(not A) = 1 − P(A)**

## Why this is so useful

Sometimes the thing you want is long, and its opposite is short.

You roll two dice. What is the chance that the sum is *at least 3*? You could add up the chances of 3, 4, 5, and so on to 12. Or notice that the only other sum is 2. It happens in 1 of 36 ways.

P(at least 3) = 1 − 1/36 = 35/36.

One step instead of ten.

## Say the opposite correctly

This is where people slip.

| Event | Its complement |
|---|---|
| At least 1 | None |
| All of them | At least one is not |
| More than 5 | 5 or fewer |
| At most 2 | 3 or more |

"All" and "none" are **not** opposites. If not all your guests came, some may still have come. Test yourself like this: do the two together cover every case, with no overlap?

:::example
title: Four friends each toss a fair coin. What is the chance that they do not all get the same side?

1. The complement is "all four match".
   why: Either they all match or they do not. Together these cover everything.
   uses: []

2. The list has 2 × 2 × 2 × 2 = 16 outcomes.
   why: Each toss doubles the list.
   uses: [stat-space]

3. All match in 2 ways, HHHH and TTTT. P(all match) = 2 ÷ 16 = 0.125.
   why: This side is easy to count.
   uses: [stat-space]

4. P(not all the same) = 1 − 0.125 = **0.875**.
   why: Subtract from 1 to get back to what was asked.
   uses: []
:::

:::practice
q: A die is rolled twice. What is the chance that the sum is less than 12?
answer: The complement is a sum of exactly 12, with chance 1/36. 1 − 1/36 = **35/36**, or about 0.972.
:::

:::problems
q: P(A) = 0.82. Find P(not A).
answer: 1 − 0.82 = **0.18**.

q: 3% of light bulbs fail in the first year. What is the chance that one does not?
answer: 100% − 3% = **97%**.

q: What is the complement of "at least one of the lights is on"?
answer: **All the lights are off.**

q: What is the complement of "more than 3 emails"?
answer: **3 or fewer emails.**

q: A friend says the opposite of "everyone passed" is "everyone failed". Fix it.
answer: The opposite is **"at least one person did not pass"**.

q: You toss a coin three times. What is the chance of at least one head?
answer: The complement is TTT, with chance 1 ÷ 8 = 0.125. 1 − 0.125 = **0.875**.

q: A wheel has 20 equal slots, and 6 win. What is the chance of losing?
answer: 6 ÷ 20 = 0.3, and 1 − 0.3 = **0.7**.

q: A student says P(late) = 0.25 and P(on time) = 0.65. What must also be true, or what went wrong?
answer: They add to 0.90. Either **one is wrong**, or there is a third case with chance 0.10, such as not arriving at all.
:::
