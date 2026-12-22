---
id: stat-experiment
title: Experiments and control groups
prereqs: [stat-cause, stat-random]
big: Split people by chance, change one thing for one group, and compare. Then the difference has a cause.
recap: In an {{experiment|experiment}}, the researcher decides who gets the {{treatment|treatment}}. {{randomization|Random assignment}} makes the groups alike in everything else, on average. A {{control|control group}} shows what would have happened without the treatment.
check:
  q: What makes it possible to say that a treatment *caused* a difference?
  options: ["People were put in groups by chance", "The sample was very large", "The people volunteered", "The study took a long time"]
  answer: 0
  why: Random assignment balances the groups, including on things nobody measured. A large study in which people chose their own treatment can still be misled by a confounder.
---

## Watching against doing

People who drink green tea are healthier. Is it the tea? You cannot tell by watching. Tea drinkers may also exercise more. Studies that only watch are {{observational|observational studies}}.

Now do something different. Take 200 people. Flip a coin for each one. Heads, they drink green tea every day for a year. Tails, they drink something else. Then compare the two groups.

That is an {{experiment|experiment}}. The researcher decides who gets what.

## What the coin does

Some of the 200 exercise a lot. The coin does not care. About half of them land in each group. The same goes for age, income, sleep, and things you never thought to measure.

So the groups start out alike, on average. If one ends up healthier, the tea is the likely reason, because it is the main thing that differs.

**This is the whole trick.** {{randomization|Random assignment}} breaks the link between the treatment and every confounder at once.

## Three parts of a good experiment

1. **A {{control|control group}}.** People often get better on their own. Without a comparison group, you might thank the treatment for what time did.
2. **Random assignment.** Chance decides who goes where. Neither the people nor the doctor do.
3. **Enough people.** With 4 people, a coin might put both athletes in one group. With 400, large imbalances are rare.

## Beliefs can heal too

People who *think* they are being treated often feel better. This is the {{placebo|placebo effect}}. So the control group gets something that looks the same, such as a pill with no medicine in it.

If the people do not know which group they are in, the study is **blind**. If the staff who measure the results do not know either, it is **double-blind**. That stops hopes from leaking into the numbers.

## Two kinds of random

They sound alike, but they do different jobs.

| | Random *sampling* | Random *assignment* |
|---|---|---|
| Decides | Who is in the study | Who gets the treatment |
| Lets you | Speak about the population | Say what caused what |

Many medical studies use volunteers, so they have only the second kind. They can show that the treatment works *for people like these*.

## When you cannot experiment

It would be wrong to make people smoke. You cannot assign a hurricane. Then you must watch, compare like with like, and be careful about the word "caused".

:::example
title: A company wants to know whether standing desks help people get more done. It lets 60 workers choose. The 25 who choose to stand finish more tasks. What is wrong, and how would you fix it?

1. The workers chose for themselves, so this is **observational**.
   why: Nobody was assigned.
   uses: [stat-cause]

2. Keen, energetic workers may be more likely to choose standing.
   why: Energy is a possible confounder. It could raise the number of tasks by itself.
   uses: [stat-cause]

3. The fix: list all 60 and let a computer pick 30 at random to stand.
   why: Random assignment spreads the energetic workers over both groups.
   uses: [stat-random]

4. The other 30 keep their old desks for the same weeks.
   why: They are the control group. If a busy month raises everyone's output, you will see it in both.
   uses: []

5. Count tasks in the same way for both, by someone who does not know who stands.
   why: That keeps hopes out of the measurements.
   uses: []
:::

:::practice
q: 100 people with colds take a new syrup. After a week, 90 feel better. Does the syrup work?
answer: **You cannot tell.** Most colds clear up in about a week anyway, and there is no control group. Give half of them, chosen at random, a syrup with no medicine and compare.
:::

:::problems
q: A researcher records how much people sleep and how often they get sick. Is it an experiment?
answer: **No**. Nobody was assigned to an amount of sleep. It is observational.

q: A teacher flips a coin for each student to decide who uses a new app. Is it an experiment?
answer: **Yes**. Chance decides who gets the treatment.

q: Why does the control group get a pill with no medicine in it, and not nothing?
answer: So that both groups **feel equally treated**. Then any difference is not just the placebo effect.

q: What does "double-blind" mean?
answer: **Neither the people nor those who measure them** know who got the real treatment.

q: A gardener puts new fertilizer on the sunny bed and none on the shady one. The sunny bed grows better. What is the confounder?
answer: **Sunlight**. It differs between the beds along with the fertilizer.

q: How should the gardener do it?
answer: Divide *each* bed into small plots and **choose at random which plots get the fertilizer**. Then sun and shade are spread over both groups.

q: An experiment uses 5,000 volunteers and random assignment. The drug works better than the placebo. Can you say it caused the improvement? Can you say it works for everyone?
answer: You can say it **caused** the improvement in this group, because of the random assignment. You **cannot be sure about everyone**, because volunteers may differ from other people.

q: The people in an experiment choose their own groups, but there are 10,000 of them. Is it as good as a random one with 200?
answer: For showing cause, **no**. A large size does not remove confounders. Self-chosen groups can differ in many ways.

q: Name one question that it would be wrong to answer with an experiment, and say what you can do.
answer: For example, whether **lead in drinking water harms children**. You cannot give children lead. You can compare similar towns with and without lead pipes.

q: A website shows each visitor one of two designs at random. Design B gets 5% more sales. Why is this good evidence for B?
answer: Chance decided who saw which, so the two sets of visitors are **alike on average**. The design is the main difference between them.
:::
