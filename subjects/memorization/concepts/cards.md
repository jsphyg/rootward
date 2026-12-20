---
id: cards
title: Making review cards
prereqs: [recall]
big: Put one clear question on the front of a card and one checkable answer on the back.
recap: Put one clear question on the front of a card and one checkable answer on the back. A precise prompt lets you compare your response with a definite answer.
check:
  q: Which card is easiest to judge?
  options: ["What about rivers?", "Tell me everything about Italy.", "Which river runs through Rome?"]
  answer: 2
  why: A precise prompt lets you compare your response with a definite answer.
---

## Give the card one job

“Explain Rome” makes it hard to tell whether you succeeded. “Which river runs through Rome?” has a clear target. A {{cards|review card}} should give enough context without giving away the answer.

When part of an answer keeps failing, split the card. Keep a separate question for how the parts fit together.

:::example
title: Repair a crowded card

1. Split “Name Italy’s capital and its river” into two prompts.
   why: The city and river can fail independently.
   uses: [recall]

2. Use “Capital of Italy?” and “River through Rome?” Check Rome and Tiber separately.
   why: Each result tells you exactly what to review.
   uses: [recall]
:::

:::practice
q: Split “What are the name and symbol of element 8?”
answer: What is element 8 called? Oxygen. What is the symbol for oxygen? O.
:::
