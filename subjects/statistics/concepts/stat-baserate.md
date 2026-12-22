---
id: stat-baserate
title: Base rates and false alarms
prereqs: [stat-bayes]
big: When something is rare, even a good test finds mostly false alarms.
recap: "The {{base-rate|base rate}} is how common something is before you test. If it is low, the few false alarms among many healthy people can outnumber the true cases. So a positive result is a reason to test again, not proof."
check:
  q: A disease is very rare. A test for it is right 95% of the time. You test positive. What is true?
  options: ["You have it with 95% certainty", "You may still probably not have it", "The test is useless", "You certainly have it"]
  answer: 1
  why: Most people tested are healthy, and 5% of a very large group can be more than 95% of a tiny group. The test is not useless. It raised your chance a lot, from a very low start.
---

## Test 1,000 people

A disease affects 2% of people. A test catches 90% of the people who have it. It also gives a false alarm to 5% of healthy people. (Made-up numbers, but typical.)

You test positive. How worried should you be? Many people say about 90%. Count instead.

- 20 of the 1,000 have it. The test catches 0.90 × 20 = 18 of them.
- 980 do not. The test wrongly flags 0.05 × 980 = 49 of them.
- Positive tests: 18 + 49 = 67. Truly ill: 18.

18 ÷ 67 ≈ 0.27. **About one positive in four is real.**

:::widget baserate
catch: 0.9
false: 0.05
caption: Each square is a person. Green: ill and caught. Tan: ill and missed. Orange: a false alarm. Make the disease more common and watch what a positive result is worth. The test itself never changes.
:::

## Where the false alarms come from

The test is good. But there are 980 healthy people and only 20 ill ones. A small share of a huge group beats a large share of a tiny one.

How common something is before you test is its {{base-rate|base rate}}. Forgetting it is called the **base rate fallacy**.

## The words doctors use

- {{sensitivity|Sensitivity}}: the share of ill people that the test catches. Here, 90%.
- {{specificity|Specificity}}: the share of healthy people that it clears. Here, 95%.
- The chance that a *positive* result is right, here 27%, is what the patient wants to know. It depends on the base rate, so it is not printed on the box.

## Is the test worthless, then?

Not at all.

- A positive moved you from 2% to 27%. That is a real change.
- A negative is very reassuring. Of 933 negatives, only 2 are ill. That is about 0.2%.
- You can **test again**. Start from 27% and use a different test, and a second positive makes it very likely.

It is the same story for fraud alerts, airport scanners and plagiarism checkers. Before you trust an alarm, ask: **how many innocent cases pass through for each guilty one?**

:::example
title: A bank's system flags 98% of stolen-card payments. It also flags 1% of honest ones. 1 payment in 1,000 is stolen. (Made-up numbers.) A payment is flagged. How likely is it to be stolen?

1. Take 100,000 payments. Stolen: 100. Honest: 99,900.
   why: Use a round number that is big enough to avoid fractions.
   uses: []

2. Flagged and stolen: 0.98 × 100 = 98.
   why: The system catches almost all of them.
   uses: [stat-bayes]

3. Flagged and honest: 0.01 × 99,900 = 999.
   why: One percent sounds small, but the group is huge.
   uses: [stat-bayes]

4. 98 ÷ (98 + 999) = 98 ÷ 1,097 ≈ 0.089, or **about 9%**.
   why: Divide the true alarms by all the alarms.
   uses: [stat-bayes]

5. So for every stolen card caught, about 10 honest customers get a call.
   why: 999 ÷ 98 is about 10. Whether that is worth it is a choice, not a calculation.
   uses: []
:::

:::practice
q: Use the 2% disease and its test, but now test only people with clear symptoms. In this group, 40% have the disease. What is a positive result worth?
answer: Of 1,000: 400 ill, and 360 are caught. 600 healthy, and 30 are flagged. 360 ÷ 390 ≈ **0.92**. It is the same test with a different base rate.
:::

:::problems
q: A test catches 45 of 50 ill people. What is its sensitivity?
answer: 45 ÷ 50 = **90%**.

q: A test clears 970 of 1,000 healthy people. What is its specificity, and what share get a false alarm?
answer: 970 ÷ 1,000 = **97%**, and **3%** get a false alarm.

q: Among 200 positives, 50 are truly ill. How much is a positive result worth?
answer: 50 ÷ 200 = **25%**.

q: Which has more false alarms: 5% of 10,000 healthy people or 20% of 1,000?
answer: 0.05 × 10,000 = 500, and 0.20 × 1,000 = 200. **The first.** The size of the group matters as much as the percent.

q: 1% of 10,000 people have a condition. A test catches 95% and flags 2% of the healthy. How many positives are there, and how many are real?
answer: Real: 0.95 × 100 = 95. False: 0.02 × 9,900 = 198. There are **293 positives, and 95 are real**.

q: What is a positive worth in that problem?
answer: 95 ÷ 293 ≈ **0.32**.

q: In that problem, how many ill people are missed, and what share of the negatives is that?
answer: 100 − 95 = 5 are missed. Healthy and cleared: 9,900 − 198 = 9,702. 5 ÷ 9,707 ≈ 0.0005, or **about 1 in 1,900**.

q: Why might it be unwise to test everyone in a country for a very rare disease?
answer: Almost all the positives would be **false alarms**. Many healthy people would face worry and further tests, some of which carry risks.

q: A teacher's tool flags 5% of honest essays as cheating. A teacher grades 400 honest essays. How many honest students are accused?
answer: 0.05 × 400 = **20**. A flag alone is not proof.

q: You test positive on the 2% disease. A second, independent test also catches 90% and flags 5%. It is positive too. Start from 0.27. What is the chance now?
answer: 0.27 × 0.90 = 0.243. 0.73 × 0.05 = 0.0365. 0.243 ÷ 0.2795 ≈ **0.87**.
:::
