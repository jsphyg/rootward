---
id: pre-secgraph
title: Graphs of secant and cosecant
prereqs: [pre-recip, pre-tangraph, pre-coswave]
big: Flip a wave upside down, value by value, and you get a row of U shapes.
recap: To draw $y = \sec x$, sketch $\cos x$ first. Where the cosine is 1 or $-1$, the two touch. Where the cosine is 0, the secant has a vertical asymptote. In between, small cosines become big secants. Cosecant is built the same way from sine.
check:
  q: Where does $y = \csc x$ have vertical asymptotes?
  options: ["Where $\cos x = 0$", "Where $\sin x = 0$", "Where $\sin x = 1$", "Nowhere"]
  answer: 1
  why: Cosecant is 1 over sine, so it has no value when the sine is 0. Where the sine is 1, the cosecant is 1 too, and the graphs touch. $\cos x = 0$ gives the walls of the secant.
---

## Flipping a wave

Take each height of the cosine wave and divide 1 by it.

| $\cos x$ | 1 | 0.5 | 0.1 | 0.01 | 0 |
|---|---|---|---|---|---|
| $\sec x$ | 1 | 2 | 10 | 100 | no value |

*Notice: the smaller the cosine, the bigger the secant.*

So where the wave is at its top, the two graphs touch. As the wave slides toward zero, the secant shoots up. Where the wave is exactly zero, there is a wall.

:::widget graph
title: The wave and its flip
x: -1.9 8.1
y: -5 5
pi: yes
fn: cos(x) ; tan
fn: 1 / cos(x) ; cv
vline: pi / 2
vline: 3 * pi / 2
vline: 5 * pi / 2
vline: 0 - pi / 2
s: a | Angle x | -1.5 | 7.8 | 0.1 | 1
dot: a, cos(a)
dot: a, 1 / cos(a)
read: cos({a}) = {cos(a)}, so sec({a}) = 1 ÷ {cos(a)} = <b>{1 / cos(a)}</b>
caption: The dashed wave is cosine. The U shapes are secant. They touch at the tops and the bottoms.
:::

## How to sketch it

1. Draw the cosine wave lightly.
2. Draw a wall wherever the wave crosses zero.
3. Put a U on every top, opening up. Put an upside-down U on every bottom.

For $y = \csc x$, do exactly the same with the **sine** wave.

## What you can read from it

- **No heights between $-1$ and 1.** The graph has a band through the middle that it never enters. A number of size 1 or less flips to size 1 or more.
- **The period is $2\pi$**, the same as the wave underneath.
- Secant is even, like cosine. Cosecant is odd, like sine.

With a stretch, such as $y = 3\sec(2x)$, sketch $3\cos(2x)$ first. The walls and the touching points follow it.

## And cotangent

$\cot x = \dfrac{\cos x}{\sin x}$ looks like the tangent graph in a mirror. Its walls are where $\sin x = 0$, at $0, \pi, 2\pi$. Its zeros are at $\tfrac{\pi}{2}, \tfrac{3\pi}{2}$. Its period is $\pi$, and every piece *falls*.

:::example
title: For $y = 2\csc(\pi x)$, find the period, the walls from 0 to 2 and the lowest point of the U that opens up.

1. The wave underneath is $2\sin(\pi x)$, with period $\dfrac{2\pi}{\pi} = 2$.
   why: The flip has the same period as its wave.
   uses: [pre-recip]

2. The walls are where $\sin(\pi x) = 0$: at $x = 0$, 1 and 2.
   why: You cannot divide by 0.
   uses: [pre-tangraph]

3. The wave is at its top when $\pi x = \dfrac{\pi}{2}$, at $x = \dfrac{1}{2}$. Its height there is 2.
   why: The U sits on the top of the wave.
   uses: []

4. So the lowest point of that U is **$\left(\tfrac{1}{2}, 2\right)$**.
   why: $2\csc\frac{\pi}{2} = 2 \times 1 = 2$.
   uses: [pre-recip]
:::

:::practice
q: Where are the walls of $y = \sec x$ from 0 to $2\pi$?
answer: Where $\cos x = 0$: **$\tfrac{\pi}{2}$ and $\tfrac{3\pi}{2}$**.
:::

:::problems
q: What is $\sec 0$?
answer: $\tfrac{1}{1} =$ **1**.

q: What is $\csc\tfrac{\pi}{2}$?
answer: **1**

q: What is $\sec\pi$?
answer: **$-1$**

q: Where are the walls of $y = \csc x$ from 0 to $2\pi$, counting both ends?
answer: **0, $\pi$ and $2\pi$**

q: What is the period of $y = \sec(3x)$?
answer: **$\tfrac{2\pi}{3}$**

q: What is the period of $y = \cot(2x)$?
answer: Cotangent's own period is $\pi$: **$\tfrac{\pi}{2}$**.

q: Can $\csc x = 0.3$?
answer: **No.** It is never between $-1$ and 1.

q: Can $\sec x = 0$?
answer: **No.** 1 divided by something is never 0.

q: Where does $y = 4\sec x$ have its lowest point near $x = 0$?
answer: On the top of $4\cos x$: **$(0, 4)$**.

q: Where is the first wall of $y = \sec(2x)$ to the right of 0?
answer: $2x = \tfrac{\pi}{2}$: **$x = \tfrac{\pi}{4}$**.

q: Which heights does $y = 3\csc x$ never take?
answer: **Those between $-3$ and 3**

q: The graphs of $\cos x$ and $\sec x$ touch. At which heights?
answer: Where a number equals its own flip: **1 and $-1$**.
:::
