---
id: stat-leakage
title: Data leakage
prereqs: [stat-holdout]
big: "If a model looks brilliant, check whether it has seen the answer."
recap: "{{leakage-term|Leakage}} means that the model learned from something it will not have when it is really used. It may be a clue recorded after the fact, test rows mixed into training, or a step that used all the data. For each input, ask: would I know this at the moment of prediction?"
check:
  q: A model predicts which patients have pneumonia. One of its inputs is "was given an antibiotic for pneumonia". It is 98% accurate. What is wrong?
  options: ["98% is too low", "There are too few inputs", "Antibiotics have nothing to do with pneumonia", "That input is known only after the diagnosis"]
  answer: 3
  why: Doctors give the drug after they decide that it is pneumonia. The input carries the answer. For a new patient, the model would not have it.
---

## Too good to be true

A team builds a model to predict which customers will cancel. It is right 99% of the time. They celebrate. Then they use it, and it is no better than guessing.

What happened? One of the inputs was "number of calls to the cancellation desk". Of course the people who called there were about to cancel. But by then it is too late to predict anything.

The model had seen the answer. This is {{leakage-term|data leakage}}.

## Three ways it gets in

**1. A clue from the future.** An input was recorded *after* the thing you want to predict, or because of it. Examples: the length of a hospital stay, to predict whether a patient will be admitted. A "closed on" date, to predict whether an account will close.

**2. Rows in both sets.** The same person, or a copy of the same row, is in training *and* in the test. The model does not predict. It remembers.

**3. A step that saw everything.** You scaled the data, filled in blanks or picked the best variables using *all* the rows, and only then split it. A little information from the test set is now in the training set.

The first is the most common and does the most damage.

## The question to ask

For every input: **would I really know this at the moment I have to predict?**

Imagine the exact moment. It is Monday, 9 AM, and a new customer has just signed up. What is on the screen? Only that may go in.

## Warning signs

- The score is far better than experts manage.
- One input is much more important than all the others.
- The model does well in the test and badly in use.
- Nobody can explain *why* an input should matter.

A famous kind of case: a model that reads X-rays seems to find an illness very well. In fact, it recognizes which hospital's machine made the picture, and one hospital treats sicker patients. It has learned something true about the data and useless for the patient.

## How to prevent it

1. **Split first.** Do everything else after that.
2. Learn every step (scaling, filling in blanks, choosing variables) **from the training data only**, and then apply it to the test data.
3. Write down for each input **when** it becomes known.
4. Remove duplicates, and keep each person in one part.
5. When a result amazes you, **look for the leak before you celebrate**.

:::example
title: A bank predicts at the time of application whether a loan will be repaid. The inputs are income, loan amount, number of late payments on this loan, and credit score. The accuracy is 97%. Find the leak.

1. The moment of prediction is the day of the application.
   why: Fix the moment first. Everything else follows from it.
   uses: [stat-holdout]

2. Income, loan amount and credit score are known on that day.
   why: They are on the form or can be looked up.
   uses: []

3. "Late payments on this loan" is **not** known. The loan does not exist yet.
   why: It is a clue from the future, and very close to the answer itself.
   uses: []

4. Remove it, and fit again. The accuracy falls to, say, 81%.
   why: That is a real score. The bank can use it.
   uses: [stat-holdout]
:::

:::practice
q: You predict before a match who will win. One input is "goals scored in the first half". Is this a leak?
answer: **Yes**. You do not know it before the match. If you wanted to predict *at half time*, it would be fine.
:::

:::problems
q: You predict tomorrow's sales. Is tomorrow's weather *forecast*, made today, allowed?
answer: **Yes**. You have the forecast today.

q: Is tomorrow's *actual* temperature allowed?
answer: **No**. You do not know it yet.

q: You predict exam results in September. Is "final attendance for the year" allowed?
answer: **No**. It is known only at the end of the year.

q: A data set has 300 duplicate rows. You split it at random. What can happen?
answer: Copies land in **both parts**, so the model is tested on rows it already knows. Remove duplicates first.

q: You fill in missing ages with the average age of all the rows, and then split. What is the correct order?
answer: **Split first.** Then use the average of the *training* rows for both parts.

q: A model for predicting car theft uses "date the insurance claim was filed". What is the problem?
answer: A claim is filed **after** the theft. The input gives away the answer.

q: The best input in a model is the customer number. High numbers cancel more often. What might be going on?
answer: Newer customers have higher numbers. So it stands for **how recently they joined**. It may be a real signal, but use the join date and check that it is known in time.

q: A model gets 96% in the test and 58% in real use. Name two possible reasons.
answer: **Leakage** in the test, or **real life has changed** since the data was collected.

q: Your new model beats the experts by a wide margin on the first try. What do you do first?
answer: **Look for a leak.** Check the most important input: when is it recorded?
:::
