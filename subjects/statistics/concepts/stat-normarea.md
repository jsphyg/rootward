---
id: stat-normarea
title: Normal probabilities
prereqs: [stat-rule68, stat-complement]
big: Turn the value into a z-score. Then look up the area.
recap: "To find a normal probability: draw the curve, turn the value into z = (x − μ) ÷ σ, and get the area below z from a table, calculator or spreadsheet. For "above", subtract from 1. For "between", subtract the smaller area from the larger."
check:
  q: The area below z = 1.5 is 0.933. What is the area above it?
  options: ["0.933", "0.067", "0.433", "0.134"]
  answer: 1
  why: The whole area is 1, and 1 − 0.933 = 0.067. If you got 0.134, you counted both tails.
---

## What if it is not exactly 1, 2 or 3?

Pizza deliveries take 30 minutes on average with a standard deviation of 4, and they are close to normal. What share take more than 36 minutes?

36 is not 1 or 2 standard deviations away. It is 1.5. So the 68–95–99.7 rule cannot answer it, but the same idea can.

1. **Find z.** (36 − 30) ÷ 4 = 1.5.
2. **Look up the area below z.** For 1.5 it is 0.933.
3. **Answer the question asked.** "More than" is the other side: 1 − 0.933 = 0.067.

About 6.7% of deliveries take more than 36 minutes.

:::widget bell
mode: area
mean: 30
sd: 4
unit: minutes
start: 36
caption: Move the value. The shaded area is the share of deliveries that take less time.
:::

## A small table

Areas **below** z on the standard normal curve:

| z | −2 | −1.5 | −1 | −0.5 | 0 | 0.5 | 1 | 1.5 | 2 | 2.5 |
|---|---|---|---|---|---|---|---|---|---|---|
| Area | 0.023 | 0.067 | 0.159 | 0.309 | 0.500 | 0.691 | 0.841 | 0.933 | 0.977 | 0.994 |

Notice that the area below −1.5 equals the area above 1.5. The curve is symmetric.

In a spreadsheet, NORM.DIST(36, 30, 4, TRUE) gives the area below 36. The word TRUE means "add up everything below".^[n_996]

## Three kinds of question

- **Below** x: read the area directly.
- **Above** x: 1 minus the area below.
- **Between** two values: the area below the larger, minus the area below the smaller.

**Always draw a quick sketch first** and shade what you want. If your sketch shows a small tail and your answer is 0.93, you know that you need the other side.

:::example
title: Using the pizza deliveries (mean 30, standard deviation 4), what share take between 28 and 34 minutes?

1. For 34: z = (34 − 30) ÷ 4 = 1. For 28: z = (28 − 30) ÷ 4 = −0.5.
   why: Each end needs its own z-score.
   uses: [stat-rule68]

2. The areas below are 0.841 and 0.309.
   why: Read them from the table.
   uses: []

3. 0.841 − 0.309 = 0.532, or **about 53%**.
   why: Take everything below 34 and remove everything below 28. What is left is between them.
   uses: [stat-complement]

4. Check with the sketch: it covers the middle and a bit more on the right, so about half is reasonable.
   why: A rough guess catches big mistakes.
   uses: []
:::

:::practice
q: What share of the pizza deliveries take less than 24 minutes?
answer: z = (24 − 30) ÷ 4 = −1.5. The area below is **0.067**, or about 7%.
:::

:::problems
q: Use the table. What is the area below z = −1?
answer: **0.159**.

q: What is the area above z = 2?
answer: 1 − 0.977 = **0.023**.

q: What is the area between z = −1 and z = 1?
answer: 0.841 − 0.159 = **0.682**. This is the 68% of the rule.

q: Scores have mean 500 and standard deviation 100. What share are below 550?
answer: z = 0.5. **0.691**.

q: What share of those scores are above 650?
answer: z = 1.5. 1 − 0.933 = **0.067**.

q: What share are between 400 and 700?
answer: z = −1 and z = 2. 0.977 − 0.159 = **0.818**.

q: Boxes weigh 10 kg on average with a standard deviation of 0.2 kg, normally distributed. A lift trips at 10.5 kg. What share of boxes trip it?
answer: z = 0.5 ÷ 0.2 = 2.5. 1 − 0.994 = **0.006**.

q: A student finds z = 1 for "more than 34 minutes" and answers 0.841. What did they forget?
answer: The table gives the area **below**. More than 34 is 1 − 0.841 = 0.159.

q: You need to catch a train that leaves in 45 minutes. The trip averages 40 minutes with a standard deviation of 5, and is normal. What is the chance that you miss the train?
answer: z = (45 − 40) ÷ 5 = 1. 1 − 0.841 = **0.159**, or about 1 in 6.

q: How much time should you leave so that you miss it only 2.3% of the time?
answer: 2.3% is above z = 2. 40 + 2 × 5 = **50 minutes**.
:::
