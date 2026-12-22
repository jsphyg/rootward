---
id: stat-density
title: Density curves
prereqs: [stat-rv]
big: For a measurement, probability is an area under a curve.
recap: "A {{density|density curve}} never goes below zero, and the total area under it is 1. The chance that a value lands between *a* and *b* is the area under the curve between them. The chance of one exact value is 0."
check:
  q: A bus arrives at a random moment in the next 10 minutes, with every moment equally likely. What is the chance that it comes within the first 3 minutes?
  options: ["0.1", "0.7", "0.3", "0.03"]
  answer: 2
  why: The curve is flat at a height of 1/10 over 10 minutes. The area from 0 to 3 is 3 × 1/10 = 0.3. The height alone, 0.1, is not a probability.
---

## You cannot list every value

A bus comes at some moment in the next 10 minutes. It could be after 3 minutes, or 3.1, or 3.14159. There is no end to the possible values. So you cannot give each one a bar.

What can you do? Ask about a **range**. "Between 3 and 5 minutes" is a sensible question, and the answer is an area.

## From bars to a curve

Take a histogram of thousands of waiting times. Make the bins narrower and narrower. The tops of the bars start to look like a smooth curve.

Scale it so that all the area adds to 1. Now it is a {{density|density curve}}. Two rules hold:

1. It never goes below zero.
2. The total area under it is 1, because *something* has to happen.

**P(a < X < b) = the area under the curve from a to b.**

## The flat one

If every moment in 10 minutes is equally likely, the curve is flat. It is a rectangle, 10 wide. The area must be 1, so its height is 1 ÷ 10 = 0.1. This is the {{uniform|uniform distribution}}.

The chance of waiting between 3 and 5 minutes is width × height: 2 × 0.1 = 0.2.

## The height is not a chance

This is the part people get wrong. The height tells you where values are *crowded*. It is not a probability by itself.

Suppose a value can land anywhere from 0 to 0.5, evenly. The width is 0.5, so the height is 1 ÷ 0.5 = 2. A height of 2 is fine. A probability of 2 would be nonsense.

## One exact value has chance 0

What is the chance that the bus comes at *exactly* 3 minutes, to a billion decimal places? A line has no width, so it has no area. The chance is 0.

This sounds odd, since it has to come at *some* moment. But nobody ever measures an exact moment. "3 minutes" really means "between 2.5 and 3.5", and that has an area.

A helpful side effect: with measurements, "less than 3" and "3 or less" have the same chance.

:::example
title: A curve is a triangle. It starts at height 0 at x = 0, and rises in a straight line to its top at x = 4, where it ends. What is its height at 4? What is P(X < 2)?

1. The area must be 1. A triangle has area ½ × base × height, so ½ × 4 × height = 1.
   why: That is the rule for every density.
   uses: [stat-rv]

2. The height at 4 is 1 ÷ 2 = 0.5.
   why: ½ × 4 = 2, and 2 × 0.5 = 1.
   uses: []

3. At x = 2, halfway along, the height is 0.25.
   why: The line rises evenly, so halfway along means half as high.
   uses: []

4. P(X < 2) = ½ × 2 × 0.25 = **0.25**.
   why: It is the area of the small triangle on the left. It is less than half, because the values are crowded on the right.
   uses: []
:::

:::practice
q: A random number falls evenly between 0 and 8. What is the chance that it is between 5 and 7?
answer: The height is 1 ÷ 8 = 0.125. The area is 2 × 0.125 = **0.25**.
:::

:::problems
q: What is the total area under any density curve?
answer: **1**.

q: A flat curve runs from 0 to 5. How high is it?
answer: 1 ÷ 5 = **0.2**.

q: For that curve, find P(X < 2).
answer: 2 × 0.2 = **0.4**.

q: For that curve, find P(X > 4.5).
answer: 0.5 × 0.2 = **0.1**.

q: For that curve, find P(X = 3).
answer: **0**. One exact value has no width.

q: Can a density curve have a height of 3?
answer: **Yes**, if it is narrow enough. Only the area must be 1.

q: 80% of the area lies to the left of 60. What is P(X > 60)?
answer: 1 − 0.80 = **0.20**.

q: A curve is a triangle from 0 to 10 with its peak in the middle, at 5. What is the height of the peak?
answer: ½ × 10 × height = 1, so the height is **0.2**.

q: For that triangle, what is P(X < 5)?
answer: The two sides match, so **0.5**.

q: For that triangle, what is P(X < 2.5)?
answer: At 2.5 the height is half of 0.2, or 0.1. ½ × 2.5 × 0.1 = **0.125**.
:::
