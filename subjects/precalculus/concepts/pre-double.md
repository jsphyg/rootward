---
id: pre-double
title: Double angles
prereqs: [pre-sumcos, pre-pythid]
big: Put the same angle in twice, and the sum rules turn into the double-angle rules.
recap: $\sin 2x = 2\sin x\cos x$. For cosine there are three forms: $\cos 2x = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x$. The sine of a doubled angle is not double the sine.
check:
  q: $\sin x = \tfrac{3}{5}$ and $x$ is sharp. What is $\sin 2x$?
  options: ["$\tfrac{6}{5}$", "$\tfrac{12}{25}$", "$\tfrac{7}{25}$", "$\tfrac{24}{25}$"]
  answer: 3
  why: The cosine is $\tfrac{4}{5}$, so 2 × $\tfrac{3}{5}$ × $\tfrac{4}{5}$ = $\tfrac{24}{25}$. Doubling the sine gives $\tfrac{6}{5}$, which is more than 1 and so impossible. $\tfrac{7}{25}$ is $\cos 2x$.
---

## Twice the angle is not twice the height

At 30° the sine is 0.5. At 60° it is not 1. It is 0.866. Doubling the angle does not double the height, because the circle bends over.

So what does it do? Use the sum rule with both angles equal to $x$:

$$\sin(x + x) = \sin x\cos x + \cos x\sin x$$

$$\sin 2x = 2\sin x\cos x$$

Check it with 30°: $2 \times 0.5 \times 0.866 = 0.866$. Yes.

## Cosine has three faces

$$\cos(x + x) = \cos x\cos x - \sin x\sin x$$

$$\cos 2x = \cos^2 x - \sin^2 x$$

Now use the Pythagorean identity. Swap $\sin^2 x$ for $1 - \cos^2 x$, or $\cos^2 x$ for $1 - \sin^2 x$:

$$\cos 2x = 2\cos^2 x - 1 \qquad \cos 2x = 1 - 2\sin^2 x$$

All three are the same number. **Pick the one that fits.** If you know only the sine, use the last. If you know only the cosine, use the middle one.

:::widget graph
title: Double inside, not outside
x: 0 6.3
y: -2.3 2.3
pi: yes
fn: 2 * sin(x) ; tan
fn: sin(2 * x) ; cv
s: a | Angle x | 0 | 6.2 | 0.1 | 0.8
dot: a, sin(2 * a)
dot: a, 2 * sin(a)
read: sin 2x = <b>{sin(2 * a)}</b>, but 2 sin x = {2 * sin(a)}. And 2 sin x cos x = <b>{2 * sin(a) * cos(a)}</b>.
caption: The green dashes are 2 sin x, twice as tall. The teal curve is sin 2x, twice as fast. They are very different.
:::

## Tangent too

From the tangent sum rule: $\tan 2x = \dfrac{2\tan x}{1 - \tan^2 x}$.

## Reading them backwards

$\sin x\cos x$ is half of $\sin 2x$. This turns a product of two waves into one wave. It is a handy trick in calculus and in physics.

:::example
title: $\cos x = -\tfrac{5}{13}$ and $x$ is in Quadrant II. Find $\sin 2x$, $\cos 2x$ and the quadrant of $2x$.

1. $\sin x = \sqrt{1 - \dfrac{25}{169}} = \dfrac{12}{13}$, positive in Quadrant II.
   why: The rule for $\sin 2x$ needs both values.
   uses: [pre-pythid]

2. $\sin 2x = 2 \times \dfrac{12}{13} \times \left(-\dfrac{5}{13}\right) = -\dfrac{120}{169}$.
   why: Twice sine times cosine.
   uses: [pre-sumcos]

3. $\cos 2x = 2 \times \dfrac{25}{169} - 1 = -\dfrac{119}{169}$.
   why: This form uses only the cosine we were given.
   uses: []

4. Both are negative, so $2x$ is in **Quadrant III**.
   why: Left and down.
   uses: []

5. Check: $\left(\dfrac{120}{169}\right)^2 + \left(\dfrac{119}{169}\right)^2 = \dfrac{14400 + 14161}{28561} = 1$.
   why: Any sine and cosine of the same angle must pass this test.
   uses: [pre-pythid]
:::

:::practice
q: $\sin x = \tfrac{1}{3}$. Find $\cos 2x$.
answer: Use the form with only the sine: $1 - 2 \times \tfrac{1}{9} =$ **$\tfrac{7}{9}$**.
:::

:::problems
q: $\sin x = 0.6$ and $\cos x = 0.8$. Find $\sin 2x$.
answer: $2 \times 0.6 \times 0.8 =$ **0.96**.

q: Same $x$. Find $\cos 2x$.
answer: $0.64 - 0.36 =$ **0.28**.

q: $\cos x = \tfrac{1}{4}$. Find $\cos 2x$.
answer: $2 \times \tfrac{1}{16} - 1 =$ **$-\tfrac{7}{8}$**.

q: $\tan x = \tfrac{1}{2}$. Find $\tan 2x$.
answer: $\dfrac{1}{1 - \tfrac{1}{4}} =$ **$\tfrac{4}{3}$**.

q: Work out $2\sin 15°\cos 15°$ exactly.
answer: $\sin 30° =$ **$\tfrac{1}{2}$**.

q: Work out $\cos^2 22.5° - \sin^2 22.5°$ exactly.
answer: $\cos 45° =$ **$\tfrac{\sqrt{2}}{2}$**.

q: Work out $1 - 2\sin^2 75°$ exactly.
answer: $\cos 150° =$ **$-\tfrac{\sqrt{3}}{2}$**.

q: Write $\sin x\cos x$ using one sine.
answer: **$\tfrac{1}{2}\sin 2x$**

q: Write $6\sin 4x\cos 4x$ using one sine.
answer: $3 \times 2\sin 4x\cos 4x =$ **$3\sin 8x$**.

q: Simplify $\dfrac{\sin 2x}{\sin x}$.
answer: $\dfrac{2\sin x\cos x}{\sin x} =$ **$2\cos x$**.

q: Simplify $\dfrac{1 - \cos 2x}{\sin 2x}$.
answer: The top is $2\sin^2 x$. $\dfrac{2\sin^2 x}{2\sin x\cos x} =$ **$\tan x$**.

q: Prove that $(\sin x + \cos x)^2 = 1 + \sin 2x$.
answer: Expand: $\sin^2 x + \cos^2 x + 2\sin x\cos x = 1 + \sin 2x$. **Done.**

q: A ball thrown at speed $v$ and angle $\theta$ lands $\dfrac{2v^2\sin\theta\cos\theta}{g}$ away. Rewrite this, and find the best angle.
answer: It is $\dfrac{v^2\sin 2\theta}{g}$. That is biggest when $\sin 2\theta = 1$, so $2\theta = 90°$ and **$\theta = 45°$**.
:::
