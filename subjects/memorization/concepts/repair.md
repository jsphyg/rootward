---
id: repair
title: Repairing a broken chain
prereqs: [list]
big: Find the first place your recall goes wrong and rebuild that pair.
recap: Find the first place your recall goes wrong and rebuild that pair. Start with the last item you could reach and the first one you missed.
check:
  q: You stop at B in A, B, C, D. What pair comes first in repair?
  options: ["B and C", "A and B", "C and D"]
  answer: 0
  why: Start with the last item you could reach and the first one you missed.
---

## Find the first gap

Suppose your list is cup, sock, pear, book. You say cup, sock, book. Practicing cup again does little for the weak {{repair|transition}}.

Check both sides of the missing item. You need a way into it and a way out.

:::example
title: Recover the missing pear

1. Make the sock stretch around a pear.
   why: The last correct word now leads to the gap.
   uses: [list]

2. Have the pear drip onto a book. Cover the list and start with cup.
   why: A full replay tests whether the repaired part rejoins the rest.
   uses: [list]
:::

:::practice
q: For hat, fish, lamp, ring you say hat, fish, ring. What would you practice?
answer: Fish to lamp, then lamp to ring. Try a fish switching on a lamp that shines on a ring.
:::
