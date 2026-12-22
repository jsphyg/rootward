---
id: stat-sampdist
title: Sampling distributions
prereqs: [stat-statistic, stat-random, stat-rvspread]
big: "Imagine taking your sample a thousand times. The thousand answers have a shape, a center and a spread."
recap: "The {{sampling-dist|sampling distribution}} of a statistic is the pattern of its values over all possible random samples of the same size. For the mean of a random sample, it is centered on the true mean. Its spread tells you how far off a single sample is likely to be."
check:
  q: What does the sampling distribution of the mean show?
  options: ["How the individuals in one sample vary", "How the individuals in the population vary", "How the average varies from one sample to another", "How large the sample should be"]
  answer: 2
  why: Every point in it is the average of a whole sample, not one person. Mixing up the spread of people with the spread of averages is the most common mistake in statistics.
---

## Imagine doing it again

You took one sample and got one average. Is it a good one? You cannot tell by looking at it.

So imagine this. You put everyone back, take another random sample of the same size, and work out the average again. Then again. A thousand times. Now you have a thousand averages. Make a histogram of them.

That picture is the {{sampling-dist|sampling distribution}} of the mean. It answers the question you care about: **if I take a sample, what might I get?**

## Small enough to list

A bag has three tickets: 1, 2 and 3. The true mean is 2. Draw a ticket, put it back, and draw again. Average the two.

There are 9 equally likely pairs.

| Average | 1 | 1.5 | 2 | 2.5 | 3 |
|---|---|---|---|---|---|
| Pairs | 1,1 | 1,2 and 2,1 | 1,3 and 2,2 and 3,1 | 2,3 and 3,2 | 3,3 |
| Chance | 1/9 | 2/9 | 3/9 | 2/9 | 1/9 |

Look at what happened. The tickets are flat: 1, 2 and 3 are equally likely. But the averages pile up in the middle.

*Why?* To get an average of 3, both tickets must be 3. To get 2, a high one can cancel a low one, and there are more ways to do that.

## Now with a computer

:::widget sampler
shape: flat
n: 2
caption: Each sample is a handful of dice rolls, and each bar counts sample averages. Raise the sample size. The center stays at 3.5, and the pile gets narrower.
:::

Two things to see:

1. **The center does not move.** It sits at the true mean, 3.5. Random samples are too high as often as too low.
2. **The pile gets narrower** as the samples get larger. Averages of 25 rolls rarely stray far from 3.5.

## Three pictures you must keep apart

1. The **population**: how the individuals vary. You usually never see this.
2. Your **sample**: how the individuals you measured vary. It looks roughly like the population.
3. The **sampling distribution**: how the *averages* of samples vary. It is much narrower.

You only ever take one sample. So you never see the third picture in real life. The great trick of statistics is that you can work it out anyway, as the next lesson shows.

:::example
title: For the bag with tickets 1, 2 and 3, find the mean and standard deviation of the sampling distribution for samples of 2. Compare them with single tickets.

1. Mean of the averages: 1 × 1/9 + 1.5 × 2/9 + 2 × 3/9 + 2.5 × 2/9 + 3 × 1/9 = 18/9 = 2.
   why: It is an expected value, with the chances as weights.
   uses: [stat-rvspread]

2. That is the true mean of the tickets.
   why: Random samples aim at the right place.
   uses: [stat-random]

3. Variance of the averages: 1 × 1/9 + 0.25 × 2/9 + 0 × 3/9 + 0.25 × 2/9 + 1 × 1/9 = 3/9 ≈ 0.333.
   why: Weight each squared distance from 2 by its chance.
   uses: [stat-rvspread]

4. Standard deviation: √0.333 = **0.58**.
   why: Take the root to get back to ticket units.
   uses: [stat-rvspread]

5. For single tickets: (1 + 0 + 1) ÷ 3 ≈ 0.667, and √0.667 = **0.82**.
   why: The averages vary less than the tickets do. That is the point of averaging.
   uses: [stat-rvspread]
:::

:::practice
q: Class A has 5 students and class B has 100. You take the average test score of each. Over many years, which class average jumps around more?
answer: **Class A's**. Averages of few students vary more.
:::

:::problems
q: In a sampling distribution of the mean, what does one dot stand for?
answer: **The average of one whole sample.**

q: The true mean is 40. You take thousands of random samples of 30. What is the average of all those sample averages, roughly?
answer: **About 40.**

q: Samples of 10 or samples of 200: which has the narrower sampling distribution?
answer: **Samples of 200.**

q: A bag has tickets 0 and 10. You draw 2 with replacement and average them. List the averages and their chances.
answer: 0 with **1/4**, 5 with **2/4**, 10 with **1/4**.

q: What is the mean of that sampling distribution, and what is the mean of the tickets?
answer: 0 × 1/4 + 5 × 2/4 + 10 × 1/4 = **5**. The tickets also average **5**.

q: A friend says, "People's heights range from 150 to 200 cm, so the average of my sample could be anywhere from 150 to 200." What is wrong?
answer: That is the range for **single people**. Averages of a sample vary much less, because tall and short people cancel.

q: A sample comes from the first 50 people to enter a gym. Is its average centered on the city's true average?
answer: **Not necessarily**. The center lands on the true mean only for random samples.

q: You have one sample of 40 people. Can you draw its sampling distribution from the data alone, as a histogram of the 40 values?
answer: **No**. That histogram shows how the 40 people vary. The sampling distribution shows how averages of 40 vary.
:::
