---
id: stat-combine
title: Adding random variables
prereqs: [stat-rvspread, stat-independent]
big: Averages add. For independent variables, variances add too. Standard deviations do not.
recap: "E(X + Y) = E(X) + E(Y), always. If X and Y are independent, Var(X + Y) = Var(X) + Var(Y). Take the square root at the end. For a difference, the averages subtract, but the variances still add."
check:
  q: Two independent parts have lengths with standard deviations of 3 mm and 4 mm. You put them end to end. What is the standard deviation of the total?
  options: ["7 mm", "1 mm", "5 mm", "12 mm"]
  answer: 2
  why: Add the variances, 9 + 16 = 25, and take the root, 5. Adding the standard deviations gives 7, which would be right only if both parts always missed in the same direction.
---

## The averages are easy

Your drive takes 20 minutes on average, and finding a parking space takes 6. The total averages 26. No surprise.

**E(X + Y) = E(X) + E(Y)**

This is true for *any* two random variables, connected or not.

## The spreads are not

The drive has a standard deviation of 4 minutes and the parking 3. Is the total's standard deviation 7?

No. A slow drive is sometimes followed by quick parking. The misses partly cancel. So the total wobbles by *less* than 7.

For **independent** variables, what adds is the variance:

**Var(X + Y) = Var(X) + Var(Y)**

- Variances: 4² + 3² = 16 + 9 = 25.
- Standard deviation: √25 = 5 minutes.

It is the same shape as the rule for the sides of a right triangle. The total is shorter than going along both sides.

## Subtracting makes it wobblier, too

How much longer is the drive than the parking? The average difference is 20 − 6 = 14. What about the spread?

**Var(X − Y) = Var(X) + Var(Y)**

Yes, *plus*. A difference depends on two uncertain things. Taking one away does not remove its uncertainty. This rule matters a great deal later, when you compare two groups.

## Stretching and shifting

- **Add a fixed number:** the average moves, and the spread stays the same. If every trip gets 5 minutes longer, trips do not become less predictable.
- **Multiply by a number:** the average and the standard deviation are both multiplied by it. The variance is multiplied by its square.

Be careful: two *separate* dice are not the same as one die doubled. Doubling one die gives a standard deviation of 2 × 1.71 = 3.42. Adding two dice gives √(2.92 + 2.92) ≈ 2.42, because the two can cancel each other.

## Why "independent" matters

If traffic and parking are both bad on the same days, their misses do not cancel. They pile up. Then the spread is larger than the rule says.

:::example
title: A cafe's daily sales of coffee average 400 dollars with a standard deviation of 60. Food averages 300 with a standard deviation of 80. Assume that they are independent. Describe the total.

1. Mean: 400 + 300 = **700 dollars**.
   why: Averages always add.
   uses: [stat-rvspread]

2. Variances: 60² = 3,600 and 80² = 6,400.
   why: You cannot add standard deviations, so square them first.
   uses: [stat-rvspread]

3. Total variance: 3,600 + 6,400 = 10,000.
   why: This step needs independence.
   uses: [stat-independent]

4. Standard deviation: √10,000 = **100 dollars**.
   why: Go back to dollars at the very end.
   uses: []

5. In real life, a rainy day may lower both. Then the true spread is more than 100.
   why: Always ask whether the assumption is fair.
   uses: [stat-independent]
:::

:::practice
q: Find the mean and standard deviation of the sum of two fair dice. One die has mean 3.5 and variance 2.92.
answer: Mean: 3.5 + 3.5 = **7**. Variance: 2.92 + 2.92 = 5.84. Standard deviation: √5.84 = **2.42**.
:::

:::problems
q: E(X) = 12 and E(Y) = 5. Find E(X + Y) and E(X − Y).
answer: **17** and **7**.

q: X and Y are independent with variances 7 and 9. Find Var(X + Y).
answer: 7 + 9 = **16**.

q: Find the standard deviation of X + Y in that problem.
answer: √16 = **4**.

q: Find Var(X − Y) in that problem.
answer: Also **16**. Variances add even for a difference.

q: X has mean 50 and standard deviation 6. What are they for X + 10?
answer: Mean **60**, standard deviation **6**. A shift does not change the spread.

q: What are they for 3X?
answer: Mean 3 × 50 = **150**, standard deviation 3 × 6 = **18**.

q: Independent parts have standard deviations of 5 and 12. What is the standard deviation of the sum?
answer: 25 + 144 = 169. √169 = **13**.

q: Four independent tasks each take 10 minutes on average, with a standard deviation of 3. Describe the total.
answer: Mean: 4 × 10 = **40**. Variance: 4 × 9 = 36. Standard deviation: **6**. It is not 12.

q: A temperature has mean 20 °C and standard deviation 5 °C. Fahrenheit is 1.8 times Celsius plus 32. Find both in Fahrenheit.
answer: Mean: 1.8 × 20 + 32 = **68 °F**. Standard deviation: 1.8 × 5 = **9 °F**. The 32 does not change the spread.

q: A runner's time has a standard deviation of 3 seconds, and so does another runner's. Assume that they are independent. What is the standard deviation of the difference between them?
answer: 9 + 9 = 18. √18 = **4.24 seconds**.
:::
