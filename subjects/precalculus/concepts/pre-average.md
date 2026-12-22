---
id: pre-average
title: Average rate of change
prereqs: [algebra:alg-slope, algebra:alg-function]
big: Average rate of change is how much the output changed, divided by how much the input changed.
recap: Between inputs $a$ and $b$, the average rate of change of $f$ is $\dfrac{f(b) - f(a)}{b - a}$. It is the slope of the straight line through two points of the graph. Average speed is the everyday example: distance changed, divided by time changed.
check:
  q: For $f(x) = x^2$, what is the average rate of change from $x = 1$ to $x = 4$?
  options: ["15", "3", "5", "$\tfrac{1}{5}$"]
  answer: 2
  why: The output goes from 1 to 16, a change of 15. The input changes by 3. So the rate is $\frac{15}{3} = 5$. 15 is only the change in output. $\tfrac{1}{5}$ is upside down.
---

## A drive with a stop in it

You leave home at noon. At 1:00 you are 40 miles away. At 3:00 you are 160 miles away. How fast did you go between 1:00 and 3:00?

You covered $160 - 40 = 120$ miles in $3 - 1 = 2$ hours. That is $120 \div 2 = 60$ miles per hour.

You probably did not drive at exactly 60 the whole time. You sped up, slowed down and maybe stopped. The 60 is an *average*. It is the one steady speed that would have covered the same distance in the same time.

## The same idea for any function

Take a function $f$ and two inputs, $a$ and $b$. The {{avgrate|average rate of change}} is

$$\frac{f(b) - f(a)}{b - a}$$

- The top is the change in the **output**.
- The bottom is the change in the **input**.
- The answer has mixed units: miles *per* hour, dollars *per* item, degrees *per* minute.

**Why divide?** A change of 120 miles means little until you know how long it took. Dividing tells you the change for each *one* unit of input. That makes two trips of different lengths fair to compare.

## What it looks like on a graph

Mark the two points $(a, f(a))$ and $(b, f(b))$. Join them with a straight line. The slope of that line is rise over run, and that is exactly the formula above. The line is called a {{secant-line|secant line}}.

:::widget graph
title: The line through two points
x: -1 5
y: -2 18
fn: x^2 ; cv
s: a | Left input a | 0 | 2 | 0.5 | 1
s: b | Right input b | 2.5 | 4 | 0.5 | 4
seg: a - 1, a^2 - (a + b), b + 1, b^2 + (a + b) ; sec
dot: a, a^2
dot: b, b^2
read: ({b^2} − {a^2}) ÷ ({b} − {a}) = <b>{(b^2 - a^2) / (b - a)}</b>
caption: The curve is y = x². The orange line's slope is the average rate of change between the two dots.
:::

*Notice: on a curve, the answer depends on which two points you pick. On a straight line it never does.*

## Positive, negative and zero

- **Positive:** the output ended higher than it started.
- **Negative:** it ended lower.
- **Zero:** it ended where it started. It may still have moved a lot in between.

Calculus starts from this formula. It asks what happens when the two points slide together until they almost touch. The answer is called the [[calculus:derivative|derivative]].

:::example
title: A cup of coffee is 180°F at first. After 4 minutes it is 160°F, and after 10 minutes it is 142°F. Compare the average rates of cooling in the two stretches.

1. From 0 to 4 minutes, the change in temperature is $160 - 180 = -20$ degrees.
   why: Always take the later value minus the earlier one. The minus sign says it cooled.
   uses: [algebra:alg-function]

2. Divide by the time: $\dfrac{-20}{4} = -5$ degrees per minute.
   why: This gives the change for each single minute.
   uses: [algebra:alg-slope]

3. From 4 to 10 minutes: $\dfrac{142 - 160}{10 - 4} = \dfrac{-18}{6} = -3$ degrees per minute.
   why: The same steps, with the new pair of points.
   uses: [algebra:alg-slope]

4. The coffee cooled faster at the start: **5 degrees a minute, then 3**.
   why: A drop of 5 each minute is steeper than a drop of 3. Hot things lose heat fastest while they are far from room temperature.
   uses: []
:::

:::practice
q: For $f(x) = x^2 + 1$, find the average rate of change from $x = 2$ to $x = 5$.
answer: $f(5) = 26$ and $f(2) = 5$. So $\dfrac{26 - 5}{5 - 2} = \dfrac{21}{3} =$ **7**.
:::

:::problems
q: A plant is 12 cm tall on day 3 and 20 cm on day 7. What is its average growth rate?
answer: $\dfrac{20 - 12}{7 - 3} = \dfrac{8}{4} =$ **2 cm per day**.

q: For $f(x) = 3x + 2$, find the average rate of change from $x = 1$ to $x = 6$.
answer: $f(6) = 20$ and $f(1) = 5$. $\dfrac{20 - 5}{6 - 1} = \dfrac{15}{5} =$ **3**. A line has the same rate everywhere: its slope.

q: For $f(x) = x^2$, find the average rate of change from $x = 0$ to $x = 3$.
answer: $\dfrac{9 - 0}{3 - 0} =$ **3**.

q: For $f(x) = x^2$, find the average rate of change from $x = -2$ to $x = 1$.
answer: $\dfrac{1 - 4}{1 - (-2)} = \dfrac{-3}{3} =$ **$-1$**.

q: For $f(x) = x^2$, find the average rate of change from $x = -3$ to $x = 3$.
answer: $\dfrac{9 - 9}{3 - (-3)} = \dfrac{0}{6} =$ **0**. It ended at the height where it began.

q: For $f(x) = \sqrt{x}$, find the average rate of change from $x = 4$ to $x = 25$.
answer: $\dfrac{5 - 2}{25 - 4} = \dfrac{3}{21} =$ **$\tfrac{1}{7}$**.

q: For $f(x) = \dfrac{12}{x}$, find the average rate of change from $x = 2$ to $x = 6$.
answer: $f(6) = 2$ and $f(2) = 6$. $\dfrac{2 - 6}{6 - 2} = \dfrac{-4}{4} =$ **$-1$**.

q: For $f(x) = 2^x$, find the average rate of change from $x = 1$ to $x = 4$.
answer: $\dfrac{16 - 2}{4 - 1} =$ **$\tfrac{14}{3}$**, about 4.67.

q: A town had 8,200 people in 2010 and 7,600 in 2022. Find the average change per year.
answer: $\dfrac{7600 - 8200}{2022 - 2010} = \dfrac{-600}{12} =$ **$-50$ people per year**.

q: A ball's height after $t$ seconds is $h(t) = 40t - 5t^2$ meters. Find its average velocity from $t = 1$ to $t = 3$.
answer: $h(3) = 120 - 45 = 75$ and $h(1) = 40 - 5 = 35$. $\dfrac{75 - 35}{3 - 1} =$ **20 meters per second**.

q: For the same ball, find the average velocity from $t = 3$ to $t = 5$. What does the answer tell you?
answer: $h(5) = 200 - 125 = 75$ and $h(3) = 75$. $\dfrac{75 - 75}{2} =$ **0**. The ball went up and came back to the same height.

q: You drive 30 miles at 30 miles per hour, then 30 miles at 60 miles per hour. What is your average speed? (It is not 45.)
answer: The times are 1 hour and half an hour. $\dfrac{60 \text{ miles}}{1.5 \text{ hours}} =$ **40 miles per hour**. You spend more time at the slower speed, so it counts for more.
:::
