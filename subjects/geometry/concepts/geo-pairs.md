---
id: geo-pairs
title: Angle pairs
prereqs: [geo-angles]
big: Some pairs of angles always fit together: to make a corner, to make a straight line, or across a crossing.
recap: Complementary angles add to 90°. Supplementary angles add to 180°. When two lines cross, the angles opposite each other (vertical angles) are equal.
check:
  q: Two lines cross. One of the angles is 40°. What is the angle directly across from it?
  options: ["140°", "40°", "50°", "320°"]
  answer: 1
  why: Angles across a crossing are vertical angles, and they are equal. 140° is the angle next to it.
---

## Two names to know

- {{complementary|Complementary}} angles add to **90°**. Together they make a square corner.
- {{supplementary|Supplementary}} angles add to **180°**. Together they make a straight line.

The angles do not have to touch. Only the sum matters.

## When two lines cross

:::widget geo
title: Turn one line
view: -5 5 -3.2 3.2
s: t | Tilt | 15 | 165 | 5 | 50 | °
pt: O = 0, 0 ; -
pt: A = 3, 0 ; -
pt: B = -3, 0 ; -
pt: C = 3 * cos(t), 3 * sin(t) ; -
pt: D = -3 * cos(t), -3 * sin(t) ; -
line: A B
line: C D
ang: A O C ; {t:0}°
ang: B O D ; {t:0}°
ang: C O B ; {180 - t:0}°
ang: D O A ; {180 - t:0}°
caption: Opposite angles always match. Neighbors always add to 180°.
:::

The opposite pairs are called {{vertical-angles|vertical angles}}. They are equal.

**Why?** Call one angle $x$. Its neighbor makes a straight line with it, so the neighbor is $180 - x$. The angle across is the neighbor of that neighbor: $180 - (180 - x) = x$.

:::example
title: Two vertical angles are 3x + 10 and 5x − 30. Find the angles.

1. Set them equal: $3x + 10 = 5x - 30$.
   why: Vertical angles are equal.
   uses: []

2. Solve: $40 = 2x$, so $x = 20$.
   why: Take 3x from both sides and add 30.
   uses: []

3. Each angle is **70°**.
   why: $3(20) + 10 = 70$.
   uses: []
:::

:::practice
q: Find the complement and the supplement of 35°.
answer: Complement $90 - 35 =$ **55°**. Supplement $180 - 35 =$ **145°**.
:::

:::problems
q: Find the complement of 62°.
answer: $90 - 62 =$ **28°**.

q: Find the supplement of 110°.
answer: $180 - 110 =$ **70°**.

q: Can an obtuse angle have a complement?
answer: **No.** It is already more than 90°.

q: Two lines cross and one angle is 125°. Find the other three.
answer: Across is **125°**. Each neighbor is $180 - 125 =$ **55°**.

q: Two supplementary angles are x and 3x. Find the larger one.
answer: $4x = 180$, so $x = 45$ and the larger is **135°**.

q: An angle is 20° more than its complement. Find it.
answer: $x + (x - 20) = 90$, so $x =$ **55°**.

q: An angle equals its supplement. What is it?
answer: $2x = 180$, so **90°**.

q: Vertical angles are 2x + 8 and 64. Find x.
answer: $2x + 8 = 64$, so $x =$ **28**.
:::
