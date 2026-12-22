---
id: pre-sigma
title: Sigma notation
prereqs: [algebra:alg-sum]
big: The sign $\Sigma$ is a short way to say "add up all of these."
recap: $\displaystyle\sum_{k=1}^{n} a_k$ means: put $k = 1, 2, 3, \dots, n$ into the rule and add the results. Constants can come out in front, and a sum can be split into two sums. $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$.
check:
  q: What is $\displaystyle\sum_{k=1}^{4} k^2$?
  options: ["16", "100", "10", "30"]
  answer: 3
  why: Put in 1, 2, 3 and 4: 1 + 4 + 9 + 16 = 30. Adding first and squaring after gives 10² = 100, which is a different sum.
---

## Too long to write

Add the first 100 square numbers. You could write

$$1 + 4 + 9 + 16 + \dots + 10{,}000$$

The dots hope that the reader sees the pattern. There is a way to say it exactly:

$$\sum_{k=1}^{100} k^2$$

The big sign is $\Sigma$, the Greek capital letter **sigma**. It is an S, for *sum*. It is called {{sigma|sigma notation}}.

## How to read it

- **Below:** the counter $k$ and where it starts.
- **Above:** where it stops. The last value counts too.
- **To the right:** the rule. Put each $k$ in, then add all the results.

$$\sum_{k=2}^{5} (3k + 1) = 7 + 10 + 13 + 16 = 46$$

It is exactly like a loop in a computer program: *for k from 2 to 5, add 3k + 1 to the total.*

The letter does not matter. $\sum_{i=1}^{4} i^2$ and $\sum_{k=1}^{4} k^2$ are the same number.

## Moves that are allowed

- **Take out a constant:** $\displaystyle\sum 5k = 5\sum k$.
- **Split a sum:** $\displaystyle\sum (k^2 + k) = \sum k^2 + \sum k$.
- **Add a constant $n$ times:** $\displaystyle\sum_{k=1}^{n} 7 = 7n$.

**Why?** These are ordinary adding rules. Taking out the 5 is just factoring: $5 + 10 + 15 = 5(1 + 2 + 3)$.

**What is not allowed:** $\sum k^2$ is **not** $\left(\sum k\right)^2$. Squares do not split over a sum.

## Two shortcuts worth keeping

$$\sum_{k=1}^{n} k = \frac{n(n+1)}{2} \qquad \sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}$$

The first comes from pairing: the first with the last, the second with the second to last. Each pair adds to $n + 1$.

You will need both of them soon, to find the area under a curve.

:::example
title: Work out $\displaystyle\sum_{k=1}^{20} (6k - 1)$ without writing out 20 terms.

1. Split it: $\displaystyle\sum_{k=1}^{20} 6k - \sum_{k=1}^{20} 1$.
   why: A sum of differences is a difference of sums.
   uses: []

2. Take out the 6: $6\displaystyle\sum_{k=1}^{20} k - 20$.
   why: The 6 is in every term. Adding 1 twenty times gives 20.
   uses: []

3. $\displaystyle\sum_{k=1}^{20} k = \dfrac{20 \times 21}{2} = 210$.
   why: This is the pairing shortcut with $n = 20$.
   uses: [algebra:alg-sum]

4. $6 \times 210 - 20 = 1260 - 20 =$ **1240**.
   why: Check another way: the first term is 5 and the last is 119. $20 \times \dfrac{5 + 119}{2} = 1240$.
   uses: [algebra:alg-sum]
:::

:::practice
q: Write $3 + 6 + 9 + \dots + 60$ in sigma notation, then find its value.
answer: Each term is $3k$, and $k$ goes up to 20: $\displaystyle\sum_{k=1}^{20} 3k = 3 \times 210 =$ **630**.
:::

:::problems
q: $\displaystyle\sum_{k=1}^{5} k$
answer: **15**

q: $\displaystyle\sum_{k=1}^{3} 2^k$
answer: $2 + 4 + 8 =$ **14**.

q: $\displaystyle\sum_{k=0}^{3} 2^k$
answer: $1 + 2 + 4 + 8 =$ **15**.

q: $\displaystyle\sum_{k=1}^{6} 4$
answer: $6 \times 4 =$ **24**.

q: $\displaystyle\sum_{k=3}^{6} (k - 2)$
answer: $1 + 2 + 3 + 4 =$ **10**.

q: $\displaystyle\sum_{k=1}^{4} (-1)^k k$
answer: $-1 + 2 - 3 + 4 =$ **2**.

q: How many terms are in $\displaystyle\sum_{k=5}^{12} k^2$?
answer: Both ends count: $12 - 5 + 1 =$ **8**.

q: $\displaystyle\sum_{k=1}^{100} k$
answer: $\dfrac{100 \times 101}{2} =$ **5,050**.

q: $\displaystyle\sum_{k=1}^{10} k^2$
answer: $\dfrac{10 \times 11 \times 21}{6} =$ **385**.

q: $\displaystyle\sum_{k=1}^{10} (k^2 + 2k)$
answer: $385 + 2 \times 55 =$ **495**.

q: Write $1 + 3 + 5 + 7 + 9$ in sigma notation.
answer: The odd numbers are $2k - 1$: **$\displaystyle\sum_{k=1}^{5} (2k - 1)$**.

q: Write $\dfrac{1}{2} + \dfrac{1}{3} + \dfrac{1}{4} + \dots + \dfrac{1}{50}$ in sigma notation.
answer: **$\displaystyle\sum_{k=2}^{50} \dfrac{1}{k}$**

q: A theater has 15 seats in row 1, and each row has 2 more than the one before. Write and find the total for 30 rows.
answer: Row $k$ has $13 + 2k$ seats. $\displaystyle\sum_{k=1}^{30} (13 + 2k) = 390 + 930 =$ **1,320 seats**.
:::
