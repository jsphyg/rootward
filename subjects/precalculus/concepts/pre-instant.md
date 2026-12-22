---
id: pre-instant
title: From average speed to instant speed
prereqs: [pre-diffq, pre-near]
big: Shrink the time step to nothing, and average speed becomes speed at an instant.
recap: The slope between two points is $\dfrac{f(x + h) - f(x)}{h}$. Let $h$ go to 0, and the line through two points turns into the tangent line at one point. Its slope is the instantaneous rate of change. Calculus calls it the derivative.
check:
  q: The average rates over shorter and shorter steps from $t = 1$ are 7, 6.1, 6.01 and 6.001. What is the rate at the instant $t = 1$?
  options: ["7", "0", "6.001", "6"]
  answer: 3
  why: The numbers close in on 6. That is the limit. 6.001 is only the last one in the list, and a shorter step would come closer still.
---

## What does a speedometer show?

You drive 60 miles in one hour. Your *average* speed was 60 miles per hour. But you stopped at lights and hurried on the highway. At each instant the speedometer showed something else.

What is speed at an instant? In an instant, no time passes and you go nowhere. $\frac{0}{0}$ again.

Here is the way out. Take a short time and find the average. Then take a shorter one. Then shorter still. **See what the averages are heading for.**

## Let us do it

Drop a stone. After $t$ seconds it has fallen $f(t) = 5t^2$ meters (nearly). How fast is it going at exactly $t = 1$?

| from 1 to | step $h$ | average speed |
|---|---|---|
| 2 | 1 | 15 |
| 1.1 | 0.1 | 10.5 |
| 1.01 | 0.01 | 10.05 |
| 1.001 | 0.001 | 10.005 |

They are heading for 10. At one second, the stone is falling at **10 meters per second**.

## Without the table

Use the difference quotient at $t = 1$:

$$\frac{5(1 + h)^2 - 5}{h} = \frac{10h + 5h^2}{h} = 10 + 5h$$

Now let $h \to 0$. You get exactly 10. The $h$ on the bottom canceled, which is why the trouble went away.

## In a picture

The average rate is the slope of a line through *two* points on the curve. As $h$ shrinks, the second point slides toward the first. The line turns and settles. In the end it touches the curve at one point only. That is the {{tanline|tangent line}}.

:::widget graph
title: Slide the second point in
x: -1 4
y: -2 10
s: a | Step, h | 0.02 | 2 | 0.02 | 2
fn: x^2 ; cv
fn: 1 + (2 + a) * (x - 1) ; sec
fn: 2 * x - 1 ; tan
dot: 1, 1
dot: 1 + a, (1 + a)^2
read: Slope of the line through both points: <b>{2 + a:2}</b>. The tangent's slope is 2.
caption: The curve is y = x². As the step shrinks, the line through two points settles onto the dashed tangent.
:::

## The name

The slope you end up with is called the [[calculus:derivative|derivative]]:

$$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$$

You now know every part of that formula. It is a difference quotient, which is a slope. And a limit, which is where something is heading. The first half of calculus is about finding these limits quickly.

:::example
title: Find the slope of $f(x) = x^2 - 3x$ at $x = 4$, and the equation of the tangent line there.

1. $f(4 + h) = (4 + h)^2 - 3(4 + h) = 4 + 5h + h^2$.
   why: $16 + 8h + h^2 - 12 - 3h$, tidied.
   uses: [pre-diffq]

2. $f(4) = 4$, so the quotient is $\dfrac{5h + h^2}{h} = 5 + h$.
   why: Subtract and cancel the $h$.
   uses: [pre-diffq]

3. As $h \to 0$, the slope is **5**.
   why: Only the 5 is left.
   uses: [pre-near]

4. The line through $(4, 4)$ with slope 5: $y - 4 = 5(x - 4)$, or **$y = 5x - 16$**.
   why: A point and a slope are all a line needs.
   uses: []
:::

:::practice
q: Find the slope of $f(x) = x^2$ at $x = 5$ with the difference quotient.
answer: $\dfrac{(5 + h)^2 - 25}{h} = 10 + h \to$ **10**.
:::

:::problems
q: A car's average speeds over shorter and shorter times are 52, 50.3, 50.02 and 50.001. What is its speed at that instant?
answer: **50**

q: The slope between two points on a curve is $4 + 3h$. What is the slope of the tangent?
answer: Let $h \to 0$: **4**.

q: Find the slope of $f(x) = 3x + 2$ at any point.
answer: The quotient is $\dfrac{3h}{h} =$ **3**. A line has the same slope everywhere.

q: Find the slope of $f(x) = x^2$ at $x = -2$.
answer: $\dfrac{(-2 + h)^2 - 4}{h} = -4 + h \to$ **$-4$**.

q: Find the slope of $f(x) = x^2$ at any $x$.
answer: $\dfrac{2xh + h^2}{h} = 2x + h \to$ **$2x$**.

q: Find the slope of $f(x) = 5x^2$ at $x = 2$.
answer: The quotient is $20 + 5h \to$ **20**.

q: Find the slope of $f(x) = x^3$ at $x = 1$.
answer: $\dfrac{3h + 3h^2 + h^3}{h} = 3 + 3h + h^2 \to$ **3**.

q: Find the slope of $f(x) = \dfrac{1}{x}$ at $x = 1$.
answer: $\dfrac{\frac{1}{1 + h} - 1}{h} = \dfrac{-1}{1 + h} \to$ **$-1$**.

q: A ball's height is $20t - 5t^2$ meters. How fast is it going up at $t = 1$?
answer: The quotient at 1 is $10 - 5h \to$ **10 meters per second**.

q: At what time is that ball's speed zero? (At time $t$ the speed is $20 - 10t$.)
answer: $20 - 10t = 0$: **$t = 2$ seconds**, at the top.

q: What is the slope of the tangent at the very top of a smooth hill?
answer: It is level: **0**.

q: Write the tangent line to $y = x^2$ at $(3, 9)$. The slope there is 6.
answer: $y - 9 = 6(x - 3)$: **$y = 6x - 9$**.

q: Does $f(x) = |x|$ have a tangent slope at $x = 0$?
answer: From the right the slope is 1 and from the left it is $-1$. **No.** It is a corner.
:::
