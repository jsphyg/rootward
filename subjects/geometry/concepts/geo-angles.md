---
id: geo-angles
title: Angles and how to measure them
prereqs: [geo-points]
big: An angle is the opening between two rays that start at the same point, and we measure the opening in degrees.
recap: A full turn is 360°, a straight angle is 180° and a right angle is 90°. Acute angles are less than 90°. Obtuse angles are between 90° and 180°.
check:
  q: An angle measures 130°. What kind is it?
  options: ["Acute", "Right", "Straight", "Obtuse"]
  answer: 3
  why: 130° is more than a right angle and less than a straight line, so it is obtuse.
---

## A turn, not a length

Open a pair of scissors. The blades make an {{angle|angle}}. The point where they join is the {{vertex|vertex}}. The blades are the sides.

Longer blades do not make a bigger angle. Only the opening matters.

## Degrees

One full turn is cut into 360 equal parts. Each part is one **degree**, written 1°.

:::widget geo
title: Open the angle
view: -5 5 -1 4.6
s: t | Angle | 5 | 180 | 5 | 50 | °
pt: B = 0, 0 ; s
pt: C = 4, 0 ; s
pt: A = 4 * cos(t), 4 * sin(t) ; ne
ray: B C
ray: B A
ang: A B C ; {t:0}°
caption: At 90° the sides make a square corner. At 180° they make a straight line.
:::

| Kind | Size |
|---|---|
| acute | less than 90° |
| right | exactly 90° |
| obtuse | between 90° and 180° |
| straight | exactly 180° |

A small square at the vertex marks a right angle.

## Naming

$\angle ABC$ means the angle with its vertex at $B$. The vertex is always the **middle** letter.

## Pieces add up

If a ray splits an angle into two parts, the parts add to the whole.

:::example
title: Angle ABC is 75°. A ray BD splits it, and angle ABD is 28°. Find angle DBC.

1. The two parts add to the whole: $28 + x = 75$.
   why: The ray BD is inside the angle.
   uses: []

2. So the other part is **47°**.
   why: $75 - 28 = 47$.
   uses: []
:::

:::practice
q: How many degrees does the minute hand of a clock turn in 20 minutes?
answer: 20 minutes is a third of a full turn: $\dfrac{360}{3} =$ **120°**.
:::

:::problems
q: What kind of angle is 89°?
answer: **Acute.**

q: In angle PQR, which letter is the vertex?
answer: **Q**, the middle letter.

q: How many degrees is a quarter turn?
answer: $360 \div 4 =$ **90°**.

q: A ray splits an angle of 100° into two parts. One is 36°. Find the other.
answer: $100 - 36 =$ **64°**.

q: Two parts of an angle are 45° and 62°. Find the whole.
answer: $45 + 62 =$ **107°**.

q: An angle of x and an angle of 2x together make 90°. Find x.
answer: $3x = 90$, so $x =$ **30°**.

q: What angle do clock hands make at 2 o'clock?
answer: Each hour is $360 \div 12 = 30$ degrees, so **60°**.

q: Five equal angles fill a full turn. How big is each?
answer: $360 \div 5 =$ **72°**.
:::
