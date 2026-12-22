---
id: stat-bias
title: Biased samples
prereqs: [stat-sample]
big: If the way you choose leans one way, a bigger sample only makes you more sure of the wrong answer.
recap: A sampling method is {{bias|biased}} if it tends to miss in the same direction every time. Common causes are asking whoever is handy, letting people volunteer, and losing the people who do not answer. More data does not fix bias.
check:
  q: A website asks visitors, "Do you use the internet every day?" 98% of 50,000 people say yes. What is the main problem?
  options: ["50,000 is too few", "The question is too short", "Only internet users could answer", "98% is too high to be a percent"]
  answer: 2
  why: People who never go online cannot see the question. The method leaves them out however many answers it collects.
---

## 2.4 million answers, and wrong

In 1936, the magazine *The Literary Digest* ran a giant poll on the United States presidential election. It reached out to about 10 million people, and about 2.4 million answered. It predicted that Alf Landon would win with about 57% of the vote.

Franklin Roosevelt won with about 61%.

How could so many answers be so wrong? The names came largely from lists such as car owners and telephone customers. During the Depression, those people were better off than most. And those who bothered to send the card back were not typical either.^[n_digest]

The sample was huge, and it leaned to one side. That lean is called {{bias|bias}}.

## Bias is a lean, not a slip

Two things can go wrong with a sample.

- **Chance error:** by luck, this sample is a little high or a little low. A larger sample makes it smaller.
- **Bias:** the method misses in the same direction every time. A larger sample does *not* help.

Think of a bathroom scale that always reads 5 pounds too much. Weighing yourself 100 times gives a very steady, very wrong answer.

## Three common causes

1. **Asking whoever is handy.** You survey people at a gym about exercise. This is a {{convenience|convenience sample}}.
2. **Letting people choose themselves.** Online reviews and call-in polls attract people with strong feelings. This is {{voluntary|voluntary response}}.
3. **Losing the people who do not answer.** You pick well, but busy people never reply. This is {{nonresponse|nonresponse}}.

## The question can lean too

"Do you support wasting money on a new stadium?" pushes people to say no. "Do you support a new stadium that will bring jobs?" pushes them to say yes. People also shade the truth. They say they floss more than they do.

So look at the exact wording, who asked, and whether the answers were private.

## How to spot bias

Ask one question: **who had no chance, or less chance, to be counted?** Then ask whether those people would have answered differently. If yes, you have bias, and you can often say which way it leans.

:::example
title: A restaurant finds that its online reviews average 2.9 stars out of 5. Are its customers unhappy?

1. The population is all of its customers. The sample is the people who wrote reviews.
   why: Name both before you judge.
   uses: [stat-sample]

2. The reviewers chose themselves.
   why: Nobody was picked. This is voluntary response.
   uses: []

3. People with a very bad or a very good meal are more likely to write.
   why: An ordinary dinner gives people little reason to post.
   uses: []

4. The 2.9 may lean low if angry customers write more often than happy ones. You **cannot tell** how unhappy customers are.
   why: The missing people would probably have answered differently.
   uses: []

5. A fix: ask every tenth customer for a rating as they pay.
   why: That gives satisfied and ordinary customers the same chance to be counted.
   uses: [stat-sample]
:::

:::practice
q: A radio host asks listeners to call in about a new tax. 4,000 people call, and 90% are against it. What can you say about the public?
answer: **Very little**. Only this station's listeners heard the question, and mostly people with strong feelings called. A sample of 4,000 volunteers can still lean badly.
:::

:::problems
q: You ask your friends which band is best. What kind of sample is this?
answer: A **convenience sample**.

q: A scale always reads 2 pounds heavy. Is that chance error or bias?
answer: It misses the same way every time. **Bias**.

q: A biased method gives 60% with 100 people. Will 10,000 people fix it?
answer: **No**. The larger sample will settle on the same wrong answer.

q: A survey about free time is sent to 1,000 people, and 200 reply. Which people are likely to be missing, and which way does that lean?
answer: **Busy people** are likely to be missing. The survey will probably say that people have more free time than they do.

q: To learn how long customers wait, a bank times the people who are still in line at 5 PM. What is wrong?
answer: People with short waits have already left. **Long waits are more likely to be counted**, so the answer leans high.

q: In wartime, engineers looked at where returning planes had bullet holes. Why should armor go where the holes are *not*?
answer: Only planes that made it back were counted. Planes hit in the other places **did not return**. The missing planes show where a hit is deadly.

q: Rewrite this question so that it does not lean: "Do you agree that our wonderful library deserves more money?"
answer: For example: **"Should the library's budget go up, go down or stay the same?"** It drops the praise and offers every answer equally.

q: A gym says, "Our members lose 12 pounds on average in their first year." It counted only people who stayed for the year. Which way does this lean?
answer: People who saw no results may have quit and were not counted. The number **leans high**.

q: A poll picks people fairly but calls only land lines. In a town where most young adults have only cell phones, who is missing?
answer: **Young adults**. If their views differ from older people's, the poll is biased.
:::
