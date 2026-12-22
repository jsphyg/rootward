---
id: stat-holdout
title: Training and test data
prereqs: [stat-overfit, stat-random]
big: "Lock some data in a drawer. Build the model without it. Then open the drawer once."
recap: "Split the data at random. Fit the model on the {{training-set|training set}}. Measure it on the {{test-set|test set}}, which it has never seen. If you use the test set to choose between models, it is no longer a fair test, so keep a separate {{validation-set|validation set}} for choosing."
check:
  q: You try 50 models, score them all on the test set, and report the best score. What is wrong?
  options: ["50 models are too few", "The best of 50 scores is partly luck, so it is too good", "The test set should be larger than the training set", "Nothing, that is the right way"]
  answer: 1
  why: Picking the winner by the test set means that you fitted your choice to it. It has become part of the training. You need fresh data for an honest score.
---

## Do not grade your own homework

A teacher who hands out the exam questions in advance learns nothing from the grades. In the same way, a model's score on the data it learned from tells you almost nothing.

So hide some of the data.

1. **Split at random.** Often 80% for training and 20% for testing.
2. **Fit** the model on the {{training-set|training set}} only.
3. **Score** it on the {{test-set|test set}}. This is your estimate of how it will do in real life.

**Why at random?** If you take the first 80% of the rows, they may differ from the rest. They may be sorted by date, by city or by size. Chance has no such habits.

## Compare the two scores

| Training miss | Test miss | What it means |
|---|---|---|
| High | High | Too simple |
| Low | Low | Good |
| Low | High | Overfitting |

## You may open the drawer only once

Suppose the test score is bad. You change the model and test again. And again. After 30 rounds, you have found a model that does well on *this particular test set*, partly by luck. You have overfitted to the test set without ever fitting to it.

So use **three** parts.

- **Training** (say 60%): fit the models.
- {{validation-set|Validation}} (20%): compare them and choose one.
- **Test** (20%): one final, honest score. Once.

## Split the way you will use it

A random split is not always right.

- **Predicting the future?** Train on the past, and test on the latest months. Otherwise the model gets to look at next week in order to predict this one.
- **Several rows for each person?** Keep each person in *one* part only. Otherwise the model recognizes the person instead of the pattern.

Ask: **will the test be as hard as real life?**

:::example
title: 1,000 past loans are split at random, 800 for training and 200 for testing. Model A gets 95% right in training and 71% in the test. Model B gets 80% and 78%. Which one should the bank use, and how well will it do?

1. A drops from 95% to 71%, by 24 points.
   why: A large drop is the mark of overfitting.
   uses: [stat-overfit]

2. B drops from 80% to 78%, by only 2.
   why: What it learned also holds for new loans.
   uses: [stat-overfit]

3. **Use B.**
   why: Future loans are new cases, and there B is better.
   uses: []

4. Expect a little under 78% in real use.
   why: B was chosen *because* of its test score, so that score is slightly lucky. Also, the 200 loans are only a sample.
   uses: [stat-random]

5. For an honest final number, score B once on loans that were used for neither purpose.
   why: Then nothing was chosen with the help of that data.
   uses: []
:::

:::practice
q: You have 500 rows. How many go into each part with a 60/20/20 split? What is each part for?
answer: **300** to fit the models, **100** to choose one, and **100** for the final score.
:::

:::problems
q: Which set does the model learn from?
answer: **The training set.**

q: A model gets 99% in training and 60% in the test. What is this?
answer: **Overfitting.**

q: 2,000 rows are split 80/20. How many are in the test set?
answer: **400**.

q: Your data is sorted from the smallest house to the largest, and you test on the last 20% of rows. What goes wrong?
answer: The model never saw **large houses** but is tested only on them. Shuffle first.

q: You want to predict next month's sales from three years of data. How do you split it?
answer: **By time.** Train on the earlier months and test on the latest ones.

q: A data set has 10 photos of each of 200 people. You split the photos at random. What is the problem?
answer: Photos of the same person land in **both parts**. The model can recognize the face. Split by person.

q: Why is a test set of 10 cases of little use?
answer: One case more or less changes the score by 10 points. The result is **mostly luck**.

q: 78% of 200 test cases are right. Give a rough 95% interval for the true rate. Use a standard error of 0.029.
answer: 0.78 ± 2 × 0.029: **about 72% to 84%**.

q: A team reports the test score of its final model, after choosing among 40 models with the validation set. Is the test score fair?
answer: **Yes**, if the test set was not used for anything before that.
:::
