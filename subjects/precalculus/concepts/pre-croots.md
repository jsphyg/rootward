---
id: pre-croots
title: Roots of a complex number
prereqs: [pre-demoivre]
big: Every number except zero has exactly $n$ different $n$th roots, spread evenly around a circle.
recap: To find the $n$th roots of a number with length $r$ and angle $\theta$, take the $n$th root of the length and divide the angle by $n$. Then keep adding $\dfrac{360°}{n}$ until you have $n$ of them. They form a regular polygon.
check:
  q: The cube roots of 8 lie on a circle. How far apart are they in angle?
  options: ["90°", "60°", "120°", "8°"]
  answer: 2
  why: There are three cube roots, evenly spaced around a full turn: 360° ÷ 3 = 120°. One of them is 2, on the positive real axis.
---

## Three cube roots of 8

What number cubed gives 8? You say 2. That is right, but it is only one of three.

Think in lengths and angles. The number 8 has length 8 and angle 0°. A cube root $z$ must have

- length cubed equal to 8, so the length is 2;
- three times its angle equal to 0°, **or 360°, or 720°**.

An angle of 360° also points along the positive axis. So the angle of $z$ may be 0°, 120° or 240°.

There are three cube roots, all of length 2: one is the ordinary 2, and the other two are off the real line.

:::widget cplx
mode: roots
caption: These are the roots of 1. However many there are, they always form a regular polygon with one corner at 1.
:::

## The recipe

To find the $n$th roots of a number with length $r$ and angle $\theta$:

1. Take the ordinary $n$th root of the length: $\sqrt[n]{r}$.
2. First angle: $\dfrac{\theta}{n}$.
3. Step: $\dfrac{360°}{n}$. Add it until you have $n$ roots.

**Why stop at $n$?** After $n$ steps you have added a full 360° and you are back at the first one.

## Checking

The roots of a real number come in mirror pairs across the real axis. If you have found one that is not real, its conjugate should be there too. And all of the roots add to zero, because they balance around the center.

## Roots of 1

The solutions of $z^n = 1$ are called the {{unity|roots of unity}}. For $n = 4$ they are $1, i, -1, -i$. They turn up in signal processing, where they are used to split a sound into its pure notes.

This also settles a matter from algebra. $z^3 = 8$ is a polynomial equation of degree 3. A degree 3 equation should have 3 solutions. Now you can see all of them.

:::example
title: Find all three cube roots of 8 in the form $a + bi$.

1. 8 has length 8 and angle 0°.
   why: It is on the positive real axis.
   uses: []

2. Each root has length $\sqrt[3]{8} = 2$.
   why: Cubing the root must give a length of 8.
   uses: [pre-demoivre]

3. The angles are 0°, 120° and 240°.
   why: Start at $0 \div 3$ and step by $360 \div 3$.
   uses: [pre-demoivre]

4. $2(\cos 120° + i\sin 120°) = -1 + \sqrt{3}\,i$, and $2(\cos 240° + i\sin 240°) = -1 - \sqrt{3}\,i$.
   why: Use the exact values.
   uses: []

5. The roots are **$2$, $-1 + \sqrt{3}\,i$ and $-1 - \sqrt{3}\,i$**.
   why: They add to $2 - 1 - 1 = 0$, as roots should.
   uses: []
:::

:::practice
q: Find both square roots of $-9$.
answer: $-9$ has length 9 and angle 180°. The roots have length 3 and angles 90° and 270°: **$3i$ and $-3i$**.
:::

:::problems
q: How many fifth roots does 7 have?
answer: **5**

q: How far apart in angle are the sixth roots of a number?
answer: $360 \div 6 =$ **60°**.

q: Find all four fourth roots of 1.
answer: Angles 0°, 90°, 180°, 270°: **$1$, $i$, $-1$ and $-i$**.

q: Find all four fourth roots of 16.
answer: Length 2, same angles: **$2$, $2i$, $-2$ and $-2i$**.

q: Find both square roots of $i$.
answer: Length 1, angles 45° and 225°: **$\tfrac{\sqrt{2}}{2} + \tfrac{\sqrt{2}}{2}i$ and $-\tfrac{\sqrt{2}}{2} - \tfrac{\sqrt{2}}{2}i$**.

q: Find the three cube roots of $-1$.
answer: Length 1, angles 60°, 180°, 300°: **$\tfrac{1}{2} + \tfrac{\sqrt{3}}{2}i$, $-1$ and $\tfrac{1}{2} - \tfrac{\sqrt{3}}{2}i$**.

q: What are the angles of the three cube roots of $27i$?
answer: $90 \div 3 = 30$, then add 120 each time: **30°, 150° and 270°**.

q: Find those three cube roots.
answer: Length 3: **$\tfrac{3\sqrt{3}}{2} + \tfrac{3}{2}i$, $-\tfrac{3\sqrt{3}}{2} + \tfrac{3}{2}i$ and $-3i$**.

q: Solve $z^3 = 1$. How many of the solutions are real?
answer: The angles are 0°, 120° and 240°. Only the one at 0° is real: **1**.

q: One sixth root of a real number is $2(\cos 20° + i\sin 20°)$. Is that possible?
answer: The number's angle would be $6 \times 20° = 120°$. Real numbers have angle 0° or 180°. **No.**

q: What shape do the eighth roots of 5 make?
answer: **A regular octagon**, eight corners evenly spaced.

q: What do all of the fifth roots of 1 add up to?
answer: They balance around the center: **0**.
:::
