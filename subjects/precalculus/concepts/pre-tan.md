---
id: pre-tan
title: Tangent as a slope
prereqs: [pre-signs, algebra:alg-slope]
big: The tangent of an angle is the slope of the line you get by turning that far.
recap: On the unit circle, $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$. That is up over across, so it is the slope of the arm. It has no value where the cosine is 0, at 90° and 270°, because a vertical line has no slope. It repeats every half turn.
check:
  q: Which angle has no tangent?
  options: ["0°", "45°", "180°", "90°"]
  answer: 3
  why: At 90° the cosine is 0, and tangent divides by the cosine. The arm is vertical and has no slope. At 0° and 180° the arm is level, so the tangent is 0.
---

## How steep is the arm?

Turn the arm of an angle and look at how steep it is.

| angle | what the arm does | tan |
|---|---|---|
| 0° | level | 0 |
| 45° | up 1 for every 1 across | 1 |
| 60° | steep | 1.73 |
| 80° | very steep | 5.67 |
| 90° | straight up | no value |

The tangent is the **slope**. The arm goes from $(0, 0)$ to $(\cos\theta, \sin\theta)$. Slope is rise over run:

$$\tan\theta = \frac{\sin\theta - 0}{\cos\theta - 0} = \frac{\sin\theta}{\cos\theta}$$

In a triangle this was opposite over adjacent. It is the same fraction. Now it works for every angle except the ones where the arm is vertical.

:::widget circle
mode: slope
start: 45
caption: The orange line is the height where the arm, made longer, meets the line x = 1. That height is the tangent. Near 90° it shoots off the picture.
:::

## Where there is no tangent

At 90° the cosine is 0. You cannot divide by 0, and a vertical line has no slope. The same happens at 270°, and at every half turn after that.

Close to 90°, strange things happen. $\tan 89° \approx 57$. $\tan 89.9° \approx 573$. But $\tan 90.1° \approx -573$. The arm has tipped just past vertical, and now it leans backwards. Its slope is hugely negative.

## It repeats every half turn

Point the arm the opposite way, half a turn on. It lies along the *same line*. The same line has the same slope. So

$$\tan(\theta + 180°) = \tan\theta$$

Sine and cosine need a full turn to repeat. Tangent needs only half.

**Check with signs.** After a half turn, sine and cosine both flip sign. Dividing one flipped number by another gives the same answer as before.

## Why it is called tangent

Look at the vertical line $x = 1$ in the figure. It touches the circle at one point. A line that just touches a circle is called a *tangent* line. The length marked on it is the tangent of the angle.

:::example
title: A line has the equation $y = -2x + 5$. What angle does it make with the positive x-axis, measured counterclockwise?

1. The slope is $-2$, so $\tan\theta = -2$.
   why: The tangent of a line's angle is its slope.
   uses: [algebra:alg-slope]

2. A calculator gives $\tan^{-1}(-2) \approx -63.4°$.
   why: That is a clockwise turn. It describes the right line, but we want a counterclockwise angle.
   uses: []

3. Add a half turn: $-63.4 + 180 = 116.6$ degrees.
   why: Tangent repeats every 180°, because the arm lies along the same line.
   uses: []

4. The angle is **about 116.6°**.
   why: It is in Quadrant II, where the tangent is negative. That fits a line that slopes down.
   uses: [pre-signs]
:::

:::practice
q: $\tan 20° \approx 0.364$. Find $\tan 200°$ and $\tan 160°$.
answer: 200° is a half turn past 20°, so **$\tan 200° \approx 0.364$**. 160° is the mirror image, so **$\tan 160° \approx -0.364$**.
:::

:::problems
q: What is $\tan 0°$?
answer: $\dfrac{0}{1} =$ **0**.

q: What is $\tan 180°$?
answer: $\dfrac{0}{-1} =$ **0**.

q: What is $\tan 135°$?
answer: The arm goes up 1 for every 1 to the left: **$-1$**.

q: What is $\tan 225°$?
answer: The same line as 45°: **1**.

q: What is $\tan 270°$?
answer: **No value.** The arm is vertical.

q: What is $\tan\tfrac{\pi}{3}$ exactly?
answer: $\dfrac{\sqrt{3}/2}{1/2} =$ **$\sqrt{3}$**.

q: What is $\tan\tfrac{7\pi}{6}$ exactly?
answer: A half turn past $\tfrac{\pi}{6}$: **$\tfrac{\sqrt{3}}{3}$**.

q: $\sin\theta = -0.8$ and $\cos\theta = 0.6$. Find $\tan\theta$.
answer: $-0.8 \div 0.6 =$ **$-\tfrac{4}{3}$**.

q: The arm of an angle passes through $(3, 7)$. Find its tangent.
answer: Slope: **$\tfrac{7}{3}$**. The point does not have to be on the unit circle.

q: The arm of an angle passes through $(-5, 2)$. Find its tangent.
answer: $\dfrac{2}{-5} =$ **$-\tfrac{2}{5}$**.

q: A line makes a 30° angle with the x-axis. What is its slope?
answer: $\tan 30° =$ **$\tfrac{\sqrt{3}}{3}$**, about 0.58.

q: What angle does $y = 3x$ make with the x-axis?
answer: $\tan^{-1}(3) \approx$ **71.6°**.

q: Is there an angle whose tangent is 1,000?
answer: **Yes**, just below 90°. It is about 89.94°. A slope can be as big as you like.
:::
