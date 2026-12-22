---
id: geo-midseg
title: A line parallel to one side
prereqs: [geo-simtests]
big: A line parallel to one side of a triangle cuts the other two sides in the same ratio.
recap: A line parallel to a side splits the other two sides proportionally. The midsegment, joining the midpoints of two sides, is parallel to the third side and half as long.
check:
  q: A midsegment is parallel to a side of length 14. How long is the midsegment?
  options: ["7", "14", "28", "3.5"]
  answer: 0
  why: A midsegment is half the side it is parallel to.
---

## A small triangle inside

Draw a line across a triangle, parallel to the base. It cuts off a small triangle [[geo-simtests|similar]] to the whole.

:::widget geo
title: Slide the parallel line
view: -1 11 -1 7
s: p | How far down from the top | 0.2 | 0.9 | 0.1 | 0.5
pt: A = 3, 6 ; n
pt: B = 0, 0 ; sw
pt: C = 10, 0 ; se
pt: D = 3 - 3 * p, 6 - 6 * p ; w
pt: E = 3 + 7 * p, 6 - 6 * p ; e
poly: A D E
seg: A B
seg: A C
seg: B C
seg: D E ; sec
read: AD ÷ DB = {dist(A,D) / dist(D,B):2} and AE ÷ EC = {dist(A,E) / dist(E,C):2}. DE = <b>{dist(D,E):1}</b> of 10.
caption: Both sides are always cut in the same ratio.
:::

So $\dfrac{AD}{DB} = \dfrac{AE}{EC}$.

At the halfway point the segment DE is the {{midsegment|midsegment}}: parallel to BC and **half** its length.

**Careful:** $DE$ compares with $BC$ using the **whole** side: $\dfrac{DE}{BC} = \dfrac{AD}{AB}$, not $\dfrac{AD}{DB}$.

:::example
title: DE is parallel to BC. AD = 4, DB = 6 and AE = 6. Find EC.

1. $\dfrac{4}{6} = \dfrac{6}{EC}$.
   why: The sides are cut in the same ratio.
   uses: [algebra:alg-proportion]

2. $4 \times EC = 36$, so **EC = 9**.
   why: Cross multiply.
   uses: []
:::

:::practice
q: In the same triangle, BC = 20. Find DE.
answer: $\dfrac{DE}{20} = \dfrac{4}{10}$, so **DE = 8**.
:::

:::problems
q: A midsegment is 9. How long is the parallel side?
answer: **18**.

q: AD = 3, DB = 3, AE = 5. Find EC.
answer: **5**.

q: AD = 2, DB = 8, AE = 3. Find EC.
answer: **12**.

q: AD = 5, AB = 15, BC = 24. Find DE.
answer: **8**.

q: The midpoints of a triangle with sides 6, 8, 10 are joined. Perimeter of the inner triangle?
answer: $3 + 4 + 5 =$ **12**.

q: How many midsegments does a triangle have?
answer: **3**.
:::
