---
id: pre-pythag
title: The Pythagorean theorem
prereqs: [algebra:alg-root]
big: In a right triangle, the squares of the two short sides add up to the square of the long side.
recap: In a right triangle with short sides $a$ and $b$ and longest side $c$, $a^2 + b^2 = c^2$. The longest side, called the hypotenuse, is across from the right angle. To find a short side, subtract instead of adding.
check:
  q: A right triangle has a hypotenuse of 13 and one short side of 5. How long is the other short side?
  options: ["$\sqrt{194}$", "8", "12", "144"]
  answer: 2
  why: The hypotenuse is the longest side, so subtract: 169 − 25 = 144, and the root is 12. Adding gives $\sqrt{194}$, which is longer than the hypotenuse. 8 subtracts before squaring. 144 is not rooted yet.
same: [geometry:geo-pythag]
---

## A shortcut across a field

You walk 3 blocks east and 4 blocks north. A bird flies straight from your start to your end. How far does it fly?

Not 7. The straight path is shorter. It is 5 blocks.

The two streets and the bird's path make a triangle with a {{right-angle|right angle}} at the corner. In every such triangle, the three sides obey one rule:

$$a^2 + b^2 = c^2$$

- $a$ and $b$ are the two short sides, called the *legs*.
- $c$ is the longest side, the {{hypotenuse|hypotenuse}}. It is always across from the right angle.

Here $3^2 + 4^2 = 9 + 16 = 25$, and $\sqrt{25} = 5$.

## Why it is true

Take a big square with side $a + b$. Put four copies of the triangle inside it, one in each corner. The space left in the middle is a tilted square with side $c$.

The area of the big square can be written two ways.

- As a whole: $(a + b)^2 = a^2 + 2ab + b^2$.
- In pieces: four triangles of $\tfrac{1}{2}ab$ each, plus the middle: $2ab + c^2$.

Both are the same area. Take away $2ab$ from each and you are left with $a^2 + b^2 = c^2$.

## Finding any side

| You want | Do this |
|---|---|
| the long side | $c = \sqrt{a^2 + b^2}$ |
| a short side | $a = \sqrt{c^2 - b^2}$ |

**Add for the long side. Subtract for a short one.** A quick check: the hypotenuse must come out longest. It must also be shorter than the two legs put together.

**A common mistake** is to say $\sqrt{9 + 16} = 3 + 4$. The root of a sum is not the sum of the roots. Add first, then take the root.

## Triangles worth knowing

A few right triangles have three whole-number sides. They turn up all the time.

- 3, 4, 5
- 5, 12, 13
- 8, 15, 17
- 7, 24, 25

Any multiple works too: 6, 8, 10 is the first one doubled.

## It works backwards

If three sides fit $a^2 + b^2 = c^2$, the triangle has a right angle. Builders use this. Measure 3 feet along one wall and 4 feet along the other. If the gap between the marks is exactly 5 feet, the corner is square.

Geometry has more on this: [[geometry:geo-pythag|the Pythagorean theorem and why it is true]].

:::example
title: A 10-foot ladder leans on a wall with its foot 6 feet out. How high does it reach? If you pull the foot out to 8 feet, how far does the top drop?

1. The ladder is the hypotenuse, because it is across from the right angle where the wall meets the ground.
   why: Always find the longest side first.
   uses: []

2. Height: $\sqrt{10^2 - 6^2} = \sqrt{100 - 36} = \sqrt{64} = 8$ feet.
   why: You want a short side, so subtract.
   uses: [algebra:alg-root]

3. After the pull: $\sqrt{10^2 - 8^2} = \sqrt{36} = 6$ feet.
   why: The ladder is still 10 feet long. Only the foot has moved.
   uses: [algebra:alg-root]

4. The top drops **2 feet**.
   why: It was at 8 feet and is now at 6.
   uses: []
:::

:::practice
q: The legs of a right triangle are 9 and 12. Find the hypotenuse.
answer: $\sqrt{81 + 144} = \sqrt{225} =$ **15**. It is the 3, 4, 5 triangle times 3.
:::

:::problems
q: The legs are 6 and 8. Find the hypotenuse.
answer: $\sqrt{36 + 64} =$ **10**.

q: The legs are 1 and 1. Find the hypotenuse.
answer: $\sqrt{1 + 1} =$ **$\sqrt{2}$**, about 1.41.

q: The legs are 2 and 3. Find the hypotenuse.
answer: $\sqrt{4 + 9} =$ **$\sqrt{13}$**, about 3.61.

q: The hypotenuse is 17 and one leg is 8. Find the other leg.
answer: $\sqrt{289 - 64} = \sqrt{225} =$ **15**.

q: The hypotenuse is 2 and one leg is 1. Find the other leg.
answer: $\sqrt{4 - 1} =$ **$\sqrt{3}$**.

q: The hypotenuse is 7 and one leg is 5. Find the other leg.
answer: $\sqrt{49 - 25} = \sqrt{24} =$ **$2\sqrt{6}$**, about 4.90.

q: Do sides 9, 40 and 41 make a right triangle?
answer: $81 + 1600 = 1681 = 41^2$. **Yes.**

q: Do sides 5, 6 and 8 make a right triangle?
answer: $25 + 36 = 61$, but $8^2 = 64$. **No.**

q: A screen is 32 inches wide and 24 inches tall. How long is its diagonal?
answer: $\sqrt{1024 + 576} = \sqrt{1600} =$ **40 inches**.

q: A square has a diagonal of 10. How long is its side?
answer: $s^2 + s^2 = 100$, so $s^2 = 50$ and $s =$ **$5\sqrt{2}$**, about 7.07.

q: One leg of a right triangle is $x$ and the hypotenuse is 1. Write the other leg.
answer: **$\sqrt{1 - x^2}$**

q: A box is 3 by 4 at the base and 12 high. How long is the line from a bottom corner to the opposite top corner?
answer: The diagonal of the base is 5. Now use 5 and 12: $\sqrt{25 + 144} =$ **13**.
:::
