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
  explain: ["B is the last item you reached and C the first you lost.", "You already managed that step, because you reached B.", "Fix that only after you can get to C."]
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

:::drill
type: order
show: 6
max: 10
task: Chain these, hide them and type them back. If the score shows a break, rebuild that one pair before the next round.
item: cup
item: sock
item: pear
item: book
item: hat
item: fish
item: lamp
item: ring
item: comb
item: barrel
item: swing
item: onion
item: compass
item: ribbon
item: kettle
item: saddle
:::

:::problems
q: You say A, B, E for the list A, B, C, D, E. Which step failed first?
answer: B to C.

q: Why not just restart from A again and again?
answer: Most of the time goes on links that already work.

q: You reach C only with a hint. Count it as known?
answer: No. Count it as hinted and try again without the hint.

q: After fixing B to C, what else should you check?
answer: The way out, C to D, then the whole list.

q: A link keeps breaking after three tries. What would you change?
answer: The scene itself. Give it a bigger or clearer action.
:::
