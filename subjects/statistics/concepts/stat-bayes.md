---
id: stat-bayes
title: Bayes' rule
prereqs: [stat-multiply, stat-addrule]
big: You know how often the clue follows the cause. Bayes' rule tells you how likely the cause is, once you see the clue.
recap: "{{bayes|Bayes' rule}} turns P(clue | cause) into P(cause | clue). Find every path that leads to the clue. Your answer is the path you care about, divided by all of those paths."
check:
  q: 40% of email is spam. The word "free" appears in 50% of spam and in 5% of other email. An email says "free". How likely is it to be spam?
  options: ["50%", "About 87%", "40%", "20%"]
  answer: 1
  why: Spam and "free" is 0.40 × 0.50 = 0.20. Other and "free" is 0.60 × 0.05 = 0.03. So 0.20 ÷ 0.23 is about 0.87. The 50% answers the opposite question, how often spam says "free".
---

## Working backward

You know that half of all spam contains the word "free". But that is not what you want to know. You have an email that says "free", and you want to know whether it is spam.

One is P(free | spam). The other is P(spam | free). They are different, and you can get from one to the other by counting.

## Count 1,000 emails

Suppose 40% of your email is spam. "Free" appears in 50% of spam and in 5% of other email.

| | Says "free" | Does not | Total |
|---|---|---|---|
| **Spam** | 200 | 200 | 400 |
| **Not spam** | 30 | 570 | 600 |
| **Total** | 230 | 770 | 1,000 |

Now look only at emails that say "free". There are 230, and 200 are spam.

P(spam | free) = 200 ÷ 230 ≈ 0.87.

That is all there is to {{bayes|Bayes' rule}}. **Take the path you care about and divide by all the paths that end at the same clue.**

## As a formula

$$P(A \mid B) = \frac{P(A)\,P(B \mid A)}{P(A)\,P(B \mid A) + P(\text{not } A)\,P(B \mid \text{not } A)}$$

The top is one path of a tree. The bottom is every path that leads to B, added together. With numbers: 0.40 × 0.50 = 0.20 on top, and 0.20 + 0.60 × 0.05 = 0.23 on the bottom.

## Three words worth knowing

- The {{prior|prior}} is what you believed before the clue: 40% spam.
- The {{posterior|posterior}} is what you believe after it: 87% spam.
- A clue is **strong** when it is common under one story and rare under the other. "Free" is 10 times as common in spam. A word like "the" is just as common in both, so it tells you nothing.

You can go on. If a second, independent clue arrives, use 87% as your new starting point.

:::example
title: A factory's machine 1 makes 70% of the parts, and 2% of them are faulty. Machine 2 makes 30%, and 5% of those are faulty. You find a faulty part. How likely is it that machine 2 made it?

1. Machine 2 and faulty: 0.30 × 0.05 = 0.015.
   why: Multiply along the path you care about.
   uses: [stat-multiply]

2. Machine 1 and faulty: 0.70 × 0.02 = 0.014.
   why: This is the only other way to get a faulty part.
   uses: [stat-multiply]

3. All faulty parts: 0.015 + 0.014 = 0.029.
   why: A part comes from one machine only, so add the paths.
   uses: [stat-addrule]

4. 0.015 ÷ 0.029 ≈ 0.517, or **about 52%**.
   why: Of all the faulty parts, this is the share that came from machine 2.
   uses: []

5. Before you looked, the chance was 30%. The fault raised it to 52%.
   why: Machine 2 makes faulty parts more often, so a fault points toward it. But machine 1 makes so many parts that it is still almost even.
   uses: []
:::

:::practice
q: 10% of drivers are new. New drivers have an accident in a year with chance 0.20, others with chance 0.05. (Made-up numbers.) Someone had an accident. How likely is it that they are new?
answer: New: 0.10 × 0.20 = 0.020. Others: 0.90 × 0.05 = 0.045. 0.020 ÷ 0.065 ≈ **0.31**.
:::

:::problems
q: You know that P(wet grass | rain) = 0.95. A friend says, "The grass is wet, so there is a 95% chance that it rained." What is wrong?
answer: The friend **flipped the question**. They want P(rain | wet grass). A sprinkler also makes grass wet.

q: Of 100 emails that say "winner", 90 are spam. What is P(spam | winner)?
answer: 90 ÷ 100 = **0.90**.

q: The path to "A and B" is 0.12. The path to "not A and B" is 0.04. Find P(A | B).
answer: 0.12 ÷ (0.12 + 0.04) = 0.12 ÷ 0.16 = **0.75**.

q: 1,000 students: 300 play a sport. 60% of those sleep well, and 40% of the others do. A student sleeps well. What is the chance that they play a sport?
answer: Sport: 0.60 × 300 = 180. Others: 0.40 × 700 = 280. 180 ÷ 460 ≈ **0.39**.

q: Two boxes. Box A has 3 gold coins and 1 silver. Box B has 1 gold and 3 silver. You pick a box at random and draw a gold coin. How likely is it that you picked box A?
answer: A: 0.5 × 0.75 = 0.375. B: 0.5 × 0.25 = 0.125. 0.375 ÷ 0.5 = **0.75**.

q: Half the people in a room are doctors. A clue is equally common among doctors and others. You see the clue. What is the new chance that the person is a doctor?
answer: Still **0.5**. A clue that is equally common in both groups tells you nothing.

q: 5% of parcels are damaged. A scanner flags 80% of the damaged ones and 10% of the good ones. A parcel is flagged. How likely is it that it is damaged?
answer: 0.05 × 0.80 = 0.04. 0.95 × 0.10 = 0.095. 0.04 ÷ 0.135 ≈ **0.30**.

q: For the same scanner, a parcel is *not* flagged. How likely is it that it is damaged?
answer: Missed: 0.05 × 0.20 = 0.01. Good and not flagged: 0.95 × 0.90 = 0.855. 0.01 ÷ 0.865 ≈ **0.012**, or about 1%.

q: You think there is a 20% chance that your friend is home. The lights are on. They are on 90% of the time when your friend is home and 30% of the time otherwise. What do you believe now?
answer: 0.20 × 0.90 = 0.18. 0.80 × 0.30 = 0.24. 0.18 ÷ 0.42 ≈ **0.43**.

q: Then you see your friend's car. It is there 95% of the time when they are home and 19% otherwise. Assume the clues are independent once you know whether they are home. Update again from 0.43.
answer: 0.43 × 0.95 = 0.4085. 0.57 × 0.19 = 0.1083. 0.4085 ÷ 0.5168 ≈ **0.79**.
:::
