---
id: stat-cause
title: Correlation is not causation
prereqs: [stat-corr]
big: Two things can move together without one causing the other. Look for what else could be behind it.
recap: A correlation can come from x causing y, y causing x, a third thing driving both, or luck. A hidden third thing is called a {{confounder|confounder}}. To show cause, you need an experiment or very strong evidence.
check:
  q: Towns with more firefighters at a fire have more fire damage. What is the best explanation?
  options: ["Firefighters cause damage", "Big fires bring both more firefighters and more damage", "Damage attracts firefighters after the fire", "It must be a coincidence"]
  answer: 1
  why: The size of the fire is behind both. It is a confounder. Sending fewer firefighters would not reduce the damage.
---

## Shoes and reading

In a primary school, children with bigger feet read better. The correlation is strong. Should schools hand out bigger shoes?

Of course not. Older children have bigger feet, and older children read better. Age is behind both.

A third thing that drives both variables is a {{confounder|confounder}}. It makes two things move together even when neither affects the other.

## Four ways to get a correlation

When x and y move together, there are four possibilities.

1. **x causes y.** More study leads to better scores.
2. **y causes x.** People who own walking sticks have more trouble walking. The sticks did not cause the trouble. The trouble led to the sticks.
3. **Something else causes both.** Age, for feet and reading.
4. **Luck.** Compare enough pairs of things, and some will match by accident.

The number r cannot tell you which. It looks the same in all four cases.

## Find the confounder

Ask: *what else is different about the cases with a high x?*

People who take vitamins are healthier. But people who take vitamins may also exercise more, smoke less and have more money. Any of those could be the reason. Until you deal with them, you cannot give the vitamin the credit.

## How to get closer to cause

- **Compare like with like.** Look only at seven-year-olds. If big-footed seven-year-olds read no better, age was the reason.
- **Run an experiment.** Choose by chance who gets the treatment. Then the groups are alike in everything else, on average. A later lesson covers this.
- **Gather many kinds of evidence.** Smoking was shown to cause lung cancer mostly without experiments on people. It took many studies, a clear effect of dose, the right order in time, and a known way for it to happen.

## Useful even without cause

A correlation can still help you predict. If umbrellas on the street go with rain, umbrellas are a good sign that it is raining. But opening more umbrellas will not make it rain.

**Predicting needs a correlation. Changing the outcome needs a cause.**

:::example
title: A study finds that students who eat breakfast get better grades. A school plans to serve free breakfast to raise grades. What should it ask first?

1. Could breakfast help grades directly?
   why: This is x causing y. Hungry students may find it harder to focus, so it is possible.
   uses: [stat-corr]

2. Could grades lead to breakfast?
   why: This is y causing x. It seems unlikely, but it is right to ask.
   uses: []

3. What else is different about breakfast eaters? Perhaps more sleep, calmer mornings or higher family income.
   why: Any of these could raise grades and make breakfast more likely. They are possible confounders.
   uses: []

4. Conclusion: the study shows that breakfast and grades **go together**. It does not show that serving breakfast will raise grades.
   why: The four explanations have not been separated.
   uses: []

5. A better test: give breakfast to some students chosen by chance, and compare.
   why: Then sleep and income would be about the same in both groups.
   uses: []
:::

:::practice
q: Cities with more parks have less crime. Name a possible confounder.
answer: **Wealth** is one. Richer cities can pay for more parks, and they may have less crime for other reasons, such as more jobs.
:::

:::problems
q: Ice cream sales and sunburns rise together. What is the confounder?
answer: **Sunny weather**. It raises both.

q: People who own more books score higher on a vocabulary test. Give one explanation in each direction.
answer: Reading the books may build vocabulary. Or people with a large vocabulary **may enjoy reading and buy more books**.

q: Hospitals have more sick people than hotels. Does staying in a hospital make you sick?
answer: Mostly the direction is reversed: **being sick puts you in the hospital**.

q: A person compares 1,000 pairs of unrelated numbers and finds a few with r above 0.9. What explains them?
answer: **Luck**. With enough pairs, some will match by accident.

q: Does a correlation of 0.95 prove cause better than one of 0.6?
answer: **No**. A strong correlation can come from a confounder. Strength says how well the dots follow a line, not why.

q: Homes with more televisions have people who live longer. Would sending a television to every home help people live longer?
answer: Not likely. **Wealth** raises both the number of televisions and access to health care.

q: Children who sleep with a light on are more often nearsighted. A follow-up finds that nearsighted parents leave lights on more. What does that suggest?
answer: **The parents' eyesight may be the confounder**. It can be passed on to the children, and it makes night lights more likely.

q: An insurer finds that drivers with a certain color of car have more accidents. It only wants to set prices. Does it need to know the cause?
answer: To *predict* claims, a steady correlation can be enough. To *reduce* accidents, it would need the cause. **It depends on the goal**.

q: You want to know whether a new keyboard makes people type faster. People who bought it type faster than those who did not. Why is that weak evidence, and what would be better?
answer: Fast typists may be more likely to buy a special keyboard. **Better: pick at random who gets the new keyboard**, then compare.
:::
