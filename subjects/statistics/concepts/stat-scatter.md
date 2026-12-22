---
id: stat-scatter
title: Scatterplots
prereqs: [stat-types, algebra:alg-axes]
big: Draw one dot for each case, placed by its two measurements, and see how they move together.
recap: A {{scatterplot|scatterplot}} has one dot per case. The across position is one measurement and the up position is the other. Describe it by direction (up or down), form (straight or curved), strength (tight or loose), and anything unusual.
check:
  q: In a scatterplot of car age against price, the dots go down to the right. What does that say?
  options: ["Older cars tend to cost more", "Every older car is cheaper than every newer one", "Older cars tend to cost less", "Age and price are unrelated"]
  answer: 2
  why: Moving right means older, and the dots get lower, which means cheaper. It is a tendency. A single old car can still cost more than a newer one.
---

## One dot, two facts

Five students report how long they studied and what they scored.

| Hours | Score |
|---|---|
| 1 | 52 |
| 2 | 60 |
| 3 | 61 |
| 4 | 70 |
| 5 | 77 |

Each student has two measurements. So each student is one point: go across to the hours, then up to the score.

:::widget scatter
x: 1, 2, 3, 4, 5
y: 52, 60, 61, 70, 77
xname: Hours studied
yname: Score
mode: plain
caption: One dot per student. The dots climb from left to right, so more hours go with higher scores.
:::

This is a {{scatterplot|scatterplot}}. Do not join the dots. They are separate people, not one thing changing over time.

## Which goes across?

If one variable might explain the other, put it across the bottom. It is called the {{explanatory|explanatory variable}}. The one you want to explain goes up the side, and is called the {{response|response variable}}. Hours might help explain scores, so hours go across.

If neither explains the other, either way is fine.

## Four things to describe

1. **Direction.** Going up to the right is **positive**: both rise together. Going down is **negative**: one rises as the other falls.
2. **Form.** Do the dots follow a straight line, a curve, or no pattern?
3. **Strength.** Are they tight around the pattern or loosely scattered?
4. **Unusual points.** Is any dot far from the pattern the others make?

A good description uses all four, in words about the real thing. "There is a strong, straight, positive pattern: students who studied longer scored higher."

## An outlier can hide in plain sight

A point can be ordinary in each measurement and still be odd as a pair. A person 6 feet 2 inches tall is not unusual. Neither is a person who weighs 115 pounds. A person who is both stands far from the cloud. Only a scatterplot shows it.

:::example
title: Six used cars have ages 1, 2, 4, 5, 7 and 9 years and prices 24, 21, 17, 15, 26 and 6 thousand dollars. Describe the scatterplot.

1. Age goes across and price goes up.
   why: Age may help explain price.
   uses: [algebra:alg-axes]

2. **Direction:** negative.
   why: The prices 24, 21, 17, 15 and 6 fall as age rises.
   uses: []

3. **Form and strength:** close to a straight line, and strong, for five of the six cars.
   why: Those five dots drop steadily, by about 2 thousand dollars a year.
   uses: []

4. **Unusual point:** the 7-year-old car at 26 thousand.
   why: The pattern suggests about 10 or 11 thousand at that age.
   uses: []

5. Next step: look at that car. It might be a rare model or a typing error.
   why: An unusual point is a question to follow up.
   uses: [stat-types]
:::

:::practice
q: As outside temperature goes up, a home's heating bill goes down. The dots lie close to a line. Describe the scatterplot.
answer: **Negative direction, straight form, strong**. Warmer months go with lower heating bills.
:::

:::problems
q: How many dots are in a scatterplot of 30 people's heights and shoe sizes?
answer: One per person: **30**.

q: Point (4, 70) is on a plot of hours against score. What does it say?
answer: One student studied **4 hours and scored 70**.

q: You plot rainfall and crop size. Which goes across the bottom?
answer: **Rainfall**. It may help explain the size of the crop.

q: The dots go up to the right but are widely scattered. Describe the direction and strength.
answer: **Positive and weak**.

q: The dots make an upside-down U. Is it right to call the pattern positive?
answer: **No**. It rises, then falls. Say that the form is **curved**, and describe both parts.

q: Would you expect a positive, negative or no pattern between a person's height and the last digit of their phone number?
answer: **No pattern**. Neither one has anything to do with the other.

q: Can you make a scatterplot of eye color against height?
answer: **No**. Both variables must be measurements, and eye color is a group. Draw one box plot of height for each eye color.

q: On a plot of practice hours and mistakes, the dots fall steeply and then flatten out. Say this in words about practice.
answer: **Early practice cuts mistakes a lot. Later practice cuts them only a little.** The direction is negative and the form is curved.

q: A plot of 200 homes shows size against price. One dot is a very small home with a very high price. What might explain it, and should you delete it?
answer: It may be in an expensive spot, or it may be an error. **Look it up first**. Do not delete it only because it is far from the others.
:::
