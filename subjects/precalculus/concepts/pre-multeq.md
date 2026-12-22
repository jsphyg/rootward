---
id: pre-multeq
title: Equations with a number inside
prereqs: [pre-basiceq, pre-period]
big: If the angle inside is $2x$, the wave runs twice as fast, so there are twice as many answers.
recap: Solve for the whole inside first, and write all of its answers with $+\,2\pi k$. Only then divide by the number inside. Divide the $2\pi k$ too. Then list the values of $k$ that land in the range you want.
check:
  q: How many solutions does $\sin 3x = \tfrac{1}{2}$ have from 0 to $2\pi$?
  options: ["6", "2", "3", "1"]
  answer: 0
  why: $\sin 3x$ makes three full waves in that range. Each wave crosses the height ½ twice. That is 3 × 2 = 6.
---

## A faster wheel

$\sin x = \tfrac{1}{2}$ has two answers in one turn. What about $\sin 2x = \tfrac{1}{2}$?

As $x$ goes from 0 to $2\pi$, the inside, $2x$, goes from 0 to $4\pi$. That is *two* turns. So there are four answers.

:::widget graph
title: More waves, more answers
x: 0 6.3
y: -1.4 1.4
pi: yes
h: 200
fn: sin(a * x) ; cv
fn: 0.5 ; sec
s: a | Number inside | 1 | 5 | 1 | 2
read: From 0 to 2π there are {a} full waves, so sin({a}x) = ½ has <b>{2 * a}</b> answers.
caption: Count the crossings. Each full wave gives two.
:::

## The safe order

1. Give the inside a name: $u = 2x$.
2. Solve for $u$, and write **all** answers with $2\pi k$.
3. **Then** divide by the number, every term of it.
4. List the ones in range.

For $\sin 2x = \tfrac{1}{2}$:

$$2x = \frac{\pi}{6} + 2\pi k \qquad \text{or} \qquad 2x = \frac{5\pi}{6} + 2\pi k$$

$$x = \frac{\pi}{12} + \pi k \qquad \text{or} \qquad x = \frac{5\pi}{12} + \pi k$$

Now try $k = 0$ and $k = 1$: the answers are $\tfrac{\pi}{12}, \tfrac{5\pi}{12}, \tfrac{13\pi}{12}, \tfrac{17\pi}{12}$.

## The mistake to avoid

If you divide first and add $2\pi$ afterwards, you lose half of the answers. You would get only $\tfrac{\pi}{12}$ and $\tfrac{5\pi}{12}$, because $\tfrac{\pi}{12} + 2\pi$ is out of range.

**Why must the $2\pi k$ be divided?** The copies are one *period* apart, and the period of $\sin 2x$ is $\pi$, not $2\pi$.

## With a shift too

$\cos\left(3x - \tfrac{\pi}{2}\right) = 0$ works the same way. Solve for the whole inside. Then undo it: add, then divide.

:::example
title: The depth of water at a dock is $d = 4\cos\left(\tfrac{\pi}{6}t\right) + 8$ feet, $t$ hours after midnight. When, during the 24 hours, is it 10 feet deep?

1. $4\cos\left(\dfrac{\pi}{6}t\right) = 2$, so $\cos\left(\dfrac{\pi}{6}t\right) = \dfrac{1}{2}$.
   why: Get the cosine alone.
   uses: [pre-basiceq]

2. $\dfrac{\pi}{6}t = \dfrac{\pi}{3} + 2\pi k$ or $\dfrac{\pi}{6}t = -\dfrac{\pi}{3} + 2\pi k$.
   why: Two points on the circle have across distance one half. Write every copy.
   uses: [pre-basiceq]

3. Multiply by $\dfrac{6}{\pi}$: $t = 2 + 12k$ or $t = -2 + 12k$.
   why: The copies are now 12 hours apart, which is the period.
   uses: [pre-period]

4. In range: $t = 2, 14$ and $t = 10, 22$.
   why: Use $k = 0, 1$ in the first and $k = 1, 2$ in the second.
   uses: []

5. The water is 10 feet deep at **2 a.m., 10 a.m., 2 p.m. and 10 p.m.**
   why: Two waves in a day, two crossings each.
   uses: []
:::

:::practice
q: Solve $\cos 2x = 1$ from 0 up to, but not including, $2\pi$.
answer: $2x = 2\pi k$, so $x = \pi k$. In range: **0 and $\pi$**.
:::

:::problems
q: How many solutions does $\cos 4x = 0.3$ have from 0 to $2\pi$?
answer: 4 waves, 2 crossings each: **8**.

q: Solve $\sin 2x = 1$ from 0 to $2\pi$.
answer: $2x = \tfrac{\pi}{2} + 2\pi k$, so $x = \tfrac{\pi}{4} + \pi k$: **$\tfrac{\pi}{4}$ and $\tfrac{5\pi}{4}$**.

q: Solve $\cos 2x = 0$ from 0 to $2\pi$.
answer: $2x = \tfrac{\pi}{2} + \pi k$, so $x = \tfrac{\pi}{4} + \tfrac{\pi}{2}k$: **$\tfrac{\pi}{4}, \tfrac{3\pi}{4}, \tfrac{5\pi}{4}, \tfrac{7\pi}{4}$**.

q: Solve $\tan 3x = 0$ from 0 to $\pi$.
answer: $3x = \pi k$, so $x = \tfrac{\pi}{3}k$: **$0, \tfrac{\pi}{3}, \tfrac{2\pi}{3}, \pi$**.

q: Solve $\sin\tfrac{x}{2} = \tfrac{1}{2}$ from 0 to $2\pi$.
answer: $\tfrac{x}{2} = \tfrac{\pi}{6}$ or $\tfrac{5\pi}{6}$: **$\tfrac{\pi}{3}$ and $\tfrac{5\pi}{3}$**.

q: Solve $\cos\tfrac{x}{2} = 0$ from 0 to $2\pi$.
answer: $\tfrac{x}{2} = \tfrac{\pi}{2}$: **$\pi$**. The slow wave crosses zero only once here.

q: Solve $2\sin 2x = \sqrt{3}$ from 0 to $\pi$.
answer: $2x = \tfrac{\pi}{3}$ or $\tfrac{2\pi}{3}$: **$\tfrac{\pi}{6}$ and $\tfrac{\pi}{3}$**.

q: Give all solutions of $\sin 5x = 0$.
answer: $5x = \pi k$: **$x = \tfrac{\pi}{5}k$**, for every whole number $k$.

q: Solve $\tan 2x = 1$ from 0 to $\pi$.
answer: $2x = \tfrac{\pi}{4} + \pi k$, so $x = \tfrac{\pi}{8} + \tfrac{\pi}{2}k$: **$\tfrac{\pi}{8}$ and $\tfrac{5\pi}{8}$**.

q: Solve $\cos\left(x - \tfrac{\pi}{3}\right) = 1$ from 0 to $2\pi$.
answer: The inside is 0: **$\tfrac{\pi}{3}$**.

q: Solve $\sin\left(2x + \tfrac{\pi}{2}\right) = 0$ from 0 to $\pi$.
answer: $2x + \tfrac{\pi}{2} = \pi k$, so $x = \tfrac{\pi}{2}k - \tfrac{\pi}{4}$: **$\tfrac{\pi}{4}$ and $\tfrac{3\pi}{4}$**.

q: A light flickers with brightness $5 + 5\sin(8\pi t)$, with $t$ in seconds. How many times is it completely dark in one second?
answer: The wave repeats $8\pi \div 2\pi$, which is 4 times a second, with one bottom each time: **4**.

q: Someone solves $\sin 2x = 0$ and finds only 0 and $\pi$ from 0 up to $2\pi$. Which are missing?
answer: $2x = \pi k$, so $x = \tfrac{\pi}{2}k$. Missing: **$\tfrac{\pi}{2}$ and $\tfrac{3\pi}{2}$**.
:::
