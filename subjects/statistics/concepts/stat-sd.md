---
id: stat-sd
title: Standard deviation
prereqs: [stat-mean, algebra:alg-root]
big: Standard deviation says how far values usually sit from the mean.
recap: The {{sd|standard deviation}} measures the typical distance from the mean. Find each distance, square it, add the squares, divide by n − 1, and take the square root. Before the square root, the result is called the {{variance|variance}}. A bigger number means more spread.
check:
  q: Which set has the largest standard deviation?
  options: ["9, 10, 11", "2, 10, 18", "10, 10, 10", "8, 10, 12"]
  answer: 1
  why: All four sets have mean 10. The values 2 and 18 sit 8 away from it, much further than in the other sets. The set 10, 10, 10 has no spread, so its standard deviation is 0.
---

## Same mean, different story

Two coffee machines pour five cups each, in ounces.

- Machine A: 8, 10, 12, 14, 16. Mean 12.
- Machine B: 12, 12, 12, 12, 12. Mean 12.

The means match. The machines do not. You need a number for the *spread*.

## How far from the mean?

For Machine A, take each value minus the mean of 12.

| Value | Distance from mean | Squared |
|---|---|---|
| 8 | −4 | 16 |
| 10 | −2 | 4 |
| 12 | 0 | 0 |
| 14 | 2 | 4 |
| 16 | 4 | 16 |
| Total | 0 | 40 |

*Notice: the distances add to 0. They always do, because the mean is the balance point. So their plain average is no use.*

Squaring fixes that. Every square is positive, and big misses count for much more than small ones.

## Average the squares, then undo the squaring

There are 5 values. Divide the total by one less than that: 40 ÷ 4 = 10. This is the {{variance|variance}}.

The variance is in squared ounces, which nobody can picture. Take the square root to get back to ounces: √10 ≈ 3.16. This is the {{sd|standard deviation}}, written s.

$$s = \sqrt{\frac{\text{sum of (value} - \text{mean)}^2}{n - 1}}$$

So Machine A usually misses 12 ounces by about 3. For Machine B, every distance is 0, so s = 0.

**Why n − 1 and not n?** The mean was worked out from these same values, so they sit a little closer to it than to the true long-run mean. Dividing by a slightly smaller number makes up for that.^[n_nminus1]

## See it

:::widget dots
data: 8, 10, 12, 14, 16
show: mean, sd
move: 13, 40
unit: ounces
caption: Move the last value away. The mean shifts, and the band grows, because one far value adds a very large square.
:::

## What the number tells you

- It is **never negative**, and it is 0 only when every value is the same.
- It has the **same unit** as the data.
- It is **not resistant**. One outlier can make it jump. For skewed data, the IQR is often a better choice.
- In many data sets, most values lie within one standard deviation of the mean. Of the 20 travel times, 15 do.

:::example
title: Find the standard deviation of 2, 4, 4, 4, 5, 5, 7 and 9.

1. The mean is 40 ÷ 8 = 5.
   why: Every distance is measured from the mean.
   uses: [stat-mean]

2. The distances are −3, −1, −1, −1, 0, 0, 2 and 4.
   why: Take each value minus 5. They add to 0, which is a good check.
   uses: []

3. The squares are 9, 1, 1, 1, 0, 0, 4 and 16. They add to 32.
   why: Squaring stops the positives and negatives from cancelling.
   uses: []

4. The variance is 32 ÷ 7 ≈ 4.571.
   why: There are 8 values, so divide by 8 − 1 = 7.
   uses: []

5. The standard deviation is √4.571 ≈ **2.14**.
   why: The square root brings back the original unit.
   uses: [algebra:alg-root]
:::

:::practice
q: Find the standard deviation of 3, 5, 7 and 9.
answer: The mean is 6. The distances are −3, −1, 1 and 3. The squares are 9, 1, 1 and 9, which add to 20. 20 ÷ 3 ≈ 6.667, and √6.667 ≈ **2.58**.
:::

:::problems
q: What is the standard deviation of 7, 7, 7, 7?
answer: Every distance is 0. It is **0**.

q: The variance is 25. What is the standard deviation?
answer: √25 = **5**.

q: Someone finds a standard deviation of −4. How do you know it is wrong?
answer: It is the square root of a total of squares, so it **cannot be negative**.

q: The squared distances of 10 values add to 144. Find the standard deviation.
answer: 144 ÷ 9 = 16, and √16 = **4**.

q: Find the standard deviation of 1, 5 and 6.
answer: The mean is 4. The distances are −3, 1 and 2, with squares 9, 1 and 4. They add to 14. 14 ÷ 2 = 7, and √7 ≈ **2.65**.

q: Find the standard deviation of 6, 8, 10, 12, 14.
answer: The mean is 10. The squares are 16, 4, 0, 4 and 16, which add to 40. 40 ÷ 4 = 10, and √10 ≈ **3.16**. It matches Machine A, whose values are the same pattern moved over by 2.

q: Every value in a data set goes up by 100. What happens to the standard deviation?
answer: The mean goes up by 100 too, so every distance is the same. It **does not change**.

q: Every value is doubled. What happens?
answer: Every distance doubles, so the standard deviation **doubles**.

q: Find the standard deviation of 60, 70, 80, 90 and 100.
answer: The mean is 80. The squares are 400, 100, 0, 100 and 400, which add to 1,000. 1,000 ÷ 4 = 250, and √250 ≈ **15.8**.

q: Two bus lines both average 20 minutes. Line 1 has a standard deviation of 2 minutes and Line 2 has 9. You have an exam. Which do you take?
answer: **Line 1**. Its times stay close to 20 minutes. Line 2 is often much earlier or much later.

q: Find the standard deviation of 3, 6, 6, 9 and 11.
answer: The mean is 35 ÷ 5 = 7. The distances are −4, −1, −1, 2 and 4, with squares 16, 1, 1, 4 and 16. They add to 38. 38 ÷ 4 = 9.5, and √9.5 ≈ **3.08**.
:::
