---
id: pre-ln
title: Growth questions with e and ln
prereqs: [pre-e, algebra:alg-natural]
big: The natural log undoes $e$, so it answers the question "how long?"
recap: $\ln$ is the log with base $e$: $\ln(e^x) = x$ and $e^{\ln x} = x$. To find a time or a rate, get the $e$ part alone, then take $\ln$ of both sides. Doubling time is $\dfrac{\ln 2}{r}$.
check:
  q: Solve $e^{2t} = 7$.
  options: ["$t = \dfrac{\ln 7}{2}$", "$t = \ln\left(\dfrac{7}{2}\right)$", "$t = \dfrac{7}{2e}$", "$t = 2\ln 7$"]
  answer: 0
  why: Take ln of both sides: 2t = ln 7. Then divide by 2. The division comes after the log, so it stays outside.
---

## The clock question

$A = Pe^{rt}$ tells you *how much* after a given time. Often you want it the other way around: *how long* until there is this much?

The time is stuck in the exponent. To get it down, you need the function that undoes $e^x$. That is the {{ln|natural logarithm}}, $\ln x$.

$$\ln(e^x) = x \qquad e^{\ln x} = x$$

$\ln 20$ asks: "$e$ to what power is 20?" The answer is about 3.

:::widget graph
title: Two curves that undo each other
x: -3 6
y: -3 6
s: a | Input, x | -2 | 1.7 | 0.1 | 1
fn: exp(x) ; cv
fn: ln(x) ; sec
fn: x ; tan
dot: a, exp(a)
dot: exp(a), a
read: e to the power <b>{a:1}</b> is <b>{exp(a):2}</b>. And ln of <b>{exp(a):2}</b> is back to <b>{a:1}</b>.
caption: Each curve is the mirror image of the other in the dashed line.
:::

## A recipe for "how long?"

1. Get the $e$ part alone.
2. Take $\ln$ of both sides.
3. Divide.

The mistake to avoid is taking the log too early. $\ln(5e^{2t})$ is not $5 \times 2t$. Divide by 5 first.

## Doubling and halving

How long does it take to double? Set $A = 2P$:

$$2 = e^{rt} \quad\text{so}\quad t = \frac{\ln 2}{r} \approx \frac{0.693}{r}$$

The starting amount is gone! It takes just as long to go from 1 to 2 as from 1 million to 2 million.

At 7% a year, that is $0.693 \div 0.07 \approx 9.9$ years. This is the source of the bankers' shortcut, the *rule of 72*: divide 72 by the percentage. (72 is used because it divides neatly.)

For decay, the same steps give the {{halflife|half-life}}.

## Finding the rate

If you know two amounts and the time between them, solve for $r$ in the same way.

:::example
title: Carbon-14 has a half-life of about 5,730 years. A piece of old wood has 30% of the carbon-14 of living wood. How old is it?

1. Find $r$ from the half-life: $0.5 = e^{5730r}$, so $r = \dfrac{\ln 0.5}{5730} \approx -0.00012097$.
   why: After 5,730 years half is left. The rate is negative because the amount shrinks.
   uses: [pre-e]

2. Set up the question: $0.30 = e^{rt}$.
   why: 30% of the starting amount is left.
   uses: []

3. $t = \dfrac{\ln 0.30}{r} \approx \dfrac{-1.20397}{-0.00012097} \approx 9953$ years.
   why: Take $\ln$ of both sides and divide by $r$.
   uses: [algebra:alg-natural]

4. **The wood is about 10,000 years old.**
   why: Check: one half-life leaves 50% and two leave 25%. So 30% should be a little less than two half-lives, which is 11,460 years. It is.
   uses: []
:::

:::practice
q: Money grows continuously at 6%. How long until it triples?
answer: $3 = e^{0.06t}$, so $t = \dfrac{\ln 3}{0.06} \approx$ **18.3 years**.
:::

:::problems
q: Find $\ln(e^5)$.
answer: **5**

q: Find $\ln 1$.
answer: $e^0 = 1$: **0**.

q: Find $e^{\ln 9}$.
answer: **9**

q: Solve $e^x = 15$.
answer: $x = \ln 15 \approx$ **2.708**.

q: Solve $4e^{x} = 20$.
answer: $e^x = 5$, so $x = \ln 5 \approx$ **1.609**.

q: Solve $e^{-0.2t} = 0.1$.
answer: $t = \dfrac{\ln 0.1}{-0.2} \approx$ **11.51**.

q: Solve $\ln x = 3$.
answer: $x = e^3 \approx$ **20.09**.

q: Solve $\ln(2x) = 4$.
answer: $2x = e^4$, so $x = \dfrac{e^4}{2} \approx$ **27.30**.

q: How long does it take money to double at 5%, growing continuously?
answer: $\dfrac{\ln 2}{0.05} \approx$ **13.9 years**.

q: A colony grows from 200 to 1,000 in 4 hours. Find the continuous rate $r$ per hour.
answer: $5 = e^{4r}$, so $r = \dfrac{\ln 5}{4} \approx$ **0.402**.

q: A medicine leaves the blood at a rate of 0.15 per hour. What is its half-life in the blood?
answer: $\dfrac{\ln 2}{0.15} \approx$ **4.6 hours**.

q: How much of that medicine is left after 12 hours, as a percentage?
answer: $e^{-0.15 \times 12} = e^{-1.8} \approx$ **16.5%**.

q: Find the exact solutions of $e^{2x} - 5e^x + 6 = 0$. (It is a quadratic in $e^x$.)
answer: $(e^x - 2)(e^x - 3) = 0$: **$x = \ln 2$ or $x = \ln 3$**.
:::
