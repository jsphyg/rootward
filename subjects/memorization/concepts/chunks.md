---
id: chunks
title: Remembering long sequences in chunks
prereqs: [group, list]
big: Split a long sequence into short runs while preserving its order.
recap: Split a long sequence into short runs while preserving its order. A split can add pauses but must preserve every item, including zeros.
check:
  q: Which split preserves 630824?
  options: ["63 08 24", "63 80 24", "63 8 24"]
  answer: 0
  why: A split can add pauses but must preserve every item, including zeros.
  explain: ["All six digits are there, in order, with both zeros kept.", "The 0 and the 8 have swapped places.", "The zero before 8 has gone, so one digit is missing."]
---

## Practice the joins

Read 581942 as 58, 19, 42. The pauses give you smaller runs to rehearse. Each run is a {{chunks|chunk}}.

The joins deserve their own practice. A clean first half and a clean second half can still leave a pause between them.

:::example
title: Join two short lists

1. Keep sun, rain, snow together and cup, plate, fork together.
   why: The weather and table groups have recognizable boundaries.
   uses: [group]

2. Picture snow filling the cup. Recite both groups without a break.
   why: The last word of one run points to the first of the next.
   uses: [list]
:::

:::practice
q: Divide red, blue, green, cat, dog, hen. Which pair joins the runs?
answer: Green and cat join the color run to the animal run. Say all six in order.
:::

:::drill
type: digits
show: 6
max: 14
task: Split the number into pairs, say the joins aloud, then hide it and type it back.
:::

:::problems
q: Split 704913 into pairs.
answer: 70, 49, 13.

q: Where is a split list most likely to break?
answer: At the join between two runs.

q: Is “4 07” a safe split of 407?
answer: Yes. The digits and their order are unchanged.

q: Why is writing 007 as 7 wrong?
answer: Two zeros are lost, so it is a different code.

q: Divide A F K Q T Z into three chunks.
answer: AF, KQ, TZ.
:::
