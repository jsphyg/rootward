---
id: stat-crossval
title: Cross-validation
prereqs: [stat-holdout]
big: "Cut the data into slices. Let each slice be the test once."
recap: "In {{crossval|k-fold cross-validation}}, split the data into *k* parts. Fit on all but one, and score on the one left out. Repeat until each part has been the test, and average the *k* scores. Every row is used for training and for testing, but never both at once."
check:
  q: You have 100 rows and use 5-fold cross-validation. How many models do you fit, and on how many rows each?
  options: ["5 models, on 20 rows each", "5 models, on 80 rows each", "1 model, on 100 rows", "100 models, on 5 rows each"]
  answer: 1
  why: Each of the 5 folds has 20 rows. Every model leaves out one fold and learns from the other 80.
---

## One split can be lucky

You split 100 rows, 80 for training and 20 for testing. The model gets 85%. But maybe those 20 were easy. Split again another way, and you might get 74%.

With little data, a single split is a gamble. And you gave up 20 rows that the model could have learned from.

## Take turns

Cut the data at random into 5 equal parts, called **folds**. Then:

| Round | Learns from | Tested on |
|---|---|---|
| 1 | 2, 3, 4, 5 | 1 |
| 2 | 1, 3, 4, 5 | 2 |
| 3 | 1, 2, 4, 5 | 3 |
| 4 | 1, 2, 3, 5 | 4 |
| 5 | 1, 2, 3, 4 | 5 |

Average the five scores. This is {{crossval|cross-validation}}. Now every row has been tested exactly once, by a model that had never seen it.

Common choices are 5 or 10 folds.

## What you get

1. **A steadier score.** One lucky slice cannot decide everything.
2. **A feeling for the wobble.** Scores of 81, 79, 80, 82 and 78 are reassuring. Scores of 95, 60, 88, 52 and 90 are not, even if the average is similar.
3. **A fair way to choose.** Run it for each candidate, and compare the averages.

## Then fit once more

Cross-validation gives you a *score*, not a model. You built 5 models, and you keep none of them. When you have chosen the best *kind* of model, **fit it once on all the training data**. That is the one you use.

## Watch out

- If you choose the winner among many models this way, its score is a little too good. Keep a separate test set for the final number.
- **Anything learned from the data must happen inside each round**: choosing variables, scaling, filling in blanks. If you do it once at the start with all the rows, the test fold has already had an influence. The next lesson is about this.
- For data in time order, always train on earlier folds and test on later ones.

:::example
title: Two models are compared with 5-fold cross-validation. Typical misses in dollars are 41, 36, 50, 39 and 44 for model A, and 30, 62, 28, 71 and 34 for model B. Which do you choose?

1. A: (41 + 36 + 50 + 39 + 44) ÷ 5 = 210 ÷ 5 = 42.
   why: The average is the score.
   uses: [stat-holdout]

2. B: (30 + 62 + 28 + 71 + 34) ÷ 5 = 225 ÷ 5 = 45.
   why: Same step.
   uses: [stat-holdout]

3. The averages are close, 42 and 45.
   why: By itself, a gap of 3 could easily be luck.
   uses: []

4. A ranges from 36 to 50. B ranges from 28 to 71.
   why: B is sometimes very good and sometimes very bad.
   uses: []

5. **Choose A**, and fit it again on all the data.
   why: It is a bit better on average and much more reliable.
   uses: [stat-holdout]
:::

:::practice
q: In 4-fold cross-validation, the scores are 80%, 76%, 84% and 80%. What is the result?
answer: (80 + 76 + 84 + 80) ÷ 4 = 320 ÷ 4 = **80%**.
:::

:::problems
q: How many times is each row used for testing in 10-fold cross-validation?
answer: **Once.**

q: How many times is each row used for training in 10-fold cross-validation?
answer: **9 times.**

q: 200 rows and 10 folds. How many rows are in each fold?
answer: **20**.

q: For those 200 rows, on how many rows does each model learn?
answer: **180**.

q: A single 80/20 split gave 91%. Cross-validation gives 82%, with scores from 74% to 91%. Which number do you report?
answer: **82%**. The 91% came from a lucky slice.

q: Which of the 5 fitted models do you use in the end?
answer: **None of them.** Fit the chosen kind once more on all the training data.

q: Why not always use as many folds as there are rows?
answer: You would fit the model **once for every row**, which can take very long. 5 or 10 folds usually give nearly the same answer.

q: You have 5 million rows. Do you need cross-validation?
answer: **Usually not.** A single large test set gives a steady score already.

q: You pick the 10 best of 1,000 variables using all the data, and *then* run cross-validation. The score is excellent. Why is it false?
answer: The test folds **helped to pick the variables**. The choice must be made again inside each round, from the training folds only.
:::
