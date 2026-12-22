---
id: stat-slopetest
title: Is the slope real?
prereqs: [stat-residual, stat-ttest]
big: "Even random dots have a best line. Ask whether it could really be flat."
recap: "H₀: the true slope is 0, so the line is flat. Compute t = slope ÷ its standard error, with n − 2 degrees of freedom. A small p-value means that the tilt is hard to explain by luck. Give an interval for the slope as well."
check:
  q: Software gives a slope of 2.4 with a standard error of 1.5. What does this suggest?
  options: ["The slope is only 1.6 standard errors from zero, so it could be luck", "y certainly rises with x", "The slope is exactly 2.4 for the whole population", "There is no connection between x and y"]
  answer: 0
  why: 2.4 ÷ 1.5 = 1.6, which is less than about 2. A flat line is still believable. That does not prove that there is no connection.
---

## A line through noise

Drop 10 dots on a page at random. There is always a best line, and it is almost never perfectly flat. So finding a slope proves nothing. The question is whether the slope is larger than luck would give.

Take another sample, and you get another line, with a slightly different slope. The slope is a statistic, like a mean. It has its own standard error.

## The test

H₀: the true slope is 0. If you know x, it does not help you predict y.

$$t = \frac{\text{slope}}{\text{SE of the slope}}$$

There are **n − 2** degrees of freedom, because the line used up two numbers: a slope and an intercept.

Any software prints this. By hand, the standard error of the slope is the usual miss of the line divided by √Σ(x − x̄)².

- **Dots closer to the line:** a smaller standard error.
- **x-values more spread out:** a smaller standard error. A long lever holds the line steady.
- **More dots:** a smaller standard error.

## Reading software output

This is a typical table, for the five students' hours of study and scores.

| | Estimate | Std. error | t | p |
|---|---|---|---|---|
| Intercept | 46.0 | 2.27 | 20.3 | 0.0003 |
| Hours | 6.0 | 0.68 | 8.8 | 0.003 |

Look at the row with the name of your variable. Each hour goes with 6 more points. The slope is 8.8 standard errors from zero, and p = 0.003. The tilt is real.

The row for the intercept tests whether the line crosses at zero. That is rarely interesting.

## What to check first

1. The pattern is roughly **a straight line**.
2. The dots are **independent**.
3. The **spread** around the line is about the same all along it.
4. There is no single far-away point that makes the slope by itself.

Draw the residuals. If you see a curve or a fan, do not trust the p-value.

## Real is not cause

"The slope is real" means that x and y go together in the population. Whether x *causes* y is a different question.

:::example
title: For the five students, the slope is 6, the usual miss is 2.16 points, and Σ(x − x̄)² = 10. Test the slope, and give a 95% interval.

1. SE = 2.16 ÷ √10 ≈ 0.683.
   why: Divide the usual miss by the root of the spread in x.
   uses: [stat-residual]

2. t = 6 ÷ 0.683 ≈ 8.8.
   why: Signal over noise.
   uses: [stat-ttest]

3. Degrees of freedom: 5 − 2 = 3. The critical value is 3.18.
   why: The line used up two numbers.
   uses: [stat-ttest]

4. 8.8 is far beyond 3.18, so **the slope is not zero**.
   why: A flat line would almost never give a tilt this clear.
   uses: [stat-ttest]

5. Interval: 6 ± 3.18 × 0.683 = 6 ± 2.17, or **3.8 to 8.2 points per hour**.
   why: This tells you how uncertain the 6 is. Five students are not many.
   uses: [stat-ttest]
:::

:::practice
q: Slope 0.6, standard error 0.283, n = 5. Find t. The critical value for 3 degrees of freedom is 3.18.
answer: t = 0.6 ÷ 0.283 ≈ **2.12**. That is less than 3.18, so **a flat line is still believable**.
:::

:::problems
q: What does "the true slope is 0" say about the line?
answer: It is **flat**. x does not help to predict y.

q: n = 30. How many degrees of freedom does the test have?
answer: **28**.

q: Slope 5, standard error 1. Find t.
answer: **5**.

q: Slope −0.8, standard error 0.2, n = 100. Is it significant at 0.05?
answer: t = −4, far beyond about 2. **Yes**. y falls as x rises.

q: The interval for a slope is −0.3 to 1.9. What do you conclude?
answer: Zero is inside. **The slope could be flat**, or positive.

q: Two studies find the same slope. In one, x runs from 1 to 3. In the other, it runs from 1 to 50. Which has the smaller standard error, if all else is equal?
answer: **The second.** A wide range of x holds the line steady.

q: A slope of 0.002 dollars per visit has t = 9. Is it important?
answer: It is **real but tiny**. A large t does not mean a large effect.

q: One extreme point is removed, and the slope drops from 4 (t = 3.5) to 0.2 (t = 0.3). What should you report?
answer: Report **both**, and say that one case makes the whole pattern. Do not claim a trend.

q: The usual miss is 6, and Σ(x − x̄)² = 144. The slope is 1.5. Find t.
answer: SE = 6 ÷ 12 = 0.5. t = 1.5 ÷ 0.5 = **3**.

q: The slope of ice cream sales against sunburns is highly significant. Will banning ice cream reduce sunburns?
answer: **No**. The slope is real, but sunny days drive both.
:::
