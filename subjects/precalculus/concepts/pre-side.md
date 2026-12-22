---
id: pre-side
title: Finding a missing side
prereqs: [pre-ratios]
big: One side and one sharp angle are enough to find every other side of a right triangle.
recap: Name the side you know and the side you want, from the angle's point of view. Pick the ratio that uses those two. Write the equation, put in the numbers and solve. If the unknown is on top, multiply. If it is on the bottom, divide.
check:
  q: A right triangle has a hypotenuse of 20 and an angle of 40°. Which gives the side opposite the angle?
  options: ["$20\cos 40°$", "$20\sin 40°$", "$\dfrac{20}{\sin 40°}$", "$20\tan 40°$"]
  answer: 1
  why: You know the hypotenuse and want the opposite, so use sine: $\sin 40° = \frac{\text{opp}}{20}$. Multiply by 20. Cosine gives the adjacent side. Dividing gives a side longer than the hypotenuse, which is impossible.
---

## A kite on a string

A kite is on 50 meters of straight string. The string makes a 60° angle with the ground. How high is the kite?

The string is the hypotenuse. The height is opposite the angle. The ratio that joins *opposite* and *hypotenuse* is sine.

$$\sin 60° = \frac{\text{height}}{50}$$

Multiply both sides by 50: $\text{height} = 50\sin 60° \approx 50 \times 0.866 = 43.3$ meters.

That is the whole method. A calculator holds the ratio for every angle. You supply one real length, and the ratio turns it into another.

## The four steps

1. **Draw** the triangle. Mark the right angle and the angle you know.
2. **Name** two sides from that angle: the one you *know* and the one you *want*. Ignore the third.
3. **Choose** the ratio that uses those two.
4. **Solve.**

| You have and want | Use |
|---|---|
| opposite and hypotenuse | sin |
| adjacent and hypotenuse | cos |
| opposite and adjacent | tan |

## On top or on the bottom?

Sometimes the unknown is on the bottom of the fraction. Say the opposite side is 12 and the angle is 35°. You want the hypotenuse, $c$.

$$\sin 35° = \frac{12}{c} \quad\text{so}\quad c = \frac{12}{\sin 35°} \approx \frac{12}{0.5736} \approx 20.9$$

- Unknown on **top**: multiply.
- Unknown on the **bottom**: divide.

**Sanity check.** The hypotenuse must be the longest side. If it is not, you multiplied where you should have divided.

## Two practical habits

**Check the calculator's mode.** It can measure angles in degrees or in another unit, radians, which comes in the next unit. Type $\sin 30$. If you get 0.5, you are in degrees. If you get $-0.988$, you are not.

**Round only at the end.** Keep the full number in the calculator until the last step. Rounding early can change the answer.

:::example
title: A wheelchair ramp must rise 0.75 meters at an angle of 4.8°. How long is the ramp, and how much ground does it cover?

1. From the 4.8° angle, the rise of 0.75 is the opposite side. The ramp itself is the hypotenuse.
   why: The ramp is across from the right angle.
   uses: [pre-ratios]

2. $\sin 4.8° = \dfrac{0.75}{\text{ramp}}$.
   why: You know the opposite and want the hypotenuse.
   uses: [pre-ratios]

3. $\text{ramp} = \dfrac{0.75}{\sin 4.8°} \approx \dfrac{0.75}{0.08368} \approx 8.96$ meters.
   why: The unknown is on the bottom, so divide.
   uses: []

4. $\text{ground} = \dfrac{0.75}{\tan 4.8°} \approx 8.93$ meters.
   why: Opposite and adjacent go with tangent. Again the unknown is on the bottom.
   uses: []

5. The ramp is **about 8.96 meters long and covers about 8.93 meters** of ground.
   why: The two are nearly equal, which fits such a gentle slope.
   uses: []
:::

:::practice
q: A right triangle has an angle of 32° and a hypotenuse of 15. Find the side adjacent to the angle.
answer: $15\cos 32° \approx 15 \times 0.848 \approx$ **12.7**.
:::

:::problems
q: Angle 30°, hypotenuse 8. Find the opposite side.
answer: $8\sin 30° = 8 \times 0.5 =$ **4**.

q: Angle 25°, hypotenuse 40. Find the opposite side.
answer: $40\sin 25° \approx$ **16.9**.

q: Angle 70°, hypotenuse 12. Find the adjacent side.
answer: $12\cos 70° \approx$ **4.1**.

q: Angle 50°, adjacent side 9. Find the opposite side.
answer: $9\tan 50° \approx$ **10.7**.

q: Angle 28°, opposite side 6. Find the hypotenuse.
answer: $\dfrac{6}{\sin 28°} \approx$ **12.8**.

q: Angle 42°, adjacent side 10. Find the hypotenuse.
answer: $\dfrac{10}{\cos 42°} \approx$ **13.5**.

q: Angle 65°, opposite side 30. Find the adjacent side.
answer: $\dfrac{30}{\tan 65°} \approx$ **14.0**.

q: A 6-meter ladder makes a 75° angle with the ground. How high does it reach?
answer: The ladder is the hypotenuse. $6\sin 75° \approx$ **5.8 meters**.

q: How far from the wall is the foot of that ladder?
answer: $6\cos 75° \approx$ **1.6 meters**.

q: You stand 30 meters from a tower. Its top is at an angle of 52° above the ground, measured from where you stand. How tall is the tower?
answer: The height is opposite and the 30 is adjacent. $30\tan 52° \approx$ **38.4 meters**.

q: A slide drops 3 meters at an angle of 38° to the ground. How long is the slide?
answer: $\dfrac{3}{\sin 38°} \approx$ **4.9 meters**.

q: A plane climbs at 7°. How far has it flown when it is 1,000 meters up?
answer: The path is the hypotenuse. $\dfrac{1000}{\sin 7°} \approx$ **8,206 meters**.

q: A student finds a hypotenuse of 6.2 in a triangle whose leg is 9. What went wrong?
answer: The hypotenuse must be longer than 9. The student **multiplied by the sine or cosine when they should have divided**.
:::
