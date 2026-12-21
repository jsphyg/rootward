---
id: alg-multi
title: Multiplicity and end behavior
prereqs: [alg-factorlaw, alg-powerpower]
big: Repeated factors tell whether a graph crosses the axis or turns back.
recap: Repeated factors tell whether a graph crosses the axis or turns back. Odd multiplicity crosses and even multiplicity touches. Far from zero the leading term dominates. Even degree sends both ends the same way, odd degree sends them opposite ways. A negative leading coefficient flips them.
check:
  q: At x = 5, what does y = (x − 5)⁴(x + 2) do?
  options: ["Has no zero", "Touches and turns", "Crosses"]
  answer: 1
  why: The second factor stays positive nearby. The first has multiplicity 4. That gives **Touches and turns**.
---

## Unit 9 · Higher polynomials and rational expressions

Near x = 2, the values of (x − 2)² stay positive on both sides. Cubing instead changes the sign. Count copies of the {{vocab-factor|factor}} to find its multiplicity.

## How it works

{{alg-multi|Multiplicity and end behavior}} — Odd multiplicity crosses and even multiplicity touches. Far from zero the leading {{vocab-term|term}} dominates. Even {{vocab-degree|degree}} sends both ends the same way, odd degree sends them opposite ways. A negative leading {{vocab-coefficient|coefficient}} flips them.

:::widget algebra-plot
multi
caption: An even power turns back at zero. An odd power crosses.
:::

:::example
title: At x = 3, what does y = (x − 3)²(x + 2) do?

1. The second factor stays positive nearby. The first has multiplicity 2.
   why: Odd multiplicity crosses and even multiplicity touches. Far from zero the leading term dominates. Even degree sends both ends the same way, odd degree sends them opposite ways. A negative leading coefficient flips them.
   uses: [alg-factorlaw, alg-powerpower]

2. **Touches and turns**
   why: Repeated factors tell whether a graph crosses the axis or turns back.
   uses: []
:::

:::practice
q: At x = 4, what does y = (x − 4)³(x + 3) do?
answer: The second factor stays positive nearby. The first has multiplicity 3. **Crosses**
:::

:::problems
q: At x = 2, what does y = (x − 2)²(x + 1) do?
answer: The second factor stays positive nearby. The first has multiplicity 2. **Touches and turns**

q: At x = 3, what does y = (x − 3)³(x + 1) do?
answer: The second factor stays positive nearby. The first has multiplicity 3. **Crosses**

q: At x = 4, what does y = (x − 4)⁴(x + 2) do?
answer: The second factor stays positive nearby. The first has multiplicity 4. **Touches and turns**

q: At x = 5, what does y = (x − 5)²(x + 3) do?
answer: The second factor stays positive nearby. The first has multiplicity 2. **Touches and turns**

q: At x = 6, what does y = (x − 6)³(x + 2) do?
answer: The second factor stays positive nearby. The first has multiplicity 3. **Crosses**

q: At x = 7, what does y = (x − 7)⁴(x + 4) do?
answer: The second factor stays positive nearby. The first has multiplicity 4. **Touches and turns**

q: At x = 8, what does y = (x − 8)²(x + 3) do?
answer: The second factor stays positive nearby. The first has multiplicity 2. **Touches and turns**

q: At x = 9, what does y = (x − 9)³(x + 4) do?
answer: The second factor stays positive nearby. The first has multiplicity 3. **Crosses**

q: At x = 10, what does y = (x − 10)⁴(x + 7) do?
answer: The second factor stays positive nearby. The first has multiplicity 4. **Touches and turns**

q: At x = 11, what does y = (x − 11)²(x + 5) do?
answer: The second factor stays positive nearby. The first has multiplicity 2. **Touches and turns**

q: At x = 12, what does y = (x − 12)³(x + 7) do?
answer: The second factor stays positive nearby. The first has multiplicity 3. **Crosses**

q: At x = 15, what does y = (x − 15)⁴(x + 8) do?
answer: The second factor stays positive nearby. The first has multiplicity 4. **Touches and turns**

q: How do the ends of −2x⁵ + 3x behave?
answer: The negative odd leading power gives **left up and right down**.
:::
