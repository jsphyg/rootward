---
id: star-formation
title: How stars form
prereqs: [hr-diagram, the-sun]
big: Stars are born when cold, dense clumps of gas and dust collapse under their own gravity; the falling gas heats up until the core reaches about 10 million K, hydrogen fusion switches on, and a new star settles onto the main sequence.
recap: Stars form in giant molecular clouds, cold (10 to 20 K) and dense enough for gravity to beat the gas pressure. A clump collapses, spinning faster and flattening into a disc, while its centre heats up as gravitational energy turns into heat. The glowing ball is a protostar, shining from shrinking alone. When the core reaches about 10 million K, fusion starts and the pressure stops the collapse: the star has reached the main sequence, at a place set by its mass. Below about 0.08 solar masses the core never gets hot enough, leaving a brown dwarf. Stars form in groups, from clouds that make hundreds or thousands at once.
check:
  q: Why must a gas cloud be cold to collapse into stars?
  options: ["Cold gas has low pressure, so gravity can win", "Cold gas is heavier than hot gas", "Fusion only starts in cold gas", "Cold gas does not spin"]
  answer: 0
  why: Collapse is a contest between gravity pulling in and gas pressure pushing out. Cold gas moves slowly, so its pressure is low and gravity can win. The mass of the gas does not change with temperature. Fusion needs millions of degrees, not cold. Cold clouds still spin, which is why discs form.
---

## Stellar nurseries

The space between the stars is not empty. It holds thin gas, mostly hydrogen, and specks of dust. In places this gathers into **giant molecular clouds**, thousands of times the mass of the Sun, so cold (10 to 20 K) that hydrogen atoms pair up into molecules. The dust makes them dark: they blot out the stars behind them.

These clouds are where stars are born. The Orion Nebula, visible to the eye as a fuzzy patch in Orion's sword, is one lit up by young stars that have just formed inside it.

## Gravity against pressure

Every clump of gas feels two things, just as in [[the-sun|the Sun]]: gravity pulling inward and gas pressure pushing out. In a hot, thin cloud, pressure wins and the clump spreads out. In a cold, dense clump, gravity wins and it starts to fall in on itself.

A nudge often starts it: a nearby exploding star, or two clouds colliding, squeezes the gas enough to tip the balance.

## From collapse to ignition

| Stage | What happens | Time for a Sun-like star |
|---|---|---|
| collapse | the clump falls inward, spinning faster and flattening into a disc | about 100,000 years |
| protostar | a hot ball at the centre glows, heated only by its own shrinking | a few tens of millions of years |
| ignition | the core reaches about 10 million K and hydrogen fusion starts | |
| main sequence | fusion's pressure stops the collapse; the star is stable | billions of years |

As gas falls in, it loses gravitational [[physics:potential-energy|potential energy]], which becomes heat. That is why a {{protostar|protostar}} shines before it has any fusion. The leftover disc around it is where planets can form, as in the [[solar-system-formation|birth of the solar system]].

On the [[hr-diagram|H–R diagram]], a protostar starts cool and large, at the right, and moves toward the main sequence as it shrinks and heats. **Where it lands depends on its mass**: heavy stars land at the hot, bright top left, light ones at the cool, dim bottom right. Heavy stars also form much faster.

## Too small to shine

The smaller the clump, the less its gravity squeezes the core. Below about **0.08 solar masses** (about 80 Jupiters), the core never reaches the temperature for hydrogen fusion. The result is a {{brown-dwarf|brown dwarf}}: a failed star, glowing dimly as it slowly cools.

At the other end, stars much over about 100 solar masses are rare: they shine so fiercely that their light blows away gas before more can fall on.

:::widget star-birth
caption: Real clumps lose most of their gas along the way, so a one-Sun star starts from a heavier clump. Here all of it ends up in the star, and millions of years take 4 seconds.
:::

## Born in crowds

A single molecular cloud makes hundreds or thousands of stars at once, as a **star cluster**. Most clusters drift apart over hundreds of millions of years. The Sun was almost certainly born in one, its siblings now scattered around the galaxy.

:::example
title: Before fusion, could the Sun shine just by shrinking? The energy released by collapsing to its size is about $\dfrac{GM^2}{R}$. Find how long it would last.

1. $\dfrac{GM^2}{R} = \dfrac{6.67 \times 10^{-11} \times (2.0 \times 10^{30})^2}{6.96 \times 10^8}$.
   why: The gravitational energy given up by falling together.
   uses: [physics:potential-energy]

2. $\approx 3.8 \times 10^{41}$ J.
   why: Work out the numerator, $2.67 \times 10^{50}$, then divide.
   uses: []

3. Time at today's luminosity: $\dfrac{3.8 \times 10^{41}}{3.85 \times 10^{26}} \approx 1.0 \times 10^{15}$ s.
   why: Energy divided by power.
   uses: [the-sun]

4. **About 30 million years.** That is long for a protostar, but far too short for the Sun's 4.6 billion year history. Shrinking alone cannot power a star for long: fusion is needed.
   why: $1.0 \times 10^{15}$ s ÷ $3.16 \times 10^7$ s per year.
   uses: []
:::

:::practice
q: A collapsing cloud core shrinks to a tenth of its radius. By [[physics:angular-momentum|conservation of angular momentum]], how much faster does it spin?
answer: Spin goes as $\frac{1}{R^2}$, so **100 times faster**.
:::

:::problems
q: Why must a cloud be cold and dense before it collapses?
answer: **Its gas pressure must be low enough for gravity to win.**

q: What heats a protostar before fusion starts?
answer: **Its own shrinking**: falling gas turns gravitational energy into heat.

q: At what core temperature does hydrogen fusion begin?
answer: **About 10 million K.**

q: What stops a new star from collapsing further?
answer: **The pressure from fusion's heat** balances gravity.

q: A cloud core shrinks to a hundredth of its radius. How much faster does it spin?
answer: **10,000 times.**

q: Why do collapsing clouds form discs?
answer: **They spin faster as they shrink**, and the spin flattens them, like pizza dough thrown in the air.

q: A gas ball has 0.05 solar masses. What becomes of it?
answer: **A brown dwarf**: under 0.08 solar masses, the core never gets hot enough for hydrogen fusion.

q: How many Jupiter masses is 0.08 solar masses? (The Sun is 1047 Jupiters.)
answer: $0.08 \times 1047 \approx$ **84 Jupiters**.

q: Where on the H–R diagram does a new 10 solar mass star join the main sequence?
answer: **At the top left**: hot, blue and very luminous.

q: Shrinking could power the Sun for about 30 million years. Why can't that be its main power source?
answer: **The Sun is 4.6 billion years old**, over 100 times longer.

q: Why is the Orion Nebula glowing?
answer: **Young, hot stars just formed inside it** light up the gas around them.
:::
