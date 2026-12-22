---
id: stat-chisq
title: The chi-square test
prereqs: [stat-signif, stat-independent]
big: "Work out the counts you would expect if nothing were going on. Then measure how far the real counts are from them."
recap: "χ² = Σ (observed − expected)² ÷ expected. For a two-way table, expected = row total × column total ÷ grand total. A large {{chi-square|χ²}} means that the counts do not fit H₀. Every expected count should be at least 5."
check:
  q: A table has row totals of 100 and 100, column totals of 60 and 140, and a grand total of 200. What is the expected count in the first row and first column, if the two variables are independent?
  options: ["60", "50", "100", "30"]
  answer: 3
  why: 100 × 60 ÷ 200 = 30. If the row makes no difference, the 60 in the first column split evenly between two rows of equal size.
---

## When the data is counts

You cannot average "red, blue, blue, green". You can only count. So the question becomes: **do these counts look like what I would expect?**

A die is rolled 120 times. A fair die should give about 20 of each number. You get 25, 17, 15, 23, 24 and 16. Is that just luck?

Some are above 20 and some are below. You need one number for the total misfit. That is {{chi-square|chi-square}}, written χ². Say "kai square".

$$\chi^2 = \sum \frac{(\text{observed} - \text{expected})^2}{\text{expected}}$$

- **Square** the gap, so that positive and negative gaps do not cancel.
- **Divide by the expected count**, because a gap of 5 is a lot if you expected 10 and nothing if you expected 1,000.
- **Add** over all the categories.

For the die: (25 + 9 + 25 + 9 + 16 + 16) ÷ 20 = 100 ÷ 20 = 5.

## Is 5 a lot?

It depends on how many categories there are. With 6 categories there are 6 − 1 = 5 degrees of freedom, because the last count is fixed once you know the total.

| Degrees of freedom | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Bar for α = 0.05 | 3.84 | 5.99 | 7.81 | 9.49 | 11.07 |

5 is well below 11.07. The die looks fine.

Chi-square can only be zero or positive. So only *large* values count against H₀.

## Are two things connected?

The most common use is a two-way table. H₀: the two variables are [[stat-independent|independent]].

**What to expect.** If they are independent, every row should have the same mix as the total. This gives:

**expected = row total × column total ÷ grand total**

**Degrees of freedom:** (rows − 1) × (columns − 1). For a 2 × 2 table, that is 1.

## Use it properly

- Use **counts**, never percents or averages.
- Each person is in **one box only**.
- Every expected count should be **at least 5**.
- It tells you *that* there is a connection. It does not say how strong it is or what causes it. Look at the percents.

:::example
title: An email is sent in two versions, 100 of each, chosen at random. Version A gets 45 clicks and version B gets 30. Does the version matter? Use α = 0.05.

1. H₀: clicking is independent of the version.
   why: "The version makes no difference" is the null.
   uses: [stat-independent]

2. Totals: 75 clicks and 125 without a click, out of 200.
   why: You need the totals to find the expected counts.
   uses: []

3. Expected clicks for each version: 100 × 75 ÷ 200 = 37.5. Expected without: 62.5.
   why: If the version makes no difference, both should have the same mix.
   uses: [stat-independent]

4. χ² = 7.5² ÷ 37.5 + 7.5² ÷ 37.5 + 7.5² ÷ 62.5 + 7.5² ÷ 62.5 = 1.5 + 1.5 + 0.9 + 0.9 = 4.8.
   why: All four gaps are 7.5. Divide each square by its own expected count.
   uses: []

5. With 1 degree of freedom, the bar is 3.84. 4.8 is larger, so **reject H₀**. (p ≈ 0.028)
   why: The misfit is more than luck usually gives.
   uses: [stat-signif]

6. A got 45% and B got 30%.
   why: The test says "different". The percents say how different.
   uses: []
:::

:::practice
q: A coin gives 44 heads and 56 tails. Find χ². Is the coin unfair at α = 0.05?
answer: Expected: 50 and 50. χ² = 36 ÷ 50 + 36 ÷ 50 = **1.44**. The bar is 3.84, so **there is no clear evidence**.
:::

:::problems
q: Observed 30, expected 20. What does this category add to χ²?
answer: 10² ÷ 20 = **5**.

q: A test has 4 categories. How many degrees of freedom are there?
answer: **3**.

q: A table has 3 rows and 4 columns. How many degrees of freedom?
answer: 2 × 3 = **6**.

q: Can χ² be −2?
answer: **No**. It is a sum of squares divided by positive numbers.

q: A row total is 80, a column total is 50, and the grand total is 200. Find the expected count.
answer: 80 × 50 ÷ 200 = **20**.

q: 60 people choose one of 3 drinks: 28, 17 and 15. Test whether all are equally popular.
answer: Expected: 20 each. χ² = 64 ÷ 20 + 9 ÷ 20 + 25 ÷ 20 = 98 ÷ 20 = **4.9**. The bar for 2 degrees of freedom is 5.99, so **no clear evidence**.

q: In a table, 30 of 50 men and 20 of 50 women choose option 1. Find χ².
answer: Expected: 25 in all four boxes. Each gap is 5, so 4 × 25 ÷ 25 = **4**. The bar is 3.84, so it is **just significant**.

q: Why is it wrong to put percentages in the formula?
answer: The formula needs to know **how much data** there is. 60% of 10 people and 60% of 10,000 are very different evidence.

q: One group of 100 has 60 "yes" and 40 "no". Another group of 200 has 90 and 110. Find the expected number of "yes" for the first group, and χ².
answer: Total yes: 150 of 300. Expected: 50 for the first group and 100 for the second. All gaps are 10. χ² = 2 × 100 ÷ 50 + 2 × 100 ÷ 100 = 4 + 2 = **6**. Significant.

q: A survey of 100,000 people finds a significant link between shoe color and favorite season. Is it important?
answer: **Not necessarily**. With so many people, a tiny connection is significant. Compare the percents.
:::
