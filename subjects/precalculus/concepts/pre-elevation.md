---
id: pre-elevation
title: Heights you cannot reach
prereqs: [pre-side, pre-findangle]
big: With a distance and an angle, you can measure a mountain from the ground.
recap: An angle of elevation is measured up from the level line. An angle of depression is measured down from it. Draw a right triangle with a level side, mark the angle against that level line, and use tangent to link the height and the distance.
check:
  q: From the top of a cliff, you look down at a boat. The angle of depression is 20°. What is the angle of elevation from the boat to you?
  options: ["20°", "70°", "160°", "340°"]
  answer: 0
  why: Both angles are measured from level lines, and level lines are parallel. The line of sight crosses both at the same slant. 70° is the angle from the vertical, which is the usual mix-up.
see: [geometry:geo-indirect]
---

## Up from level, down from level

- The {{elevation|angle of elevation}} is how far you tilt your eyes **up** from level.
- The {{depression|angle of depression}} is how far you tilt them **down** from level.

Both are measured from a level line, never from a wall or a pole. That is the one thing to watch.

If you look down at a boat at 20°, someone on the boat looks up at you at 20°. The two level lines are parallel, and one straight line of sight crosses both.

:::widget righttri
mode: sight
dist: 40
caption: You stand 40 meters away. As the angle grows, the height grows faster and faster.
:::

## Do not forget your eyes

You measure from your eyes, not from the ground. If your eyes are 1.6 meters up, add 1.6 to the height you work out.

## When you cannot measure the distance

A mountain's base is hidden inside it. You cannot walk to the point below the peak. So measure the angle **twice**, from two places.

Say you see the top at 30°. You walk 100 meters closer, and now it is at 45°. Let $h$ be the height and $x$ the distance still left.

- From the near spot: $\tan 45° = \dfrac{h}{x}$, so $h = x$.
- From the far spot: $\tan 30° = \dfrac{h}{x + 100}$.

Two equations, two unknowns. Put $x = h$ into the second:

$$h = (h + 100)\tan 30° \approx 0.577h + 57.7$$

So $0.423h \approx 57.7$ and $h \approx 137$ meters. Surveyors measured the great mountains of the world in this way.

## A plan for any of these problems

1. Draw a level line through the eye.
2. Draw the line of sight. Mark the angle **between the two**.
3. Close the triangle with a vertical line.
4. Use tangent if you have the level distance. Use sine or cosine if you have the slanted one.

:::example
title: From a window 18 meters up, you see the foot of a building across the street at a 35° angle of depression, and its top at a 25° angle of elevation. How tall is the building?

1. Draw a level line from your eye to the building. It splits the building into a lower part and an upper part.
   why: Both angles start from that line, so there are two right triangles that share it.
   uses: []

2. Lower triangle: $\tan 35° = \dfrac{18}{d}$, so $d = \dfrac{18}{\tan 35°} \approx 25.71$ meters.
   why: The lower part is 18 meters, the height of the window. It gives you the width of the street.
   uses: [pre-side]

3. Upper triangle: the height above the level line is $25.71\tan 25° \approx 11.99$ meters.
   why: The street's width is the adjacent side in both triangles.
   uses: [pre-side]

4. The building is $18 + 11.99 \approx 30.0$, so **about 30 meters** tall.
   why: Add the two parts.
   uses: []
:::

:::practice
q: You stand 60 meters from a tree and see its top at 22° above level. Your eyes are 1.7 meters up. How tall is the tree?
answer: $60\tan 22° \approx 24.24$. Add your eye height: $24.24 + 1.7 \approx$ **25.9 meters**.
:::

:::problems
q: The top of a flagpole is at 40° from a point 12 meters away on the ground. How tall is it?
answer: $12\tan 40° \approx$ **10.1 meters**.

q: A 90-meter tower is seen at an elevation of 15° from the ground. How far away is it?
answer: $\dfrac{90}{\tan 15°} \approx$ **336 meters**.

q: From a 50-meter cliff, a boat is at a 12° angle of depression. How far is it from the foot of the cliff?
answer: $\dfrac{50}{\tan 12°} \approx$ **235 meters**.

q: A 30-meter building has a 45-meter shadow. How high is the sun above the level?
answer: $\tan^{-1}\left(\tfrac{30}{45}\right) \approx$ **33.7°**.

q: A plane at 9,000 meters begins to come down at a steady 3° angle. How far from the runway, along the ground, must it start?
answer: $\dfrac{9000}{\tan 3°} \approx$ **171,730 meters**, about 172 km.

q: A drone is 80 meters from you in a straight line, at an elevation of 50°. How high is it?
answer: The 80 is the hypotenuse. $80\sin 50° \approx$ **61.3 meters**.

q: A lighthouse keeper 40 meters up sees a boat at a 10° angle of depression and later at 20°. How far did the boat travel toward the lighthouse?
answer: $\dfrac{40}{\tan 10°} \approx 226.9$ and $\dfrac{40}{\tan 20°} \approx 109.9$. The difference is **about 117 meters**.

q: You see a hilltop at 30°. You walk 200 meters closer and see it at 45°. How high is it?
answer: $h = (h + 200)\tan 30°$, so $h = \dfrac{200\tan 30°}{1 - \tan 30°} \approx$ **273 meters**.

q: A camera is 5 meters up on a pole, pointing at a spot 8 meters from the pole's foot. What is its angle of depression?
answer: $\tan^{-1}\left(\tfrac{5}{8}\right) \approx$ **32.0°**.

q: Two buildings are 25 meters apart. From the roof of the 20-meter one, the roof of the other is at 35° elevation. How tall is the other?
answer: $20 + 25\tan 35° \approx$ **37.5 meters**.

q: A ramp reaches a door 1.2 meters up. The rules say the angle may be at most 5°. What is the shortest ramp allowed?
answer: $\dfrac{1.2}{\sin 5°} \approx$ **13.8 meters**.

q: A student draws the 25° angle of depression between the line of sight and the cliff wall. What answer will be wrong, and why?
answer: **The distance.** The angle must be against the *level* line. Against the wall it would be $90 - 25$, so sine and cosine, or the tangent, get swapped.
:::
