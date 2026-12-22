---
id: geo-density
title: Using geometry on real things
prereqs: [geo-prismvol, algebra:alg-ratio]
big: Model a real object as a simple shape, then use its area or volume to answer a practical question.
recap: Density = mass ÷ volume (or people ÷ area). So mass = density × volume.
check:
  q: A block of 20 cubic cm has a mass of 54 g. What is its density?
  options: ["1080 g per cubic cm", "2.7 g per cubic cm", "0.37 g per cubic cm", "34 g per cubic cm"]
  answer: 1
  why: Mass divided by volume: 54 ÷ 20 = 2.7.
---

## Pick a shape that is close enough

A tree trunk is nearly a cylinder. A pile of sand is nearly a cone. The answer is an estimate, and an estimate is often all you need.

## Density

{{density|Density}} says how much is packed into each unit:

$$\text{density} = \frac{\text{mass}}{\text{volume}}$$

People per square mile is a density too, using area.

:::widget geo
title: A fish tank
view: -1 13 -1 8
s: w | Water depth | 1 | 6 | 0.5 | 4
pt: A = 0, 0 ; -
pt: B = 10, 0 ; -
pt: C = 10, 6 ; -
pt: D = 0, 6 ; -
pt: E = 0, w ; -
pt: F = 10, w ; -
poly: A B F E
seg: A B
seg: B C
seg: A D
seg: E F ; cv
read: Tank 100 cm by 40 cm, depth {10 * w:0} cm: <b>{40 * w:0} liters</b>, about {40 * w:0} kg of water.
caption: Water is 1 kg for each liter.
:::

## A method

1. Choose the shape.
2. Gather measures in **matching units**.
3. Compute the area or volume.
4. Multiply or divide by the rate.
5. Ask whether the size of the answer makes sense.

:::example
title: A concrete path is 20 m long, 1.5 m wide and 10 cm thick. Concrete costs 150 dollars per cubic meter. What does it cost?

1. 10 cm = 0.1 m.
   why: Match the units.
   uses: []

2. $V = 20 \times 1.5 \times 0.1 = 3$ cubic m.
   why: A thin box.
   uses: [geo-prismvol]

3. **450 dollars.**
   why: $3 \times 150$.
   uses: [algebra:alg-ratio]
:::

:::practice
q: A town has 12,000 people on 8 square miles. Density?
answer: $12000 \div 8 =$ **1500** people per square mile.
:::

:::problems
q: Density 8 g per cubic cm, volume 5.
answer: **40 g**.

q: Mass 300 g, density 2. Volume?
answer: **150 cubic cm**.

q: A cube of edge 10 cm with mass 600 g. Density?
answer: **0.6** g per cubic cm.

q: Will it float in water (density 1)?
answer: **Yes**, 0.6 is less than 1.

q: A floor 4 m by 5 m, tiles of 0.25 square m. Tiles needed?
answer: **80**.

q: A trunk of radius 0.5 m and height 10 m. Volume?
answer: **$2.5\pi$** cubic m, about 7.85.

q: A cone of sand has radius 3 m and height 2 m. Volume?
answer: **$6\pi$** cubic m.
:::
