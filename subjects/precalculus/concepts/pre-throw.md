---
id: pre-throw
title: Throwing a ball
prereqs: [pre-param, pre-component, algebra:alg-launch]
big: Sideways motion is steady and up-and-down motion is pulled by gravity, so treat them as two separate rules on one clock.
recap: For a launch at speed $v$ and angle $\theta$ from height $h$: $x = (v\cos\theta)t$ and $y = h + (v\sin\theta)t - \tfrac{1}{2}gt^2$, with $g \approx 9.8$ meters per second squared. Set $y = 0$ to find when it lands, then use that time in $x$.
check:
  q: In $x = (v\cos\theta)t$, why is there no $t^2$?
  options: ["Gravity cancels it", "Nothing speeds it up or slows it down sideways", "It is too small to matter", "Because x is a distance"]
  answer: 1
  why: Gravity pulls straight down, so it changes only the height. If we ignore the air, the sideways speed never changes, and steady speed times time is distance.
---

## Two balls, one bang

Hold one ball at the edge of a table. Flick another ball off the table sideways at the same moment that you drop the first. Which one hits the floor first?

They land **together**. The sideways motion does nothing to the falling. The two motions do not know about each other.

So use one rule for each.

$$x = (v\cos\theta)\,t \qquad y = h + (v\sin\theta)\,t - \tfrac{1}{2}gt^2$$

- $v\cos\theta$ is the sideways part of the launch speed. It stays the same.
- $v\sin\theta$ is the upward part. Gravity eats away at it.
- $h$ is the starting height.
- $g$ is the pull of gravity: about 9.8 in meters and seconds, or 32 in feet and seconds. So $\tfrac{1}{2}g$ is 4.9, or 16.

:::widget trace
kind: throw
caption: The launch speed is always 24.5 meters per second. Change the angle. Which angle goes farthest? Compare 30° with 60°.
:::

*Notice: 45° goes farthest, and angles equally far on either side of 45° land in the same spot.*

## The three usual questions

1. **When does it land?** Set $y = 0$ and solve for $t$. It is a quadratic. Take the positive answer.
2. **How far does it go?** Put that time into $x$.
3. **How high does it get?** The top of the parabola is at $t = \dfrac{v\sin\theta}{g}$. Put that time into $y$.

If it starts and lands at the same height, the top comes exactly halfway through.

## What we left out

There is no air in these rules. For a heavy ball at low speed, that is fine. For a feather, or a fast golf ball, it is badly wrong. It is a model, and you should know its limits.

:::example
title: A ball is kicked from the ground at 20 meters per second, at 30° above the level. How long is it in the air, how far does it go and how high does it get?

1. Split the speed: sideways $20\cos 30° \approx 17.32$, up $20\sin 30° = 10$.
   why: The across part uses cosine and the up part uses sine.
   uses: [pre-component]

2. $x = 17.32t$ and $y = 10t - 4.9t^2$.
   why: One rule for each direction, on the same clock.
   uses: [pre-param]

3. Landing: $t(10 - 4.9t) = 0$, so $t = \dfrac{10}{4.9} \approx 2.04$ seconds.
   why: The other answer, $t = 0$, is the kick itself.
   uses: [algebra:alg-launch]

4. Distance: $17.32 \times 2.04 \approx 35.3$ meters.
   why: Use the landing time in the sideways rule.
   uses: []

5. Top: at $t = \dfrac{10}{9.8} \approx 1.02$, $y = 10(1.02) - 4.9(1.02)^2 \approx 5.1$ meters.
   why: Halfway through the flight.
   uses: [algebra:alg-launch]

6. **About 2.04 seconds, 35.3 meters away and 5.1 meters high.**
   why: The three questions are three uses of the same two rules.
   uses: []
:::

:::practice
q: A ball rolls off a 1.225-meter table at 3 meters per second. When does it hit the floor, and how far out?
answer: It has no upward speed: $1.225 - 4.9t^2 = 0$, so $t^2 = 0.25$ and $t =$ **0.5 seconds**. $x = 3 \times 0.5 =$ **1.5 meters**.
:::

:::problems
q: A ball is launched at 10 m/s, 60° up. What are the sideways and upward parts of its speed?
answer: $10\cos 60° =$ **5** and $10\sin 60° =$ **$5\sqrt{3}$**, about 8.66.

q: $x = 12t$, $y = 9.8t - 4.9t^2$. When does it land?
answer: $4.9t(2 - t) = 0$: **$t = 2$ seconds**.

q: How far does that ball go?
answer: $12 \times 2 =$ **24 meters**.

q: How high does it get?
answer: At $t = 1$: $9.8 - 4.9 =$ **4.9 meters**.

q: What was its launch speed?
answer: $\sqrt{12^2 + 9.8^2} \approx$ **15.5 m/s**.

q: What was its launch angle?
answer: $\tan^{-1}\left(\tfrac{9.8}{12}\right) \approx$ **39.2°**.

q: A stone is thrown level at 15 m/s from a cliff 44.1 meters high. When does it hit the water?
answer: $44.1 = 4.9t^2$, so $t^2 = 9$: **3 seconds**.

q: How far from the cliff does the stone land?
answer: $15 \times 3 =$ **45 meters**.

q: An arrow is shot level from a height of 1.6 m. Another is dropped from the same height at the same moment. Which lands first on flat ground?
answer: **Neither. They land together.**

q: Eliminate $t$ from $x = 5t$, $y = 10t - 4.9t^2$.
answer: $t = \tfrac{x}{5}$: **$y = 2x - 0.196x^2$**. The path is a parabola.

q: A basketball leaves a hand 2 m up at 9 m/s, at 50°. How high is it after 0.8 seconds?
answer: $2 + 9\sin 50° \times 0.8 - 4.9 \times 0.64 \approx 2 + 5.52 - 3.14 \approx$ **4.4 meters**.

q: How far has it gone sideways by then?
answer: $9\cos 50° \times 0.8 \approx$ **4.6 meters**.

q: From level ground, the distance is $\dfrac{v^2\sin 2\theta}{g}$. Explain why 30° and 60° go equally far.
answer: $\sin(2 \times 30°) = \sin 60°$ and $\sin(2 \times 60°) = \sin 120°$. **These are equal, because 60° and 120° are mirror angles.**
:::
