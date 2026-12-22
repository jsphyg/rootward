---
id: stat-random
title: Random sampling
prereqs: [stat-bias]
big: Let chance do the choosing. Chance has no favorites.
recap: In a {{srs|simple random sample}}, every case has the same chance of being chosen, and so does every group of that size. Random choice removes the chooser's lean. It does not make a sample perfect, but it lets you work out how far off it could be.
check:
  q: A school wants a random sample of 50 students. Which method works?
  options: ["Take the first 50 to arrive", "Ask for 50 volunteers", "Number every student and let a computer pick 50 numbers", "Have a teacher pick 50 who seem typical"]
  answer: 2
  why: Only the computer gives every student the same chance. Early arrivals, volunteers and "typical" students all share something that others do not.
---

## People are bad at random

Ask someone to choose a "fair mix" of 50 students, and they will choose people they notice. They cannot help it. So take the choice away from them.

Put every name in a hat, mix well, and draw 50. Nobody's taste is involved. That is a {{srs|simple random sample}}.

In practice, you give every case a number and let a computer draw.

1. List the whole population. The list is called the {{frame|sampling frame}}.
2. Number the list.
3. Use a random number generator to pick.
4. Measure exactly the cases it picked. No swapping.

**Why random works.** Tall people, loud people and busy people are all just numbers on the list. None of them is more likely to be drawn. So over many samples, the misses go both ways and balance out.

## Random does not mean spread out

A random draw of 10 students might include 4 from one class. That is normal. If you "fix" it by hand, it is no longer random.

## Other ways that use chance

- **Stratified sample.** Split the population into groups, such as grades, and draw at random from each. Every group is sure to be included. This is good when the groups differ a lot.
- **Cluster sample.** Pick whole groups at random, such as 10 homerooms, and measure everyone in them. This is good when travel is expensive.
- **Systematic sample.** Start at a random spot and take every 20th name. This is easy, but watch for a pattern in the list that repeats.

Do not mix up the first two. Stratified takes *some from every group*. Cluster takes *everyone from some groups*.

## What random cannot do

- It cannot fix a **bad list**. If the list leaves people out, so does the sample.
- It cannot make people **answer**.
- It cannot fix a **leading question**.

It does one thing no other method can: it makes the error follow the laws of chance. That is why later lessons can say things like "within 3 percentage points".

:::example
title: A college has 6,000 students: 2,400 first-years, 1,800 second-years, 1,000 third-years and 800 fourth-years. It wants a stratified sample of 300 that keeps the same mix. How many come from each year?

1. The sample is 300 ÷ 6,000 = 0.05, or 5%, of the college.
   why: To keep the mix, take the same share from each year.
   uses: []

2. First-years: 0.05 × 2,400 = **120**. Second-years: 0.05 × 1,800 = **90**.
   why: Take 5% of each group.
   uses: []

3. Third-years: 0.05 × 1,000 = **50**. Fourth-years: 0.05 × 800 = **40**.
   why: Same step.
   uses: []

4. Check: 120 + 90 + 50 + 40 = 300.
   why: The parts must make the whole sample.
   uses: []

5. Within each year, pick at random from the list.
   why: Choosing by hand would let bias back in.
   uses: [stat-bias]
:::

:::practice
q: A city picks 15 city blocks at random and interviews every household on them. What kind of sample is this?
answer: Whole groups are picked, and everyone in them is measured. It is a **cluster sample**.
:::

:::problems
q: A list has 500 names. How do you draw a simple random sample of 20?
answer: **Number the names 1 to 500 and have a computer pick 20 different numbers.** Use exactly those people.

q: You pick at random 10 students from each of 12 homerooms. What kind of sample is this?
answer: Some from every group: **stratified**.

q: You pick 3 homerooms at random and survey all their students. What kind?
answer: Everyone from some groups: **cluster**.

q: You stand at a door and stop every 10th person, starting from a random one of the first 10. What kind?
answer: **Systematic**.

q: A computer picks a person who does not answer the door. Can you use the neighbor?
answer: **No**. People who are home are different from people who are out. Come back later.

q: A population has 800 people. In a simple random sample of 40, what is each person's chance of being picked?
answer: 40 ÷ 800 = **0.05**, or 5%.

q: A random sample of 6 people turns out to be all women. The population is half women. Was something wrong with the method?
answer: **Not necessarily**. With only 6 people, this happens now and then by luck. A larger sample makes it far less likely.

q: A town has 3,000 renters and 7,000 owners. How should a stratified sample of 200 be split to keep the mix?
answer: 200 ÷ 10,000 = 2%. Renters: 0.02 × 3,000 = **60**. Owners: 0.02 × 7,000 = **140**.

q: A bakery checks every 12th loaf. The oven holds trays of 12. What could go wrong?
answer: It may check **the same spot on every tray**. If that spot runs hot, the sample is biased. The pattern in the list matches the step.

q: You draw a perfect random sample from a list of registered voters. You want to know about all adults in the city. What is the problem?
answer: **Adults who are not registered are not on the list**. Random choice cannot reach people who have no number.
:::
