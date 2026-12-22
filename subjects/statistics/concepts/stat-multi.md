---
id: stat-multi
title: Testing too many things
prereqs: [stat-errors, stat-atleast]
big: Run twenty tests on pure noise, and one will probably look like a discovery.
recap: "With *k* independent tests at α = 0.05 and nothing going on, the chance of at least one false alarm is 1 − 0.95ᵏ. For 20 tests, that is 64%. Decide on your main test in advance, divide α by the number of tests, or check the finding on new data."
check:
  q: A researcher compares 20 vitamins with 20 illnesses, 400 pairs in all, and finds 18 significant links at α = 0.05. What is the best guess?
  options: ["All 18 are real", "Most or all may be false alarms, since about 20 are expected by luck", "95% of the 18 are real", "The researcher made a mistake in the arithmetic"]
  answer: 1
  why: 0.05 × 400 = 20 false alarms are expected even if no vitamin does anything. Finding 18 is just what pure noise would give.
---

## Buy enough tickets and you win

One test at α = 0.05 gives a false alarm 5% of the time when nothing is going on. That sounds safe.

Now run 20 tests. The chance that *all 20* stay quiet is 0.95²⁰ ≈ 0.358. So the chance of [[stat-atleast|at least one]] false alarm is 1 − 0.358 = 0.642.

| Number of tests | Chance of at least one false alarm |
|---|---|
| 1 | 5% |
| 5 | 23% |
| 10 | 40% |
| 20 | 64% |
| 100 | 99.4% |

This is the {{multiple|multiple comparisons}} problem.

## It hides well

Few people say, "I ran 20 tests." It looks more like this:

- "The drug had no effect overall, but it worked for *left-handed women over 50*."
- "We measured 15 things, and memory improved!"
- "It was not significant after 100 people, so we kept adding people until it was."
- "Without those three odd cases, p falls below 0.05."

Each choice is another ticket in the lottery. Trying things until something is significant is called {{p-hacking|p-hacking}}. It can be done in perfect honesty by someone who simply does not notice how many paths they tried.

## Four remedies

1. **Decide in advance.** Write down the one main question and how you will test it. Everything else is "exploring", and you say so.
2. **Raise the bar.** The simplest way is the {{bonferroni|Bonferroni correction}}: divide α by the number of tests. With 20 tests, ask for p ≤ 0.05 ÷ 20 = 0.0025. It is safe but strict, so it misses more real effects.
3. **Check it on new data.** A lucky pattern will not come back. A real one will. This is the best remedy of all.
4. **Report every test you ran**, not only the winners.

## The reader's question

Whenever you see a surprising result, ask: **how many things did they look at?** If the answer is missing, be careful.

The same thing happens across the world. If 20 teams test the same useless idea, one will probably get a "significant" result. That is the one you read about.

:::example
title: A company tests 14 changes to its website, each at α = 0.05. One, a green button, gives p = 0.03. Should it switch?

1. If no change does anything, the chance of at least one false alarm is 1 − 0.95¹⁴ ≈ 0.512.
   why: The opposite is that all 14 stay quiet.
   uses: [stat-atleast]

2. So one "winner" is about what you would expect from pure luck.
   why: The result must be judged together with the 13 others.
   uses: [stat-errors]

3. Bonferroni bar: 0.05 ÷ 14 ≈ 0.0036. The p-value of 0.03 does not pass.
   why: This keeps the chance of *any* false alarm at or below 5%.
   uses: [stat-errors]

4. **Test the green button again, alone, on new visitors**, at 0.05.
   why: Now it is one question, chosen in advance. If it works again, believe it.
   uses: []
:::

:::practice
q: You run 10 independent tests at α = 0.05, and nothing is going on. What is the chance of at least one false alarm? Use 0.95¹⁰ ≈ 0.599.
answer: 1 − 0.599 = **0.401**, or about 40%.
:::

:::problems
q: 100 tests are run at α = 0.05 on pure noise. How many false alarms do you expect?
answer: 0.05 × 100 = **5**.

q: What is the Bonferroni bar for 5 tests at an overall 0.05?
answer: 0.05 ÷ 5 = **0.01**.

q: With that bar, which of these pass: 0.03, 0.008, 0.012?
answer: Only **0.008**.

q: You run 3 independent tests with no real effects. What is the chance of at least one false alarm?
answer: 1 − 0.95³ ≈ 1 − 0.857 = **0.143**.

q: A study "found nothing", but then the authors looked at 12 subgroups, and one was significant. How much do you believe it?
answer: **Not much.** With 12 tries, a false alarm is likely. The subgroup needs a new study of its own.

q: Someone checks the p-value every day and stops as soon as it is below 0.05. What is wrong?
answer: **Every look is another chance for a false alarm.** The real rate is much higher than 5%.

q: Out of 1,000 stock pickers who only guess, about how many beat the market five years in a row, if each year is a coin toss?
answer: 1,000 × 0.5⁵ = 1,000 ÷ 32 ≈ **31**. They will all have a story about their method.

q: What is the drawback of the Bonferroni correction?
answer: It is strict, so it makes **misses** more common.

q: You test 40 genes and find 6 with p below 0.05. How many false alarms would you expect if none mattered? What does this suggest?
answer: 0.05 × 40 = 2. Six is more than 2, so **some are probably real**, but you do not know which. Test the six again on new data.
:::
