---
id: stat-chance
title: What a probability means
prereqs: [stat-freq]
big: A probability is the share of the time something happens, if you could repeat it again and again.
recap: A {{probability|probability}} is a number from 0 to 1. Zero means never, and 1 means always. A probability of 0.3 means that over many repeats, it happens about 30% of the time.
check:
  q: A forecast says there is a 30% chance of rain. What does that mean?
  options: ["It will rain for 30% of the day", "It will rain on 30% of the town", "It will not rain, because 30% is less than half", "On days like this one, it rains about 3 times out of 10"]
  answer: 3
  why: A probability is about many similar cases. Rain on a 30% day is not a mistake by the forecaster. It should happen about 3 times in 10.
---

## One toss tells you nothing. A thousand tell you a lot.

Nobody can say how one coin will land. But toss it 1,000 times, and about half will be heads. Single results are a mystery. The long run is steady.

A {{probability|probability}} describes that long run. The chance of heads is 0.5, because heads turns up in about half of a very long string of tosses.

It is the same kind of number as a relative frequency: a part divided by a whole. A relative frequency says what *did* happen. A probability says what share to *expect*.

:::widget flips
p: 0.5
name: heads
mode: share
caption: Toss once, then ten times, then a thousand. The share jumps around at first and then settles near 0.5.
:::

## The scale

- **0** means it never happens.
- **1** means it always happens.
- **0.5** means it happens as often as not.

You can write the same chance as a decimal, a fraction or a percent: 0.25, 1/4 or 25%. It can never be below 0 or above 1. If your answer is 1.4, something went wrong.

## Where the number comes from

1. **Count what happened.** A basketball player made 160 of 200 free throws. Her chance is about 160 ÷ 200 = 0.80. This is an estimate, and more shots make it better.
2. **Use symmetry.** A fair die has 6 equal sides. No side is special, so each has a chance of 1/6.
3. **Judge it.** "I am 70% sure the store is open." You cannot repeat this one. The number says how sure you are. A good test is this: of all the times you say 70%, are you right about 7 times in 10?

## What it does not promise

A chance of 1 in 6 does not mean "once in every 6 rolls". You may roll a die 6 times and see no fours, or three of them. The promise is only about the long run.

:::example
title: A machine made 5,000 parts last month, and 60 were faulty. Estimate the chance that a part is faulty. How many would you expect in the next 800?

1. Divide the faulty parts by all parts: 60 ÷ 5,000 = 0.012.
   why: The share in the past is your estimate of the chance.
   uses: [stat-freq]

2. As a percent, that is **1.2%**.
   why: Multiply by 100.
   uses: []

3. In 800 parts, expect about 0.012 × 800 = 9.6, or **about 10**.
   why: The chance is the share of the time it happens. Take that share of 800.
   uses: []

4. Do not be surprised by 7 or 13.
   why: The share is steady only over a long run. This also assumes the machine works as it did last month.
   uses: []
:::

:::practice
q: A bus was late on 18 of the last 120 days. Estimate the chance that it is late tomorrow.
answer: 18 ÷ 120 = **0.15**, or 15%, if tomorrow is like those days.
:::

:::problems
q: Write a chance of 1/5 as a decimal and a percent.
answer: 1 ÷ 5 = **0.2**, or **20%**.

q: Which of these cannot be a probability: 0, 0.99, 1.2, 3/4?
answer: **1.2**. It is more than 1.

q: What does a probability of 1 mean?
answer: It **always happens**.

q: A player made 45 of 60 shots. Estimate the chance that she makes the next one.
answer: 45 ÷ 60 = **0.75**.

q: A game says you win 1 time in 8. You play 400 times. About how many wins do you expect?
answer: 400 ÷ 8 = **about 50**.

q: You roll a die 6 times and never see a five. Does that show the die is unfair?
answer: **No**. This happens often with a fair die. Six rolls are far too few to judge.

q: A forecaster said "80% chance of rain" on 50 days. It rained on 41 of them. Was the forecaster any good?
answer: 41 ÷ 50 = 0.82. That is **very close to 80%**, so yes.

q: Player A made 3 of 4 shots. Player B made 140 of 200. Whose estimate do you trust more, and why?
answer: 3 ÷ 4 = 0.75 and 140 ÷ 200 = 0.70. Trust **B's**. It rests on far more shots, so luck matters less.
:::
