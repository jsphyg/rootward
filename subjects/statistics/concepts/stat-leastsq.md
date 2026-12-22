---
id: stat-leastsq
title: (calc) Why least squares works
prereqs: [stat-residual, calculus:optimization]
big: "The best line has the smallest total of squared misses. Calculus finds where that total stops falling."
recap: "Write the sum of squared residuals S as a function of one unknown, and set its derivative to zero. This shows that the best single number is the mean, that the best line goes through (x̄, ȳ), and that its slope is Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)²."
check:
  q: You replace all your values by one number c. Which c makes the sum of the squared misses as small as possible?
  options: ["The median", "The largest value", "Zero", "The mean"]
  answer: 3
  why: Setting the derivative of the sum of (y − c)² to zero gives c = the mean. The median is the best choice if you add up the plain distances instead of their squares.
---

**This page uses calculus.** You can skip it and lose nothing later. It shows where the formula for the best line comes from.

## Start with no line at all

You have values $y_1, \dots, y_n$ and must describe them all with one number, *c*. Each value misses by $y - c$. Square the misses and add:

$$S(c) = \sum (y - c)^2$$

This is a function of one variable, *c*. The [[calculus:optimization|usual method]] finds its lowest point.

$$S'(c) = \sum -2(y - c) = 0$$

Divide by −2, and you get $\sum (y - c) = 0$. That means $\sum y = nc$, so

$$c = \frac{\sum y}{n} = \bar{y}$$

**The mean is the number with the smallest squared misses.** That is where it comes from.

Is it a lowest point and not a highest? The second derivative is $2n$, which is positive. So S is a cup, and there is one bottom.

## Now a line

The line $\hat{y} = a + bx$ has two unknowns. Take them one at a time.

**First the intercept.** Hold the slope *b* still. The misses are $(y - bx) - a$. This is the problem you just solved, with $y - bx$ in place of *y*. So the best *a* is the mean of those values:

$$a = \bar{y} - b\bar{x}$$

Put $x = \bar{x}$ into the line and you get $\hat{y} = \bar{y}$. **The best line always passes through the point of averages.**

**Then the slope.** Put that *a* back in. Each miss becomes $(y - \bar{y}) - b(x - \bar{x})$. Write $u = x - \bar{x}$ and $v = y - \bar{y}$. Then

$$S(b) = \sum (v - bu)^2 \qquad S'(b) = \sum -2u(v - bu) = 0$$

So $\sum uv = b \sum u^2$, and

$$b = \frac{\sum (x - \bar{x})(y - \bar{y})}{\sum (x - \bar{x})^2}$$

## Why squares?

You could add up the plain sizes of the misses instead. That works, too, and it is less upset by outliers. But |miss| has a sharp corner at zero, where there is no derivative, so there is no neat formula. Squares are smooth, and they give one clear answer.

The price is that a miss of 10 counts 100 times as much as a miss of 1. **One far-away point can pull the whole line.**

:::example
title: Find the best line for the points (1, 2), (2, 4), (3, 5), (4, 4) and (5, 5).

1. x̄ = 3 and ȳ = 20 ÷ 5 = 4.
   why: The line must pass through (3, 4).
   uses: [stat-residual]

2. The values of u are −2, −1, 0, 1 and 2. The values of v are −2, 0, 1, 0 and 1.
   why: Subtract each average.
   uses: []

3. Σuv = 4 + 0 + 0 + 0 + 2 = 6, and Σu² = 4 + 1 + 0 + 1 + 4 = 10.
   why: These are the two sums in the formula.
   uses: []

4. b = 6 ÷ 10 = 0.6.
   why: This is where the derivative of S is zero.
   uses: [calculus:optimization]

5. a = 4 − 0.6 × 3 = 2.2. The line is **ŷ = 2.2 + 0.6x**.
   why: The line goes through the point of averages.
   uses: []
:::

:::practice
q: Which number c gives the smallest sum of squared misses for the values 2, 3 and 10? What is that sum?
answer: The mean: 15 ÷ 3 = **5**. The sum is 9 + 4 + 25 = **38**. For the median, 3, it is 1 + 0 + 49 = 50.
:::

:::problems
q: Write S(c) for the values 1 and 5.
answer: **S(c) = (1 − c)² + (5 − c)²**.

q: Find where its derivative is zero.
answer: S′(c) = −2(1 − c) − 2(5 − c) = −12 + 4c = 0, so **c = 3**, the mean.

q: x̄ = 10, ȳ = 50 and the best slope is 3. Find the intercept.
answer: a = 50 − 3 × 10 = **20**.

q: The best line is ŷ = 4 + 2x, and x̄ = 6. Find ȳ.
answer: The line passes through the averages. 4 + 2 × 6 = **16**.

q: Σuv = 45 and Σu² = 15. Find the best slope.
answer: 45 ÷ 15 = **3**.

q: Find the best line for (0, 1), (1, 3) and (2, 5).
answer: x̄ = 1 and ȳ = 3. u is −1, 0, 1, and v is −2, 0, 2. b = 4 ÷ 2 = 2, and a = 3 − 2 = 1. **ŷ = 1 + 2x**, an exact fit.

q: S(b) = 40 − 24b + 6b². Find the best b and the smallest S.
answer: S′(b) = −24 + 12b = 0, so **b = 2**. S(2) = 40 − 48 + 24 = **16**.

q: How do you know that this is a minimum and not a maximum?
answer: S″(b) = 12 is **positive**, so the curve is a cup.

q: Show that the residuals of the best line add to zero.
answer: The best a is the mean of y − bx. So **the values (y − bx) − a are distances from their own mean**, and those always add to zero.
:::
