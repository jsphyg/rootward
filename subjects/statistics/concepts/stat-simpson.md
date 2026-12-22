---
id: stat-simpson
title: Simpson's paradox
prereqs: [stat-twoway, stat-weighted, stat-cause]
big: A pattern can be true in every group and still flip when you add the groups together.
recap: In {{simpson|Simpson's paradox}}, one side wins inside every group but loses overall. It happens when the two sides have very different mixes of easy and hard cases. Compare within groups before you trust a total.
check:
  q: Doctor A does better than Doctor B on easy cases and on hard cases, but worse overall. How can that be?
  options: ["Someone made an arithmetic error", "Doctor B is really better at both", "Doctor A takes many more of the hard cases", "It is impossible"]
  answer: 2
  why: An overall rate is a weighted average. If most of A's cases are hard ones, the low rate for hard cases gets most of the weight and pulls A's total down.
---

## Which treatment is better?

A study published in 1986 compared two treatments for kidney stones. Each was used on 350 patients.

| | Worked | Out of | Rate |
|---|---|---|---|
| Open surgery | 273 | 350 | 78% |
| Newer method | 289 | 350 | 83% |

The newer method looks better. Now split the patients by the size of the stone.

| | Small stones | Large stones |
|---|---|---|
| Open surgery | 81 of 87, or 93% | 192 of 263, or 73% |
| Newer method | 234 of 270, or 87% | 55 of 80, or 69% |

Open surgery did better on small stones. It did better on large stones too. Yet it did worse overall. Nothing is wrong with the arithmetic.^[n_kidney]

This is {{simpson|Simpson's paradox}}: a pattern that holds in every group reverses when the groups are combined.

## How it happens

Look at who got what. Open surgery was mostly used on large stones, 263 of 350. Those are harder to treat. The newer method was mostly used on small ones, 270 of 350.

An overall rate is a weighted average. The weights are the shares of small and large stones.

- Open surgery: 87 ÷ 350 ≈ 25% small and 75% large. Most of the weight falls on its lower rate.
- Newer method: 270 ÷ 350 ≈ 77% small and 23% large. Most of the weight falls on its higher rate.

So the totals compare two different mixes of patients. The size of the stone is a {{confounder|confounder}}. It affects which treatment is chosen and also how well things turn out.

## Which number should you believe?

Here, believe the split table. A patient has a stone of one size, and for that size, open surgery did better.

But splitting is not always right. Suppose the groups were made by something that the treatment itself *changes*, such as blood pressure afterward. Then splitting would hide part of what the treatment does. Ask how the groups came about, and whether they were there before the treatment.

## How to guard against it

1. When you see one overall rate, ask what groups are mixed inside it.
2. Check whether the two sides have the same mix.
3. If not, compare group by group.

:::example
title: Two airlines fly to a sunny city and a foggy city. Airline X is on time for 95 of 100 sunny flights and 720 of 900 foggy ones. Airline Y is on time for 810 of 900 sunny flights and 70 of 100 foggy ones. Which is more reliable?

1. Overall, X: 95 + 720 = 815 of 1,000, or 81.5%. Y: 810 + 70 = 880 of 1,000, or 88%.
   why: Add the flights and divide. Y looks better.
   uses: [stat-twoway]

2. Sunny city: X is 95 ÷ 100 = 95%. Y is 810 ÷ 900 = 90%.
   why: Compare within one city. X is better.
   uses: [stat-twoway]

3. Foggy city: X is 720 ÷ 900 = 80%. Y is 70 ÷ 100 = 70%.
   why: X is better here too.
   uses: [stat-twoway]

4. X flies 90% of its flights to the foggy city. Y flies only 10% there.
   why: Fog delays everyone. X's total carries much more of it.
   uses: [stat-weighted]

5. **Airline X is more reliable** on either route. The totals only show that Y flies easier routes.
   why: The city is a confounder.
   uses: [stat-cause]
:::

:::practice
q: Hitter A bats 0.300 against left-handed pitchers and 0.250 against right-handed ones. Hitter B bats 0.290 and 0.240. Can B still have the higher average for the season?
answer: **Yes**. If B faces mostly left-handed pitchers and A faces mostly right-handed ones, B's average sits near 0.290 and A's near 0.250.
:::

:::problems
q: What kind of average is an overall success rate made from several groups?
answer: A **weighted average**, with the size of each group as its weight.

q: School A passes 90% of 10 honors students and 60% of 90 others. What is its overall rate?
answer: 0.9 × 10 + 0.6 × 90 = 9 + 54 = 63 of 100, or **63%**.

q: School B passes 85% of 80 honors students and 55% of 20 others. What is its overall rate?
answer: 0.85 × 80 + 0.55 × 20 = 68 + 11 = 79 of 100, or **79%**.

q: Compare Schools A and B. Which does better by each student type, and overall? Why?
answer: A is better in both groups: 90% against 85%, and 60% against 55%. B is better overall because **80% of its students are in honors**, against 10% at A.

q: Two groups have exactly the same mix of easy and hard cases. Can Simpson's paradox happen?
answer: **No**. With equal weights, the side that wins in every group also wins overall.

q: A company pays women more than men in every department, but women earn less on average overall. How?
answer: **More women work in the lower-paying departments**, so those departments get more of the weight in the women's average.

q: Drug P helps 70% of mild cases and 40% of severe ones. Drug Q helps 60% and 30%. Q was given to 90 mild and 10 severe cases, and P to 10 mild and 90 severe. Find each overall rate.
answer: P: 0.7 × 10 + 0.4 × 90 = 43 of 100, or **43%**. Q: 0.6 × 90 + 0.3 × 10 = 57 of 100, or **57%**. P is better for each kind of patient.

q: For Drug P and Drug Q, a doctor has a patient with a severe case. Which should the doctor choose?
answer: For severe cases, P helps 40% and Q helps 30%. **P**.

q: A test score average falls for the whole country, but it rises in every state. Give one possible reason.
answer: **More students now come from states with lower scores**. They add more weight to the lower averages, even though every state improved.
:::
