---
id: stat-overfit
title: Overfitting
prereqs: [stat-multireg]
big: "A model can learn the answers by heart and understand nothing."
recap: "Every data set is pattern plus noise. An {{overfitting|overfit}} model has bent itself to the noise. It fits the old data beautifully and new data badly. A model that is too simple misses the pattern. That is {{underfitting|underfitting}}. The best model is in between."
check:
  q: Model A misses by 1 on the data it was built from and by 9 on new data. Model B misses by 4 on both. Which is better for predicting?
  options: ["A, because it misses by only 1", "They are equal", "B, because it does as well on new data", "Neither can predict anything"]
  answer: 2
  why: Predictions are about new cases, and there B misses by 4 and A by 9. A's small miss on its own data shows memory, not skill.
---

## Learning by heart

One student learns *why* the method works. Another memorizes the answers to last year's exam. On last year's exam, the second one gets 100%. On this year's, the first one wins easily.

Models do the same. Give one enough freedom, and it will memorize your data, *including the accidents in it*. This is {{overfitting|overfitting}}.

## Signal and noise

Your data is made of two things.

- **Signal:** the real pattern. It will be there again next time.
- **Noise:** luck, measuring errors, odd cases. It will not.

A model cannot tell which is which. The more it can bend, the more of the noise it follows.

:::widget overfit
caption: The filled dots are the data the curve learned from. The rings are new points from the same source. Let the curve bend more, and compare the two misses.
:::

At degree 1, the curve is a straight line, and it misses the pattern. This is {{underfitting|underfitting}}. At 2, it is just about right. At 9, the curve passes through every filled dot and swings wildly between them. Its miss on the old data is zero. Its miss on new points is terrible.

**The miss on old data always goes down as a model gets more flexible. The miss on new data goes down and then up.** The bottom of that second curve is what you are looking for.

## Warning signs

- Nearly as many variables as cases. With 10 points and 10 free numbers, *any* data can be fitted perfectly, even random digits.
- A result that is too good to be true.
- Slopes that make no sense, or that change completely when you drop a few cases.
- The model was chosen after trying hundreds of versions.

A rough rule for regression: have at least **10 to 20 cases for each variable**.

## What to do

1. **Keep it simple.** Between two models that predict about equally well, take the simpler one.
2. **Get more data.** Noise has a harder time looking like a pattern.
3. **Penalize complexity.** Methods with names like *ridge* and *lasso* let a slope be large only if it earns its place.
4. **Test on data the model has not seen.** This is so important that it has its own lesson, next.

:::example
title: A shop builds two models to predict daily sales from 30 days of data. Model A uses 3 variables, and its typical miss is 40 dollars. Model B uses 25 variables and misses by 6. In the next month, A misses by 45 and B by 130. What happened?

1. On the old data, B looks far better: 6 against 40.
   why: A model with more variables always fits its own data at least as well.
   uses: [stat-multireg]

2. B has 25 variables for 30 days, barely one day for each.
   why: With so much freedom, it can match nearly every accident in those 30 days.
   uses: [stat-multireg]

3. On new days, B's miss jumps from 6 to 130. A's goes from 40 to 45.
   why: B learned the noise, and the noise did not come back. A learned the pattern.
   uses: []

4. **Use A**, and expect to miss by about 45 dollars, not 40.
   why: The miss on new data is the honest number.
   uses: []
:::

:::practice
q: A curve passes exactly through all 12 of your data points. Your boss is delighted. What do you say?
answer: A perfect fit is a **warning sign**. It probably follows the noise. Test it on new points before you trust it.
:::

:::problems
q: A model misses by 2 on old data and by 15 on new data. What is this called?
answer: **Overfitting.**

q: A model misses by 14 on old data and by 15 on new data, and a slightly more flexible one gets 6 on both. What was wrong with the first?
answer: **Underfitting.** It was too simple to catch the pattern.

q: What happens to the miss on the *old* data when you add more variables?
answer: It **goes down or stays the same**, always.

q: You have 60 patients. About how many variables is it safe to use, with the rough rule?
answer: 60 ÷ 20 = 3 to 60 ÷ 10 = 6. **About 3 to 6.**

q: Someone finds that a formula with 8 numbers matches the winners of the last 8 elections. Are you impressed?
answer: **No**. With 8 free numbers, you can match any 8 results. The test is the next election.

q: Is random measuring error signal or noise?
answer: **Noise.** It will not repeat.

q: Two models miss by 5.1 and 5.0 on new data. The first has 2 variables, the second 40. Which do you use?
answer: **The first.** It is almost as good, and it is far easier to understand and maintain.

q: You double the amount of data. Does a flexible model overfit more or less?
answer: **Less.** Accidents average out, so there is less false pattern to follow.

q: A trading rule was picked from 5,000 rules because it would have made a fortune in the last ten years. Why might it lose money next year?
answer: The best of 5,000 is probably **lucky on that data**. It fits the noise of those ten years.
:::
