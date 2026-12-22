---
id: stat-errors
title: False alarms and misses
prereqs: [stat-signif, stat-conditional]
big: "You can cry wolf when there is no wolf. Or you can sleep while the wolf is there."
recap: "A {{type1|Type I error}} is a false alarm: rejecting H₀ when it is true. Its chance is α. A {{type2|Type II error}} is a miss: failing to reject H₀ when it is false. Its chance is β. With the same data, making one rarer makes the other more common."
check:
  q: A smoke detector stays silent during a real fire. What kind of error is that, if H₀ is "there is no fire"?
  options: ["Type I, a false alarm", "Type II, a miss", "Neither", "Both"]
  answer: 1
  why: H₀ is false, because there is a fire, and the detector failed to reject it. Going off because of burnt toast would be a Type I error.
---

## Four things can happen

The truth has two possibilities, and so does your decision. That makes four boxes.

| | Nothing is going on (H₀ true) | Something is going on (H₀ false) |
|---|---|---|
| **You reject H₀** | False alarm: Type I | Correct |
| **You do not reject H₀** | Correct | Miss: Type II |

- {{type1|Type I error}}: you see something that is not there. Its chance is **α**.
- {{type2|Type II error}}: you miss something that is there. Its chance is **β** (beta).

A smoke detector that shrieks at toast makes a Type I error. One that sleeps through a fire makes a Type II error.

## You cannot see the columns

In real life you know which *row* you are in. You never know which column. So you cannot say "I made an error". You can only choose how often you are willing to make each kind.

## The trade

Make the detector more sensitive, and it catches every fire, but it also goes off at breakfast. Make it less sensitive, and breakfast is quiet, but it may miss a slow fire.

**With the same data, fewer false alarms means more misses.** A lower α protects you from false alarms and lets more real effects slip by.

There is one way to improve both at once: **more or better data**.

## Which is worse?

This is a question about costs, not about math.

- **A first test for a serious disease:** a miss may cost a life. A false alarm means another test. Accept more false alarms.
- **Convicting someone of a crime:** a false alarm puts an innocent person in prison. Demand strong evidence, and accept more misses.
- **An email filter:** a spam message in your inbox is a small nuisance. A job offer in the spam folder is not.

## Be careful with the direction

α is P(reject | nothing is going on). It is **not** P(nothing is going on | you rejected).

Suppose 100 ideas are tested, and only 10 really work. With α = 0.05 and a test that catches 80% of real effects:

- Real ones found: 0.80 × 10 = 8.
- False alarms: 0.05 × 90 = 4.5.

So of about 12.5 "significant" results, 4.5 are false. That is 36%, and not 5%. When few ideas are any good, many "discoveries" are wrong. It is the base rate again.

:::example
title: A factory tests each batch of parts. H₀ says that the batch is good. A bad batch that ships costs 50,000 dollars. A good batch that is thrown away costs 2,000. Describe both errors, and say which α makes sense.

1. Type I: the batch is good, but the test says bad. Cost: 2,000 dollars.
   why: This is a false alarm. H₀ was true and was rejected.
   uses: [stat-signif]

2. Type II: the batch is bad, but the test says good. Cost: 50,000 dollars.
   why: This is a miss. H₀ was false and was kept.
   uses: [stat-signif]

3. A miss costs 25 times as much as a false alarm.
   why: 50,000 ÷ 2,000 = 25.
   uses: []

4. So choose a **larger α**, such as 0.10 or more.
   why: You throw away a few more good batches, and you catch more bad ones. How common bad batches are matters as well.
   uses: [stat-conditional]
:::

:::practice
q: H₀: "This person is not ill." The test comes back positive, but the person is healthy. Which error is it?
answer: H₀ is true and was rejected. **Type I, a false alarm.**
:::

:::problems
q: A guard lets a thief walk past. H₀: "This person is honest." Which error is it?
answer: **Type II**, a miss.

q: A bank blocks your own card while you are on vacation. H₀: "This payment is honest." Which error is it?
answer: **Type I**, a false alarm.

q: α = 0.01. What is the chance of a false alarm if H₀ is true?
answer: **0.01**.

q: You change α from 0.05 to 0.01 and keep the same data. What happens to misses?
answer: They become **more common**.

q: How can you lower both error rates?
answer: **Collect more data**, or measure more precisely.

q: H₀ is really true. Can you make a Type II error?
answer: **No**. A miss needs something to miss.

q: A test finds 90% of real effects. What is β?
answer: 1 − 0.90 = **0.10**.

q: 200 drugs are tested, and 20 of them work. α = 0.05, and the test catches 80% of those that work. How many significant results do you expect, and what share of them is false?
answer: Real: 0.80 × 20 = 16. False: 0.05 × 180 = 9. In total 25, and 9 ÷ 25 = **36%** are false.

q: The same numbers, but now 100 of the 200 drugs work. What share of significant results is false?
answer: Real: 80. False: 0.05 × 100 = 5. 5 ÷ 85 ≈ **6%**. When good ideas are common, a significant result is far more trustworthy.
:::
