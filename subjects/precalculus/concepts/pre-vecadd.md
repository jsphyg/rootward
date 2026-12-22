---
id: pre-vecadd
title: Adding and scaling vectors
prereqs: [pre-vector]
big: Follow one arrow, then the next, and the straight line from start to finish is their sum.
recap: To add vectors, add their matching parts: $\langle 1, 2 \rangle + \langle 3, 5 \rangle = \langle 4, 7 \rangle$. In a picture, put the second arrow at the tip of the first. Multiplying a vector by a number stretches it. A negative number also turns it around.
check:
  q: What is $\langle 4, -1 \rangle - \langle 2, 3 \rangle$?
  options: ["$\langle 6, 2 \rangle$", "$\langle 2, 2 \rangle$", "$\langle -2, 4 \rangle$", "$\langle 2, -4 \rangle$"]
  answer: 3
  why: Take away part by part: 4 − 2 = 2 and −1 − 3 = −4. Adding gives ⟨6, 2⟩. Doing it in the opposite order gives ⟨−2, 4⟩.
---

## Two walks make one

You walk 3 blocks east and 1 north. Then you walk 2 east and 3 north. Where are you?

5 blocks east and 4 north. You added the easts and you added the norths.

$$\langle 3, 1 \rangle + \langle 2, 3 \rangle = \langle 5, 4 \rangle$$

That is all there is to adding vectors: **add the matching parts.**

## Tip to tail

Draw the first arrow. Start the second one where the first one ends. Now draw an arrow from the very beginning to the very end. That is the sum, called the {{resultant|resultant}}.

:::widget vec
mode: add
caption: The teal arrow is ⟨3, 1⟩. The orange arrow starts at its tip. The green one is the sum.
:::

The order does not matter. East then north, or north then east, you end at the same corner.

**The lengths do not just add up.** Walk 3 east and 4 north and you are 5 away, not 7. The lengths add only when both arrows point the same way.

## Stretching

Multiply a vector by a number and you multiply each part.

$$3\langle 2, -1 \rangle = \langle 6, -3 \rangle$$

- 3 times: three times as long, same direction.
- $\tfrac{1}{2}$ times: half as long.
- $-1$ times: the same length, pointing the opposite way.

**Two vectors are parallel exactly when one is a multiple of the other.** $\langle 2, 3 \rangle$ and $\langle 10, 15 \rangle$ are parallel, because the second is 5 times the first.

## Taking away

$\mathbf{a} - \mathbf{b}$ means $\mathbf{a} + (-\mathbf{b})$. In parts, just subtract.

There is a useful picture. Draw both arrows from the same point. Then $\mathbf{a} - \mathbf{b}$ is the arrow **from the tip of $\mathbf{b}$ to the tip of $\mathbf{a}$**. It answers, "How do I get from b to a?"

:::example
title: $\mathbf{a} = \langle 4, 2 \rangle$ and $\mathbf{b} = \langle -1, 3 \rangle$. Find $2\mathbf{a} - 3\mathbf{b}$ and its length.

1. $2\mathbf{a} = \langle 8, 4 \rangle$ and $3\mathbf{b} = \langle -3, 9 \rangle$.
   why: Multiply every part.
   uses: []

2. Across: $8 - (-3) = 11$. Up: $4 - 9 = -5$.
   why: Subtract part by part. Watch the double minus.
   uses: []

3. $2\mathbf{a} - 3\mathbf{b} = \langle 11, -5 \rangle$.
   why: Put the two parts together.
   uses: []

4. Its length is $\sqrt{121 + 25} = \sqrt{146}$, **about 12.1**.
   why: Across squared plus up squared, then the root.
   uses: [pre-vector]
:::

:::practice
q: Find $\langle 5, -2 \rangle + 4\langle 1, 1 \rangle$.
answer: $\langle 5, -2 \rangle + \langle 4, 4 \rangle =$ **$\langle 9, 2 \rangle$**.
:::

:::problems
q: $\langle 1, 6 \rangle + \langle 2, -4 \rangle$
answer: **$\langle 3, 2 \rangle$**

q: $\langle 7, 0 \rangle - \langle 3, 5 \rangle$
answer: **$\langle 4, -5 \rangle$**

q: $5\langle -2, 3 \rangle$
answer: **$\langle -10, 15 \rangle$**

q: $-\langle 4, -9 \rangle$
answer: **$\langle -4, 9 \rangle$**

q: $\tfrac{1}{2}\langle 6, 10 \rangle + \langle 1, 1 \rangle$
answer: $\langle 3, 5 \rangle + \langle 1, 1 \rangle =$ **$\langle 4, 6 \rangle$**.

q: A vector has length 6. What is the length of $-3$ times it?
answer: The length is multiplied by the size, 3: **18**.

q: Are $\langle 2, -3 \rangle$ and $\langle -8, 12 \rangle$ parallel?
answer: The second is $-4$ times the first. **Yes**, pointing opposite ways.

q: Are $\langle 2, 4 \rangle$ and $\langle 3, 5 \rangle$ parallel?
answer: $\tfrac{3}{2} = 1.5$ but $\tfrac{5}{4} = 1.25$. **No.**

q: What must you add to $\langle 3, -2 \rangle$ to get $\langle 0, 0 \rangle$?
answer: Its opposite: **$\langle -3, 2 \rangle$**.

q: Find $\mathbf{x}$ if $\mathbf{x} + \langle 2, 7 \rangle = \langle 5, 1 \rangle$.
answer: $\langle 5 - 2, 1 - 7 \rangle =$ **$\langle 3, -6 \rangle$**.

q: Two forces, $\langle 10, 5 \rangle$ and $\langle -4, 3 \rangle$, act on a box. Find the total force and its size.
answer: **$\langle 6, 8 \rangle$**, with size $\sqrt{36 + 64} =$ **10**.

q: Two vectors have lengths 3 and 4. What are the longest and the shortest that their sum can be?
answer: Same way: **7**. Opposite ways: **1**.
:::
