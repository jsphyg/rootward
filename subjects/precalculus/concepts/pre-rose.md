---
id: pre-rose
title: Roses and hearts
prereqs: [pre-polgraph, pre-period]
big: Put a number inside or in front of a sine, and polar graphs turn into flowers and hearts.
recap: $r = a\sin(n\theta)$ and $r = a\cos(n\theta)$ are roses. If $n$ is odd there are $n$ petals. If $n$ is even there are $2n$. The curve $r = a + a\cos\theta$ is a heart shape called a cardioid.
check:
  q: How many petals does $r = 3\cos 4\theta$ have?
  options: ["4", "8", "3", "16"]
  answer: 1
  why: The number inside is even, so double it: 2 × 4 = 8. The 3 in front is only the length of a petal.
---

## Flowers from a formula

$r = \sin\theta$ is a plain circle. Put a number inside and see what grows.

:::widget polar
mode: curve
kind: rose
caption: The formula is r = 4 sin nθ. Try n = 2, 3, 4 and 5, and count the petals.
:::

These are called {{rose|roses}}. Each time the sine climbs from 0 to 1 and falls back to 0, the curve leaves the origin, reaches out and returns. That is one petal.

## Counting petals

- **$n$ odd: $n$ petals.**
- **$n$ even: $2n$ petals.**

**Why the difference?** In one full turn, $\sin n\theta$ makes $n$ waves. Each wave has a hump above zero and a hump below. So there are $2n$ humps, and each draws a petal.

A hump below zero has negative $r$, so its petal is drawn on the *opposite* side. If $n$ is even, that place is empty, and a new petal appears. If $n$ is odd, a petal is already there, and it is drawn a second time. So half as many show.

The number in front, $a$, is how long each petal is.

## Hearts

Add a constant and the curve changes completely. $r = a + b\cos\theta$ has a family name, *limaçon*, French for snail. Three things can happen.

| | shape |
|---|---|
| $\lvert a \rvert$ bigger than $\lvert b \rvert$ | an egg, sometimes with a dent |
| $\lvert a \rvert = \lvert b \rvert$ | a heart: a {{cardioid|cardioid}} |
| $\lvert a \rvert$ less than $\lvert b \rvert$ | a loop inside a loop |

:::widget polar
mode: curve
kind: heart
caption: The formula is r = 2 + a cos θ. At a = 2 you get the heart. Past 2, the distance goes negative for a while, and a small loop appears.
:::

**Why the inner loop?** When $b$ is bigger than $a$, there are angles where $r$ is negative. The curve goes through the origin and draws on the other side until $r$ is positive again.

Microphones that pick up sound mainly from the front have a pickup pattern shaped like a cardioid. They are sold as "cardioid microphones".

:::example
title: Describe $r = 5\cos 3\theta$: the number of petals, their length, and the directions of their tips.

1. $n = 3$ is odd, so there are 3 petals.
   why: The negative humps draw over the positive ones.
   uses: [pre-polgraph]

2. Each petal is 5 long.
   why: The cosine is at most 1.
   uses: []

3. The tips are where $\cos 3\theta = 1$: $3\theta = 0°, 360°, 720°$, so $\theta = 0°, 120°, 240°$.
   why: The tip is where $r$ is biggest.
   uses: [pre-period]

4. **Three petals of length 5, pointing at 0°, 120° and 240°.**
   why: They are evenly spaced, 360° divided by 3.
   uses: []
:::

:::practice
q: How many petals does $r = 2\sin 5\theta$ have, and how long are they?
answer: 5 is odd: **5** petals, each **2** long.
:::

:::problems
q: How many petals does $r = \sin 2\theta$ have?
answer: Even: $2 \times 2 =$ **4**.

q: How many petals does $r = 7\cos 3\theta$ have?
answer: Odd: **3**.

q: How long are the petals of $r = 7\cos 3\theta$?
answer: **7**

q: How many petals does $r = \cos 6\theta$ have?
answer: **12**

q: Can $r = a\sin n\theta$ have exactly 6 petals, for a whole number $n$?
answer: An odd $n$ gives an odd number. An even $n$ gives a multiple of 4. **No.**

q: Write a rose with 8 petals of length 3.
answer: $2n = 8$, so $n = 4$: **$r = 3\sin 4\theta$**, for example.

q: What shape is $r = 3 + 3\cos\theta$?
answer: The two numbers are equal: **a cardioid**.

q: What shape is $r = 1 + 2\sin\theta$?
answer: The first number is smaller: **a loop inside a loop**.

q: What shape is $r = 5 + 2\cos\theta$?
answer: The first number is bigger: **an egg shape with no loop**.

q: How far does the cardioid $r = 2 + 2\cos\theta$ reach at most, and in which direction?
answer: At 0°, $r =$ **4**, to the right.

q: Where does $r = 2 + 2\cos\theta$ touch the origin?
answer: Where $\cos\theta = -1$: at **180°**. That is the dent of the heart.

q: At which angles does the inner loop of $r = 1 + 2\cos\theta$ begin and end?
answer: $\cos\theta = -\tfrac{1}{2}$: **120° and 240°**.

q: Where does the first petal of $r = 4\sin 3\theta$ have its tip?
answer: $3\theta = 90°$: at **30°**.
:::
