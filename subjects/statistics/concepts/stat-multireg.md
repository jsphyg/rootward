---
id: stat-multireg
title: More than one predictor
prereqs: [stat-rsquared, stat-cause]
big: "Each slope answers one question: what if only this changed and the others stood still?"
recap: "{{multiple-reg|Multiple regression}} fits ŷ = a + b₁x₁ + b₂x₂ + ... Each slope is the change in ŷ for one more unit of that x, *with the others held fixed*. It can take a measured confounder into account. It cannot deal with one you did not measure."
check:
  q: "rent = 400 + 1.2 × size − 15 × age (size in square feet, age in years). What does the −15 mean?"
  options: ["Of two apartments of the same size, the one that is a year older costs 15 dollars less", "Old apartments cost 15 dollars less", "Rent falls by 15 dollars every year for every apartment", "Age explains 15% of the rent"]
  answer: 0
  why: The slope compares apartments that are the same in the other variable, size. Leaving that part out is the most common mistake.
---

## One cause is rarely enough

What decides the rent of an apartment? Size, age, floor, distance from the center. A line with one x cannot hold all of that. So use several.

**ŷ = a + b₁x₁ + b₂x₂ + ...**

This is {{multiple-reg|multiple regression}}. The computer still chooses the numbers that give the smallest total of squared misses. The only difference is that there are more of them.

Say the result is: rent = 400 + 1.2 × size − 15 × age. For an apartment of 700 square feet that is 10 years old:

400 + 1.2 × 700 − 15 × 10 = 400 + 840 − 150 = 1,090 dollars.

## What a slope means now

The 1.2 says: compare two apartments **of the same age**. The one that is a square foot larger costs 1.20 dollars more on average.

The words "of the same age" matter. This is called **holding the other variables fixed**, or "controlling for" them.

## Slopes can change, or even flip

Suppose you look only at shoe size and reading score in children aged 5 to 12. The slope is strongly positive. Big feet, good readers!

Now add age. Among children *of the same age*, shoe size hardly matters. Its slope drops to about zero. Age was the confounder, and now it is in the model.

That is the great use of multiple regression. **It lets you compare like with like, without having to find matching pairs.**

## It is not an experiment

You can hold fixed only what you **measured**. If richer families both rent larger apartments and choose better areas, and you did not record the area, it is still mixed in. Random assignment balances everything. Regression balances only what is in the model.

## Two traps

**R² always goes up.** Add any variable, even random numbers, and R² rises a little or stays the same. So a higher R² does not mean a better model. {{adjusted-r2|Adjusted R²}} takes away a small penalty for each variable you add.

**Twins confuse the model.** If two predictors say nearly the same thing, such as height in inches and height in centimeters, the model cannot tell which one deserves the credit. The slopes become wild and uncertain. The *predictions* may still be fine. This is called {{collinear|collinearity}}. Keep one of the two.

:::example
title: "A model for salaries: salary = 30,000 + 2,000 × years of experience + 5,000 × degree. Degree is 1 if the person has one and 0 if not. Explain it, and predict the salary for 6 years with a degree."

1. 30,000 is the prediction for no experience and no degree.
   why: Put 0 in for both.
   uses: [stat-rsquared]

2. Each year goes with 2,000 dollars more, for people with the same degree status.
   why: Hold the other variable fixed.
   uses: []

3. A degree goes with 5,000 dollars more, for people with the same experience.
   why: A yes-or-no variable works as 1 and 0. Its slope is the gap between the two groups.
   uses: []

4. 30,000 + 2,000 × 6 + 5,000 × 1 = 30,000 + 12,000 + 5,000 = **47,000 dollars**.
   why: Put the numbers in.
   uses: []

5. This does not show that a degree *causes* the extra 5,000.
   why: People who get degrees may differ in other ways that are not in the model.
   uses: [stat-cause]
:::

:::practice
q: "score = 40 + 5 × hours + 2 × sleep. Predict the score for 4 hours of study and 7 hours of sleep. What does the 2 mean?"
answer: 40 + 20 + 14 = **74**. For the same study time, each extra hour of sleep goes with **2 more points**.
:::

:::problems
q: "ŷ = 10 + 3x₁ − 2x₂. Find ŷ for x₁ = 5 and x₂ = 4."
answer: 10 + 15 − 8 = **17**.

q: In that model, x₁ goes up by 1 and x₂ stays the same. How does ŷ change?
answer: It goes **up by 3**.

q: And if both go up by 1?
answer: 3 − 2 = **up by 1**.

q: "price = 50,000 + 100 × size + 8,000 × garage, where garage is 1 or 0. How much more is a house with a garage, compared with one of the same size without?"
answer: **8,000 dollars.**

q: You add a column of random numbers to a model. R² goes from 0.700 to 0.703. Is the model better?
answer: **No**. R² never goes down when you add a variable. Adjusted R² would show no gain.

q: Coffee drinkers have more heart disease. After adding smoking to the model, the slope of coffee is about zero. Explain.
answer: **Smoking was a confounder.** Coffee drinkers smoked more. Among people who smoke the same amount, coffee makes little difference in this data.

q: A model has both "age" and "year of birth". What will go wrong?
answer: They carry **the same information**. The model cannot split the credit, so both slopes become unreliable. Drop one.

q: "The model controls for income, age and education, so the effect is causal." Do you agree?
answer: **No**. Something that was not measured could still be behind it. Only random assignment balances everything.

q: "sales = 200 + 4 × ads − 30 × price. The price goes up by 2 and ads go up by 10. What happens to sales?"
answer: 4 × 10 − 30 × 2 = 40 − 60 = **−20**. They fall by 20.
:::
