---
id: pre-vecuse
title: Boats, planes and pulls
prereqs: [pre-vecadd, pre-direction]
big: When two motions or two forces act at once, add them as arrows to see what really happens.
recap: Write each speed or force as a vector, split into parts. Add the parts. Then turn the sum back into a length and a direction. For a plane, the velocity over the ground is the velocity through the air plus the velocity of the wind.
check:
  q: A boat points straight across a river at 4 mph. The current pushes it downstream at 3 mph. How fast does it move over the ground?
  options: ["7 mph", "1 mph", "3.5 mph", "5 mph"]
  answer: 3
  why: The two motions are at a right angle, so the total speed is $\sqrt{16 + 9} = 5$. Adding gives 7, but that is right only when both point the same way.
---

## The boat that ends up downstream

You row straight across a river at 4 miles per hour. The river flows at 3. You point at the tree directly opposite. You do not reach the tree. You land downstream.

Two motions happen at the same time. Your real path is their sum.

$$\langle 0, 4 \rangle + \langle 3, 0 \rangle = \langle 3, 4 \rangle$$

Your speed over the ground is 5, and you drift at $\tan^{-1}\left(\tfrac{4}{3}\right) \approx 53°$ from the bank.

**A surprise:** the current does not change how long the crossing takes. Only the 4 carries you across. The 3 only carries you sideways.

## The routine

1. **Draw** each arrow.
2. **Split** each into across and up. Watch the angles.
3. **Add** the acrosses. Add the ups.
4. **Put back together:** length and direction.

## Planes and wind

- *Airspeed and heading:* how the plane moves through the air, and where its nose points.
- *Wind:* how the air itself moves.
- *Ground speed and track:* how the plane really moves over the earth.

$$\text{ground} = \text{air} + \text{wind}$$

Note that a wind is named for where it comes *from*. A north wind blows toward the south.

## Forces that balance

If something hangs still, all of the forces on it add to zero. That gives two equations, one for across and one for up.

A sign hangs from two ropes. The two sideways pulls must cancel. The two upward pulls must together equal the weight. Two equations are enough to find two unknown pulls.

:::example
title: A plane heads due north at 200 mph. A wind of 40 mph blows *toward* the southeast (45° south of east). Find the plane's ground speed and its true direction.

1. Air: $\langle 0, 200 \rangle$.
   why: Due north is straight up.
   uses: []

2. Wind: direction $-45°$, so $\langle 40\cos(-45°), 40\sin(-45°) \rangle \approx \langle 28.28, -28.28 \rangle$.
   why: Southeast is right and down.
   uses: []

3. Ground: $\langle 28.28, 171.72 \rangle$.
   why: Add the matching parts.
   uses: [pre-vecadd]

4. Speed: $\sqrt{28.28^2 + 171.72^2} \approx 174.0$ mph.
   why: The length of the sum.
   uses: [pre-direction]

5. Angle: $\tan^{-1}\left(\dfrac{171.72}{28.28}\right) \approx 80.6°$ from east.
   why: Both parts are positive, so the calculator's angle is right.
   uses: [pre-direction]

6. So **about 174 mph, about 9.4° east of north**.
   why: $90 - 80.6 = 9.4$. The wind slowed the plane and pushed it east.
   uses: []
:::

:::practice
q: You walk north at 1.5 meters per second across the deck of a ship. The ship sails east at 8 meters per second. How fast do you move over the sea?
answer: $\sqrt{1.5^2 + 8^2} = \sqrt{66.25} \approx$ **8.1 meters per second**.
:::

:::problems
q: A boat heads across a river at 5 m/s, and the current is 2 m/s. Find its speed over the ground.
answer: $\sqrt{29} \approx$ **5.4 m/s**.

q: That river is 100 meters wide. How long does the crossing take?
answer: Only the 5 counts: **20 seconds**.

q: How far downstream does it land?
answer: $2 \times 20 =$ **40 meters**.

q: Two people pull a crate with 50 newtons each, at a right angle to each other. How strong is the total pull?
answer: $\sqrt{2500 + 2500} = 50\sqrt{2} \approx$ **70.7 newtons**.

q: Forces of 30 newtons east and 40 newtons north act on a ball. Find the size and direction of the total.
answer: **50 newtons at about 53.1° north of east**

q: What single force would hold that ball still?
answer: The opposite: **50 newtons, about 53.1° south of west**.

q: A plane flies east at 300 mph with a wind of 50 mph toward the north. Find its ground speed.
answer: $\sqrt{90000 + 2500} \approx$ **304 mph**.

q: How many degrees north of east does it actually travel?
answer: $\tan^{-1}\left(\tfrac{50}{300}\right) \approx$ **9.5°**.

q: Two forces of 10 newtons act at 60° to each other. How strong is the total?
answer: Put one along the x-axis: $\langle 10, 0 \rangle + \langle 5, 5\sqrt{3} \rangle = \langle 15, 5\sqrt{3} \rangle$. Length $\sqrt{225 + 75} =$ **$10\sqrt{3}$**, about 17.3.

q: A 100-newton sign hangs from two ropes, each 30° above the level. How hard does each rope pull?
answer: Each lifts $T\sin 30° = 0.5T$. Together $2 \times 0.5T = 100$, so $T =$ **100 newtons**. A flat rope must pull very hard.

q: The same sign hangs from two ropes at 60° above the level. How hard does each pull?
answer: $2T\sin 60° = 100$, so $T = \dfrac{100}{\sqrt{3}} \approx$ **57.7 newtons**.

q: You row at 4 mph and the current is 3 mph. To land straight across, you must point partly upstream. At what angle upstream from straight across?
answer: The upstream part of your rowing must cancel the current: $4\sin\theta = 3$, so $\theta = \sin^{-1}(0.75) \approx$ **48.6°**.
:::
