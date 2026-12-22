---
id: stat-hypo
title: The null hypothesis
prereqs: [stat-sampdist]
big: Assume that nothing is going on. Then see whether the data can live with that.
recap: "The {{null|null hypothesis}} H₀ says that nothing is going on: no effect, no difference, no change. The {{alternative|alternative}} H₁ says that something is. A test asks whether the data would be surprising *if H₀ were true*. You reject H₀ or fail to reject it. You never prove it."
check:
  q: A company tests whether a new package changes sales. What is the null hypothesis?
  options: ["The new package makes no difference to sales", "The new package raises sales", "The new package lowers sales", "Sales will be high"]
  answer: 0
  why: The null is the "nothing is going on" claim. It is the one with an exact value, zero difference, so you can work out what the data should look like if it is true.
---

## Innocent until shown otherwise

In court, the accused is presumed innocent. The question is not "Do we feel that they did it?" It is "**If they were innocent, would we expect to see this evidence?**" If the evidence would be very strange for an innocent person, the court drops that assumption.

A statistical test works the same way.

A friend says that she can tell from one sip whether the milk went into the cup before the tea. You give her 8 cups, and she gets 7 right. Is she really able to, or was it luck?

You start with the boring story: **she is only guessing.** Then you ask how often a guesser would do this well.

## Two hypotheses

- The {{null|null hypothesis}}, **H₀**: nothing is going on. She guesses. The drug does nothing. The coin is fair.
- The {{alternative|alternative hypothesis}}, **H₁**: something is going on.

They are always about the **population** or the truth, never about the sample. You do not test "my sample average is 52". You can see that. You test "the *true* average is 50".

| Question | H₀ | H₁ |
|---|---|---|
| Is this coin fair? | p = 0.5 | p ≠ 0.5 |
| Does the drug change blood pressure? | mean change = 0 | mean change ≠ 0 |
| Do the two designs sell equally well? | p₁ = p₂ | p₁ ≠ p₂ |

## Why start with "nothing"?

Because it is exact. "The coin is fair" tells you precisely what to expect: about half heads, with a known wobble. You can work out the whole [[stat-sampdist|sampling distribution]]. "The coin is unfair" does not say *how* unfair, so you cannot work out anything from it.

## Two possible endings

1. **Reject H₀.** The data would be very surprising if nothing were going on. So you conclude that something is.
2. **Fail to reject H₀.** The data fits well enough with "nothing". You could not show an effect.

The second ending is *not* "H₀ is true". A court says "not guilty", and not "innocent". Perhaps there was an effect, and your sample was too small to show it.

## One side or both?

Usually you look for a difference in **either direction**: H₁ says "≠". Use a one-sided test only if you decided *before seeing the data* that the other direction would not matter to you.

:::example
title: A machine should fill bottles with 500 ml on average. An inspector wants to know whether it is off. Set up the hypotheses and say what each ending would mean.

1. The parameter is μ, the true average fill of all bottles.
   why: Hypotheses are about the truth, not about the sample.
   uses: [stat-sampdist]

2. H₀: μ = 500 ml.
   why: "Nothing is wrong" gives an exact value to work with.
   uses: []

3. H₁: μ ≠ 500 ml.
   why: Too much and too little are both problems, so look in both directions.
   uses: []

4. If she rejects H₀: there is good evidence that the machine is off.
   why: The sample would be very surprising from a machine that is set right.
   uses: [stat-sampdist]

5. If she fails to reject it: **the sample shows no clear sign of a problem**. It does not prove that the average is exactly 500.
   why: The true average could be 500.3, and a small sample would not notice.
   uses: []
:::

:::practice
q: A teacher wants to know whether a new method changes test scores, which average 70 today. Write H₀ and H₁.
answer: **H₀: μ = 70. H₁: μ ≠ 70**, where μ is the true average with the new method.
:::

:::problems
q: Which hypothesis says "no difference"?
answer: **The null hypothesis, H₀.**

q: What is wrong with "H₀: x̄ = 12"?
answer: x̄ is **the sample's average**, which you already know. Write μ = 12.

q: You suspect that a die shows six too often or too rarely. Write H₀ and H₁.
answer: **H₀: p = 1/6. H₁: p ≠ 1/6.**

q: You fail to reject H₀. Your boss says, "So we have proved that there is no effect." Correct this.
answer: You only **failed to find** an effect. There may be one that this sample was too small to show.

q: Two apps are compared. Write H₀ in words.
answer: **On average, there is no difference between the two apps.**

q: A researcher sees that the new drug did better and then decides to test only "better". What is wrong?
answer: The direction was chosen **after seeing the data**. That makes luck look more convincing than it is.

q: In the courtroom comparison, what stands for the data?
answer: **The evidence.** The question is whether it would be strange if the person were innocent.

q: Can you test "H₀: the average is *not* 50"?
answer: **No**. It gives no exact value, so you cannot work out what the data should look like. Put "the average is 50" in H₀.
:::
