---
id: pre-e
title: Where e comes from
prereqs: [algebra:alg-compound]
big: The number $e$ is what one dollar becomes in one year at 100% interest if the interest is added at every instant.
recap: Adding interest more often gives more, but there is a ceiling. As $n$ grows, $\left(1 + \dfrac{1}{n}\right)^n$ closes in on $e \approx 2.71828$. For any rate $r$ and time $t$, growth without a pause gives $A = Pe^{rt}$.
check:
  q: You put 1 dollar in at 100% a year. If interest is added more and more often, what happens to the total after one year?
  options: ["It grows without any limit", "It stays at 2 dollars", "It closes in on 3 dollars", "It closes in on about 2.72 dollars"]
  answer: 3
  why: Each extra split adds a little, but less each time. Monthly gives about 2.61, daily about 2.71, and every second about 2.718. The ceiling is e.
---

## A very generous bank

A bank pays 100% interest a year. You put in 1 dollar. After a year you have 2 dollars.

You ask for half the interest at half time. So you get 50% after six months, and 50% more on the new total. That gives $1.5 \times 1.5 = 2.25$ dollars. Better!

So you ask for it every month, then every day, then every second. How rich can you get?

| times a year | formula | total |
|---|---|---|
| 1 | $(1 + 1)^1$ | 2 |
| 2 | $\left(1 + \frac{1}{2}\right)^2$ | 2.25 |
| 12 | $\left(1 + \frac{1}{12}\right)^{12}$ | 2.6130 |
| 365 | $\left(1 + \frac{1}{365}\right)^{365}$ | 2.7146 |
| 1,000,000 | | 2.71828 |

It goes up, but it does not run away. It presses against a ceiling. That ceiling is {{e|the number $e$}}.

$$e \approx 2.71828$$

:::widget graph
title: Split the year into more and more parts
x: 0 60
y: 0 3.4
s: a | Times a year, n | 1 | 60 | 1 | 1
fn: (1 + 1/x)^x ; cv
fn: 2.71828 ; tan
dot: a, (1 + 1/a)^a
read: After one year you have <b>{(1 + 1/a)^a:4}</b>. The dashed line is at 2.7183.
caption: The curve climbs fast at first, then almost stops. It never reaches the dashed line.
:::

## Why is there a ceiling?

Two forces pull against each other. As $n$ grows, there are more multiplications, which pushes the total up. But each one is by a number closer to 1, which does less. Neither wins. They settle at $e$.

## Any rate, any time

Real rates are not 100%. For a rate $r$ (as a decimal) and $t$ years, with interest added at every instant:

$$A = Pe^{rt}$$

This is called {{continuous|continuous growth}}. Few banks do it, but nature does. Bacteria do not wait for the end of the month to divide. Neither does a cooling cup of coffee or a decaying atom.

For decay, $r$ is negative.

## Why is $e$ everywhere in calculus?

Among all the curves $b^x$, the curve $e^x$ has a special gift: at every point, **its steepness equals its height**. At height 5, its slope is 5. No other base does that exactly. It makes $e^x$ the easiest function in calculus, as you will see on [[calculus:exp-log-derivatives|the page about its slope]].

:::example
title: 2,000 dollars is put in at 5% a year for 8 years. Compare interest added once a year with continuous growth.

1. Once a year: $2000 \times 1.05^8 \approx 2954.91$ dollars.
   why: Multiply by 1.05 for each year.
   uses: [algebra:alg-compound]

2. Continuous: $2000e^{0.05 \times 8} = 2000e^{0.4}$.
   why: Put $P = 2000$, $r = 0.05$ and $t = 8$ into the formula.
   uses: []

3. $e^{0.4} \approx 1.49182$, so the total is about $2983.65$ dollars.
   why: Use the $e^x$ key.
   uses: []

4. **Continuous growth gives about 28.74 dollars more** over 8 years.
   why: At ordinary rates, adding interest more often helps only a little.
   uses: [algebra:alg-compound]
:::

:::practice
q: How much is 500 dollars worth after 10 years at 3%, growing continuously?
answer: $500e^{0.3} \approx$ **674.93 dollars**.
:::

:::problems
q: Work out $\left(1 + \tfrac{1}{4}\right)^4$ to three decimal places.
answer: $1.25^4 \approx$ **2.441**.

q: What does $\left(1 + \tfrac{1}{n}\right)^n$ get close to as $n$ grows?
answer: **$e$**, about 2.718.

q: Is $e$ bigger or smaller than 3?
answer: **Smaller.** It is about 2.72.

q: Find $e^0$.
answer: **1**

q: 1,000 dollars grows continuously at 4% for 5 years. Find the total.
answer: $1000e^{0.2} \approx$ **1,221.40 dollars**.

q: The same 1,000 dollars at 4% for 5 years, with interest once a year. Find the total.
answer: $1000 \times 1.04^5 \approx$ **1,216.65 dollars**.

q: A town of 8,000 people shrinks continuously at 2% a year. How many are left after 10 years?
answer: $8000e^{-0.2} \approx$ **6,550 people**.

q: 300 bacteria grow continuously at a rate of 0.7 per hour. How many are there after 6 hours?
answer: $300e^{4.2} \approx$ **20,006**.

q: In $A = 40e^{-0.1t}$, what is the starting amount?
answer: At $t = 0$: **40**.

q: In $A = 40e^{-0.1t}$, is the amount growing or shrinking?
answer: The number in front of $t$ is negative: **shrinking**.

q: The curve $y = e^x$ passes through $(0, 1)$. How steep is it there?
answer: Its steepness equals its height: **1**.

q: How steep is $y = e^x$ at the point where its height is 12?
answer: **12**
:::
