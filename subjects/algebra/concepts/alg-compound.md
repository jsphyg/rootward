---
id: alg-compound
title: Compound interest
prereqs: [alg-exponential]
big: Compound interest lets earlier interest earn interest too.
recap: Compound interest lets earlier interest earn interest too. Add the rate per period to one. Multiply by this factor once per period. For a nominal annual rate divided among monthly deposits of interest, divide the rate by 12 and count months.
check:
  q: An account starts at 500 dollars and grows 10% per year. What is it worth after two years?
  options: ["600 dollars", "550 dollars", "605 dollars"]
  answer: 2
  why: After one year it holds 550. Multiply again by 1.10. That gives **605 dollars**.
---

## Unit 11 · Exponential and logarithmic models

At 10% each year, 100 grows to 110 and then 121. In year two, interest applies to 110.

## How it works

{{alg-compound|Compound interest}} — Add the rate per period to one. Multiply by this {{vocab-factor|factor}} once per period. For a nominal annual rate divided among monthly deposits of interest, divide the rate by 12 and count months.

:::example
title: An account starts at 300 dollars and grows 10% per year. What is it worth after two years?

1. After one year it holds 330. Multiply again by 1.10.
   why: Add the rate per period to one. Multiply by this factor once per period. For a nominal annual rate divided among monthly deposits of interest, divide the rate by 12 and count months.
   uses: [alg-exponential]

2. **363 dollars**
   why: Compound interest lets earlier interest earn interest too.
   uses: []
:::

:::practice
q: An account starts at 400 dollars and grows 10% per year. What is it worth after two years?
answer: After one year it holds 440. Multiply again by 1.10. **484 dollars**
:::

:::problems
q: An account starts at 200 dollars and grows 10% per year. What is it worth after two years?
answer: After one year it holds 220. Multiply again by 1.10. **242 dollars**

q: An account starts at 600 dollars and grows 10% per year. What is it worth after two years?
answer: After one year it holds 660. Multiply again by 1.10. **726 dollars**

q: An account starts at 700 dollars and grows 10% per year. What is it worth after two years?
answer: After one year it holds 770. Multiply again by 1.10. **847 dollars**

q: An account starts at 800 dollars and grows 10% per year. What is it worth after two years?
answer: After one year it holds 880. Multiply again by 1.10. **968 dollars**

q: An account starts at 900 dollars and grows 10% per year. What is it worth after two years?
answer: After one year it holds 990. Multiply again by 1.10. **1089 dollars**

q: An account starts at 1000 dollars and grows 10% per year. What is it worth after two years?
answer: After one year it holds 1100. Multiply again by 1.10. **1210 dollars**

q: An account starts at 1100 dollars and grows 10% per year. What is it worth after two years?
answer: After one year it holds 1210. Multiply again by 1.10. **1331 dollars**

q: An account starts at 1200 dollars and grows 10% per year. What is it worth after two years?
answer: After one year it holds 1320. Multiply again by 1.10. **1452 dollars**

q: An account starts at 1300 dollars and grows 10% per year. What is it worth after two years?
answer: After one year it holds 1430. Multiply again by 1.10. **1573 dollars**

q: An account starts at 1400 dollars and grows 10% per year. What is it worth after two years?
answer: After one year it holds 1540. Multiply again by 1.10. **1694 dollars**

q: An account starts at 1500 dollars and grows 10% per year. What is it worth after two years?
answer: After one year it holds 1650. Multiply again by 1.10. **1815 dollars**

q: An account starts at 1600 dollars and grows 10% per year. What is it worth after two years?
answer: After one year it holds 1760. Multiply again by 1.10. **1936 dollars**

q: What is 1,000 after a year at a nominal 8% compounded twice yearly?
answer: Apply 4% twice. Multiply 1,000 by 1.04² for **1,081.60**.
:::
