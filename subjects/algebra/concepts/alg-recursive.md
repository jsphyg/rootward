---
id: alg-recursive
title: Recursive rules and sums
prereqs: [alg-arith, alg-geom]
big: A recursive rule uses earlier terms to make the next one.
recap: A recursive rule uses earlier terms to make the next one. A starting value anchors the rule. Repeat one step at a time. The capital Greek letter Σ asks for a sum over the listed indices, including both ends.
check:
  q: Start at 5. Each new term is twice the previous term plus 2. Find term three.
  options: ["22", "26", "24"]
  answer: 1
  why: Term two is 12. Double that to get 24, then add 2. That gives **26**.
---

## Unit 12 · Sequences and series

Start at 2 and double then add 1. The next terms are 5 and 11. The order matters because the extra one enters the next doubling.

## How it works

{{alg-recursive|Recursive rules and sums}} — A starting value anchors the rule. Repeat one step at a time. The capital Greek letter Σ asks for a sum over the listed indices, including both ends.

:::example
title: Start at 3. Each new term is twice the previous term plus 2. Find term three.

1. Term two is 8. Double that to get 16, then add 2.
   why: A starting value anchors the rule. Repeat one step at a time. The capital Greek letter Σ asks for a sum over the listed indices, including both ends.
   uses: [alg-arith, alg-geom]

2. **18**
   why: A recursive rule uses earlier terms to make the next one.
   uses: []
:::

:::practice
q: Start at 4. Each new term is twice the previous term plus 3. Find term three.
answer: Term two is 11. Double that to get 22, then add 3. **25**
:::

:::problems
q: Start at 2. Each new term is twice the previous term plus 1. Find term three.
answer: Term two is 5. Double that to get 10, then add 1. **11**

q: Start at 3. Each new term is twice the previous term plus 1. Find term three.
answer: Term two is 7. Double that to get 14, then add 1. **15**

q: Start at 4. Each new term is twice the previous term plus 2. Find term three.
answer: Term two is 10. Double that to get 20, then add 2. **22**

q: Start at 5. Each new term is twice the previous term plus 3. Find term three.
answer: Term two is 13. Double that to get 26, then add 3. **29**

q: Start at 6. Each new term is twice the previous term plus 2. Find term three.
answer: Term two is 14. Double that to get 28, then add 2. **30**

q: Start at 7. Each new term is twice the previous term plus 4. Find term three.
answer: Term two is 18. Double that to get 36, then add 4. **40**

q: Start at 8. Each new term is twice the previous term plus 3. Find term three.
answer: Term two is 19. Double that to get 38, then add 3. **41**

q: Start at 9. Each new term is twice the previous term plus 4. Find term three.
answer: Term two is 22. Double that to get 44, then add 4. **48**

q: Start at 10. Each new term is twice the previous term plus 7. Find term three.
answer: Term two is 27. Double that to get 54, then add 7. **61**

q: Start at 11. Each new term is twice the previous term plus 5. Find term three.
answer: Term two is 27. Double that to get 54, then add 5. **59**

q: Start at 12. Each new term is twice the previous term plus 7. Find term three.
answer: Term two is 31. Double that to get 62, then add 7. **69**

q: Start at 15. Each new term is twice the previous term plus 8. Find term three.
answer: Term two is 38. Double that to get 76, then add 8. **84**

q: Evaluate the sum of 2k + 1 for k from 1 to 4.
answer: Write 3 + 5 + 7 + 9 = **24**.
:::
