---
id: pre-vector
title: What a vector is
prereqs: [pre-pythag, algebra:alg-axes]
big: A vector is an arrow: it says how far and which way.
recap: A vector has a length and a direction. Written as parts, $\langle 3, 4 \rangle$ means 3 across and 4 up. Its length is $\sqrt{3^2 + 4^2} = 5$. Where the arrow is drawn does not matter. Two arrows with the same length and direction are the same vector.
check:
  q: What is the length of the vector $\langle -5, 12 \rangle$?
  options: ["13", "7", "17", "119"]
  answer: 0
  why: Square the parts and add: 25 + 144 = 169, and the root is 13. The minus sign disappears in the square. 7 comes from adding −5 and 12.
---

## "Five miles" is not enough

A friend says, "I live 5 miles from here." Can you find the house? No. You also need to know which way.

Some things are only an amount: a temperature, a price, a weight on a scale. Others need an amount *and* a direction: a wind, a push, a walk.

An amount with a direction is a {{vector|vector}}. You draw it as an arrow. The length of the arrow shows how much. The point shows which way.

A plain number, with no direction, is called a {{scalar|scalar}}.

## Two ways to describe an arrow

**By its parts.** Say how far across and how far up: $\langle 3, 4 \rangle$. The pointed brackets show that it is a vector, not a point.

- The first number is across. Negative means left.
- The second is up. Negative means down.

**By length and direction.** "5 units long, at about 53° from the x-axis." This is the same arrow.

People write vectors in bold, $\mathbf{v}$, or with a small arrow on top.

## The length

The parts of a vector are the two legs of a right triangle. The arrow is the hypotenuse. So

$$|\mathbf{v}| = \sqrt{(\text{across})^2 + (\text{up})^2}$$

The upright bars mean "the length of". It is also called the {{magnitude|magnitude}}.

:::widget vec
mode: parts
caption: Change the length and the direction. The orange part is how far across. The green part is how far up.
:::

## Where it starts does not matter

"Three east and four north" is the same instruction wherever you stand. So an arrow from $(0, 0)$ to $(3, 4)$ and an arrow from $(10, 10)$ to $(13, 14)$ are the **same vector**.

To get the vector from one point to another, take the end minus the start:

$$\text{from } (x_1, y_1) \text{ to } (x_2, y_2): \quad \langle x_2 - x_1,\ y_2 - y_1 \rangle$$

**Why subtract?** It is the *change* in each direction. The order matters. Start minus end gives an arrow pointing the opposite way.

:::example
title: A robot goes from $(2, 7)$ to $(8, -1)$. Write its move as a vector and find how far it went.

1. Across: $8 - 2 = 6$. Up: $-1 - 7 = -8$.
   why: End minus start, for each direction.
   uses: [algebra:alg-axes]

2. The vector is $\langle 6, -8 \rangle$.
   why: 6 to the right and 8 down.
   uses: []

3. Its length is $\sqrt{36 + 64} = \sqrt{100} = 10$.
   why: The parts are the legs of a right triangle.
   uses: [pre-pythag]

4. The robot went **10 units**.
   why: The length is never negative, even when a part is.
   uses: []
:::

:::practice
q: Find the vector from $(1, 5)$ to $(4, 1)$ and its length.
answer: $\langle 4 - 1, 1 - 5 \rangle =$ **$\langle 3, -4 \rangle$**. Its length is $\sqrt{9 + 16} =$ **5**.
:::

:::problems
q: Is "20 minutes" a vector or a scalar?
answer: It has no direction: **a scalar**.

q: Is "a wind of 15 mph from the north" a vector or a scalar?
answer: It has an amount and a direction: **a vector**.

q: Find the length of $\langle 8, 6 \rangle$.
answer: $\sqrt{64 + 36} =$ **10**.

q: Find the length of $\langle -3, -3 \rangle$.
answer: $\sqrt{18} =$ **$3\sqrt{2}$**, about 4.24.

q: Find the length of $\langle 0, -9 \rangle$.
answer: Straight down: **9**.

q: Write the vector from $(0, 0)$ to $(-2, 5)$.
answer: **$\langle -2, 5 \rangle$**

q: Write the vector from $(3, 3)$ to $(10, 27)$ and find its length.
answer: **$\langle 7, 24 \rangle$**, with length $\sqrt{49 + 576} =$ **25**.

q: Write the vector from $(5, -2)$ to $(5, 6)$.
answer: **$\langle 0, 8 \rangle$**, straight up.

q: The arrow $\langle 4, -1 \rangle$ starts at $(2, 2)$. Where does it end?
answer: Add the parts: **$(6, 1)$**.

q: The arrow $\langle -3, 7 \rangle$ ends at $(0, 10)$. Where did it start?
answer: Take the parts away: **$(3, 3)$**.

q: Are the arrow from $(1, 1)$ to $(3, 5)$ and the arrow from $(-2, 0)$ to $(0, 4)$ the same vector?
answer: Both are $\langle 2, 4 \rangle$. **Yes.**

q: Are $\langle 3, 4 \rangle$ and $\langle 4, 3 \rangle$ the same vector?
answer: Both have length 5, but they point different ways. **No.**
:::
