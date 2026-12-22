---
id: stat-pvalue
title: P-values
prereqs: [stat-hypo, stat-normarea]
big: "If nothing were going on, how often would you see something at least this strange?"
recap: "The {{p-value|p-value}} is the chance of a result at least as far from H₀ as yours, *if H₀ is true*. A small p-value means that the data and H₀ do not fit well together. It is not the chance that H₀ is true."
check:
  q: A study finds p = 0.03. What does this mean?
  options: ["There is a 3% chance that there is no effect", "There is a 97% chance that the effect is real", "The effect is 3%", "If there were no effect, a result at least this extreme would happen about 3% of the time"]
  answer: 3
  why: The p-value starts by assuming no effect. So it cannot tell you how likely "no effect" is. It tells you how strange the data would be in that world.
---

## A number for "surprising"

You toss a coin 400 times and get 220 heads. A fair coin gives 200 on average. Is 220 strange?

Imagine many people, each tossing a truly fair coin 400 times. How many would land at least 20 away from 200, on either side? If half of them would, then 220 is nothing. If one in a thousand would, you should look hard at that coin.

That share is the {{p-value|p-value}}.

**The p-value is the chance of getting data at least this far from H₀, if H₀ is true.**

## Finding it

1. Assume H₀: the coin is fair. Then the share of heads has mean 0.5 and standard error √(0.5 × 0.5 ÷ 400) = 0.025.
2. Your share is 220 ÷ 400 = 0.55. So z = (0.55 − 0.50) ÷ 0.025 = 2.
3. Find the area beyond 2 **and** beyond −2. Both would be equally surprising. That is about 0.046.

So p ≈ 0.046. If the coin were fair, about 1 person in 22 would get something this uneven.

:::widget bell
mode: tail
start: 2
caption: The bell shows what to expect if nothing is going on. Move z and watch the two tails shrink. Their total area is the p-value.
:::

## Reading it

| p-value | What it says |
|---|---|
| 0.60 | Completely ordinary if nothing is going on |
| 0.15 | Not very surprising |
| 0.04 | Fairly surprising |
| 0.001 | Very hard to explain by luck |

It is a sliding scale. There is no cliff. 0.049 and 0.051 say nearly the same thing.

## Four things it is not

1. It is **not the chance that H₀ is true.** You assumed H₀ to compute it. This is the flipped conditional again: P(data | H₀) is not P(H₀ | data).
2. **1 − p is not the chance that the effect is real.**
3. It is **not the size of the effect.** A tiny effect with a huge sample can have a tiny p.
4. A **large p does not show that nothing is going on.** Perhaps the sample was too small.

:::example
title: Bottles should hold 500 ml. The standard deviation is known to be 10 ml. 25 random bottles average 496 ml. Find the p-value.

1. H₀: μ = 500. H₁: μ ≠ 500.
   why: Say what "nothing is going on" means.
   uses: [stat-hypo]

2. SE = 10 ÷ √25 = 2.
   why: The question is about an average, so use the spread of averages.
   uses: [stat-hypo]

3. z = (496 − 500) ÷ 2 = −2.
   why: Measure the gap in standard errors.
   uses: [stat-normarea]

4. The area below −2 is 0.023. Double it: p ≈ 0.046.
   why: A machine that is 4 ml too high would be just as surprising, so count both tails.
   uses: [stat-normarea]

5. "If the machine were set right, a sample this far off would come up about **5%** of the time."
   why: Say it with the "if". That is where most mistakes are made.
   uses: [stat-hypo]
:::

:::practice
q: A test gives z = 1. Find the two-sided p-value. The area below 1 is 0.841.
answer: One tail: 1 − 0.841 = 0.159. Two tails: **0.32**. This is ordinary if nothing is going on.
:::

:::problems
q: Which p-value fits worse with H₀: 0.20 or 0.01?
answer: **0.01**.

q: One tail has an area of 0.04. What is the two-sided p-value?
answer: **0.08**.

q: z = 1.5, and the area below it is 0.933. Find the two-sided p-value.
answer: 1 − 0.933 = 0.067. Doubled: **0.134**.

q: z = −2.5, and the area below it is 0.006. Find the two-sided p-value.
answer: **0.012**.

q: "p = 0.01, so there is a 99% chance that the drug works." What is wrong?
answer: The p-value says how strange the data is **if the drug does nothing**. It does not give the chance that the drug works.

q: "p = 0.45, so we have shown that the two groups are the same." What is wrong?
answer: A large p only means that the data **does not object** to "no difference". A real difference may have been missed.

q: μ = 80 under H₀, σ = 12, n = 36, and x̄ = 83. Find z and p. The area below 1.5 is 0.933.
answer: SE = 2. z = 3 ÷ 2 = **1.5**. p = 2 × 0.067 = **0.134**.

q: With the same average of 83 but n = 144, find z and p. The area below 3 is 0.9987.
answer: SE = 1. z = **3**. p = 2 × 0.0013 = **0.0026**. The gap is the same, but the evidence is much stronger.

q: Someone tells you only "p = 0.0001". What important thing do you still not know?
answer: **How large the effect is**, and so whether it matters.
:::
