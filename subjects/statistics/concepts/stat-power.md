---
id: stat-power
title: Power
prereqs: [stat-errors, stat-se]
big: If the effect is real, what is the chance that you will find it?
recap: "{{power-term|Power}} is the chance of rejecting H₀ when there is a real effect: 1 − β. It grows with a larger sample, a larger effect, less noise or a larger α. Aim for at least 80%, and work it out before you start."
check:
  q: A small study finds "no significant difference". Its power was 20%. What can you conclude?
  options: ["There is no effect", "The effect is 20%", "The study proves that both groups are the same", "Very little, because it would miss a real effect 80% of the time"]
  answer: 3
  why: With 20% power, even a real effect is missed 4 times out of 5. Silence from such a study tells you almost nothing.
---

## Looking for keys in the dark

You look for your keys with a weak flashlight, and you do not find them. Are they not in the room? You cannot say. The light was too weak.

A study with too little data is a weak flashlight. {{power-term|Power}} is how bright it is.

**Power is the chance that the test finds an effect that is really there.** It is 1 − β, where β is the chance of a miss.

## See it

:::widget bell
mode: power
caption: The dashed curve is what you would see if there were no effect. The solid one is what you see with a real effect. The test says "significant" beyond the line. The green area is the power.
:::

The bar stands at 1.96 standard errors. If the real effect is 2 standard errors, the solid curve is centered almost exactly at the bar. So half of all studies land below it and miss. The power is only about 52%.

To reach 80%, the real effect must be about **2.8 standard errors** away. For 90%, it is about 3.24.

## Four ways to get more

1. **More data.** The standard error shrinks, so the same effect is more standard errors away.
2. **A bigger effect.** A stronger dose is easier to detect. You do not always get to choose this.
3. **Less noise.** Measure more carefully, or compare each person with themselves.
4. **A larger α.** This works, but you pay with more false alarms.

## How many do you need?

Decide the smallest effect that would *matter* to you. Call it d. You want d to be 2.8 standard errors, with SE = σ ÷ √n. Solving for n gives

$$n = \left(\frac{2.8\,\sigma}{d}\right)^2$$

This is for one average, with 80% power and α = 0.05. To compare two groups, you need **twice** as many *in each group*.

Notice the square: to detect an effect half as large, you need four times the data.

## Why low power hurts twice

- You will probably **miss** a real effect and waste the work.
- If you *do* get a significant result, it is probably **exaggerated**. Only the lucky, too-large estimates get over the bar.

:::example
title: A coach wants to know whether a new drill changes sprint times by at least 0.2 seconds on average. Times change with a standard deviation of 0.5 seconds. How many runners are needed for 80% power?

1. The smallest effect that matters: d = 0.2 seconds.
   why: Decide this from what is useful, not from what you hope to find.
   uses: [stat-errors]

2. n = (2.8 × 0.5 ÷ 0.2)² = 7² = 49.
   why: The effect must be 2.8 standard errors for 80% power.
   uses: [stat-se]

3. Check: SE = 0.5 ÷ √49 ≈ 0.071, and 0.2 ÷ 0.071 ≈ 2.8.
   why: Put n back in to be sure.
   uses: [stat-se]

4. **About 50 runners.** With only 12, SE = 0.144, and the effect is just 1.4 standard errors. The power is below 30%.
   why: Such a study would probably find nothing, even if the drill works.
   uses: [stat-errors]
:::

:::practice
q: β = 0.15. What is the power?
answer: 1 − 0.15 = **0.85**, or 85%.
:::

:::problems
q: Power is 90%, and the effect is real. What is the chance that the study misses it?
answer: **10%**.

q: You double the sample. Does the power go up or down?
answer: **Up**. The standard error gets smaller.

q: Which effect is easier to detect: 1 kg or 5 kg, with the same sample and spread?
answer: **5 kg.**

q: σ = 10, and you want to detect a change of 4 with 80% power. How large must n be?
answer: (2.8 × 10 ÷ 4)² = 7² = **49**.

q: What if you want to detect a change of 2?
answer: (28 ÷ 2)² = 14² = **196**. Half the effect needs four times the data.

q: You compare two groups, σ = 10, and a difference of 4 matters. How many do you need in each group?
answer: Twice 49: **98 in each group**, so 196 in total.

q: A study had 95% power to detect any change over 1 point, and it found nothing significant. What does this suggest?
answer: The true change is **probably smaller than 1 point**. With high power, finding nothing really says something.

q: Five small studies each had 30% power. Four found nothing, and one was significant. A headline says, "Studies disagree." What else could explain it?
answer: **The effect may be real.** With 30% power, you expect only 1 or 2 of 5 studies to find it.

q: A tiny study finds a huge, significant effect. Why should you expect a repeat study to find a smaller one?
answer: With low power, only **unusually large estimates** pass the bar. The first result was probably a lucky, exaggerated one.
:::
