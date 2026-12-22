---
id: stat-confusion
title: Grading yes-or-no predictions
prereqs: [stat-logistic, stat-holdout, stat-baserate]
big: ""95% accurate" can mean that the model never finds a single case."
recap: "A {{confusion|confusion matrix}} counts right yeses, false alarms, misses and right noes. {{precision|Precision}} = right yeses ÷ all predicted yeses. {{recall|Recall}} = right yeses ÷ all real yeses. A lower cutoff raises recall and usually lowers precision. Choose it by what each mistake costs."
check:
  q: 1% of payments are fraud. A model says "not fraud" every time. What are its accuracy and its recall?
  options: ["99% and 99%", "1% and 100%", "99% and 0%", "50% and 50%"]
  answer: 2
  why: It is right on the 99% that are honest. It finds none of the frauds, so its recall is 0%. High accuracy means little when one answer is rare.
---

## The laziest model in the world

1% of payments are fraud. Here is a model: always say "honest". It is **99% accurate**. It is also completely useless.

So accuracy, the share of predictions that are right, hides what matters. You need to know *which kind* of mistakes the model makes.

## Four boxes

Test the model on 1,000 payments it has not seen. (Made-up numbers.)

| | Really fraud | Really honest | Total |
|---|---|---|---|
| **Model says fraud** | 40 | 60 | 100 |
| **Model says honest** | 10 | 890 | 900 |
| **Total** | 50 | 950 | 1,000 |

This table is called a {{confusion|confusion matrix}}.

- **Right yes** (true positive): 40
- **False alarm** (false positive): 60
- **Miss** (false negative): 10
- **Right no** (true negative): 890

## Two questions, two numbers

- {{precision|Precision}}: *when it says yes, how often is it right?* 40 ÷ 100 = 40%. Look along the row.
- {{recall|Recall}}: *of the real cases, how many does it find?* 40 ÷ 50 = 80%. Look down the column. In medicine this is called sensitivity.

The accuracy is (40 + 890) ÷ 1,000 = 93%. That is *lower* than the 95% of the lazy model that always says "honest". But this one finds 80% of the fraud, and the lazy one finds none.

**Always compare with the lazy model.**

## The cutoff is your choice

The model gives a chance. *You* decide from which chance on you say yes.

:::widget scurve
mode: cutoff
caption: Each dot is a case. Green really is a yes, and orange really is a no. Move the cutoff. Catching more of the green ones brings in more orange ones.
:::

- **Lower cutoff:** you say yes more often. Recall goes up. Precision usually goes down.
- **Higher cutoff:** fewer false alarms, more misses.

There is no cutoff that is right for everyone. **It depends on what each mistake costs.**

| Situation | What hurts more | So prefer |
|---|---|---|
| First test for cancer | A miss | High recall |
| Spam filter | A good email thrown away | High precision |
| Fraud alert that only sends a text | A miss | High recall |

## One number, if you must

{{f1|F1}} combines the two:

F1 = 2 × precision × recall ÷ (precision + recall)

It is high only if *both* are high. For the table: 2 × 0.40 × 0.80 ÷ 1.20 ≈ 0.53. Use it to compare models, but it treats both mistakes as equally bad. Often they are not.

## You have come full circle

This page uses nearly everything: tables and percents from the start of the course, conditional probability, base rates, false alarms and misses, models, and honest testing. The hard part was never the formulas. It is asking **"a percent of what?"** and **"compared with what?"** every single time.

:::example
title: A model predicts which of 500 machines will fail this month. 20 really fail. The model flags 30, and 16 of those really fail. Fill in the table and judge the model.

1. Right yeses: 16. False alarms: 30 − 16 = 14.
   why: Of the 30 flagged, 16 really fail.
   uses: [stat-baserate]

2. Misses: 20 − 16 = 4. Right noes: 500 − 16 − 14 − 4 = 466.
   why: 20 fail in all, and the four boxes must add to 500.
   uses: [stat-baserate]

3. Precision: 16 ÷ 30 ≈ 53%. Recall: 16 ÷ 20 = 80%.
   why: One looks at what was flagged, and the other at what really fails.
   uses: []

4. Accuracy: (16 + 466) ÷ 500 = 96.4%. "Never fails" would get 480 ÷ 500 = 96%.
   why: Accuracy hardly shows the difference between a useful model and a useless one.
   uses: [stat-baserate]

5. If a check costs 100 dollars and a breakdown 5,000, then 30 checks cost 3,000 and save up to 16 × 5,000 = 80,000. **Use it.** Even a lower cutoff may pay off.
   why: Judge by the costs of the two mistakes, not by accuracy.
   uses: []
:::

:::practice
q: A model has 30 right yeses, 10 false alarms and 20 misses. Find its precision and recall.
answer: Precision: 30 ÷ 40 = **75%**. Recall: 30 ÷ 50 = **60%**.
:::

:::problems
q: What is a "miss" in this table?
answer: A **real yes that the model called no**. Also called a false negative.

q: A model flags 50 emails, and 45 are spam. Find its precision.
answer: 45 ÷ 50 = **90%**.

q: There were 90 spam emails in all. Find its recall.
answer: 45 ÷ 90 = **50%**.

q: You lower the cutoff from 0.5 to 0.3. What happens to recall?
answer: It goes **up or stays the same**.

q: 3% of patients have a disease. What accuracy does "nobody has it" get?
answer: **97%**.

q: A model says yes to everyone. What is its recall? What is its precision if 10% are really yes?
answer: Recall **100%**, precision **10%**.

q: Right yeses 80, false alarms 20, misses 20, right noes 880. Find accuracy, precision and recall.
answer: Accuracy: 960 ÷ 1,000 = **96%**. Precision: 80 ÷ 100 = **80%**. Recall: 80 ÷ 100 = **80%**.

q: Model A has precision 0.9 and recall 0.3. Model B has 0.6 and 0.6. Find both F1 scores.
answer: A: 2 × 0.27 ÷ 1.2 = **0.45**. B: 2 × 0.36 ÷ 1.2 = **0.60**.

q: A model is tested on data that is half fraud and has a precision of 90%. In real life, fraud is 1 in 1,000. What will happen to its precision?
answer: It will be **far lower**. There are many more honest payments that can cause false alarms. It is the base rate again.

q: A search dog finds missing people. A false alarm costs an hour of digging, and a miss costs a life. Do you want high precision or high recall?
answer: **High recall.** Accept many false alarms.
:::
