---
id: pre-symmetry
title: Mirror angles
prereqs: [pre-unit, pre-evenodd]
big: Flip an angle across a line of the circle, and its sine and cosine change in a predictable way.
recap: Turning the other way flips the sine and keeps the cosine: $\sin(-x) = -\sin x$ and $\cos(-x) = \cos x$. Taking an angle from $\tfrac{\pi}{2}$ swaps them: $\sin(\tfrac{\pi}{2} - x) = \cos x$. Taking it from $\pi$ keeps the sine and flips the cosine.
check:
  q: $\sin 25° \approx 0.423$. What is $\cos 65°$?
  options: ["About $-0.423$", "About 0.577", "About 0.423", "About 0.906"]
  answer: 2
  why: 25° and 65° add to 90°, so the sine of one is the cosine of the other. 0.577 is 1 − 0.423, which has no meaning here. 0.906 is $\cos 25°$.
---

## Three mirrors

The unit circle is very symmetric. Reflect a point and you get another point of the circle. Each mirror gives a pair of rules.

**Mirror one: the x-axis.** Turn by $x$ clockwise instead of counterclockwise. The point ends up as far *below* the axis as it was above. Across is the same. Up is flipped.

$$\cos(-x) = \cos x \qquad \sin(-x) = -\sin x$$

**Mirror two: the y-axis.** The angle $\pi - x$ is the mirror image, left to right. Up is the same. Across is flipped.

$$\cos(\pi - x) = -\cos x \qquad \sin(\pi - x) = \sin x$$

**Mirror three: the 45° line.** The angle $\tfrac{\pi}{2} - x$ is the mirror image across the diagonal. Reflecting in the diagonal swaps across and up.

$$\cos\left(\frac{\pi}{2} - x\right) = \sin x \qquad \sin\left(\frac{\pi}{2} - x\right) = \cos x$$

:::widget circle
mode: point
start: 30
caption: Compare 30° with 330° (the same as −30°), with 150° (180° − 30°) and with 60° (90° − 30°). Watch what stays and what flips.
:::

## Even, odd and "co"

The first pair says that cosine is even and sine is odd. Tangent is sine over cosine, so it is odd too: $\tan(-x) = -\tan x$.

The third pair explains the *co* in cosine. It is short for *complement*. The {{cofunction|cofunction}} rules say that the cosine of an angle is the sine of its complement. In a right triangle you can see why: the side opposite one sharp angle is adjacent to the other.

The same works for the other pairs. $\tan\left(\tfrac{\pi}{2} - x\right) = \cot x$ and $\sec\left(\tfrac{\pi}{2} - x\right) = \csc x$.

## Half a turn

Go to the exact opposite side of the circle and *both* flip.

$$\cos(x + \pi) = -\cos x \qquad \sin(x + \pi) = -\sin x$$

Divide the two, and the minus signs cancel. So the tangent is unchanged.

**You do not need to memorize eight rules.** Picture a point a little above the right-hand end of the circle. Reflect it. See which of its two numbers changed.

:::example
title: Simplify $\dfrac{\sin(-x)}{\cos(-x)} + \tan(\pi + x) + \cos\left(\tfrac{\pi}{2} - x\right)$.

1. $\dfrac{\sin(-x)}{\cos(-x)} = \dfrac{-\sin x}{\cos x} = -\tan x$.
   why: Sine is odd and cosine is even.
   uses: [pre-evenodd]

2. $\tan(\pi + x) = \tan x$.
   why: A half turn flips both sine and cosine, so their ratio stays.
   uses: [pre-unit]

3. $\cos\left(\dfrac{\pi}{2} - x\right) = \sin x$.
   why: Complements swap the two.
   uses: []

4. Add them: $-\tan x + \tan x + \sin x =$ **$\sin x$**.
   why: The tangents cancel.
   uses: []
:::

:::practice
q: $\cos 40° \approx 0.766$. Find $\cos(-40°)$, $\cos 140°$ and $\sin 50°$.
answer: Even: **0.766**. Mirror in the y-axis: **$-0.766$**. Complement: **0.766**. All to three places.
:::

:::problems
q: $\sin 20° \approx 0.342$. Find $\sin(-20°)$.
answer: **About $-0.342$**

q: Find $\sin 160°$.
answer: $180 - 160 = 20$. The sine is the same: **about 0.342**.

q: Find $\cos 70°$ from the same number.
answer: 70° and 20° are complements: **about 0.342**.

q: Find $\sin 200°$.
answer: A half turn past 20°: **about $-0.342$**.

q: $\tan 35° \approx 0.700$. Find $\tan(-35°)$ and $\tan 215°$.
answer: **About $-0.700$ and about 0.700**

q: Simplify $\cos(-x)\sec x$.
answer: $\cos x \times \dfrac{1}{\cos x} =$ **1**.

q: Simplify $\sin(-x)\csc x$.
answer: $-\sin x \times \dfrac{1}{\sin x} =$ **$-1$**.

q: Simplify $\sin\left(\tfrac{\pi}{2} - x\right)\tan x$.
answer: $\cos x \times \dfrac{\sin x}{\cos x} =$ **$\sin x$**.

q: Which sharp angle has $\sin\theta = \cos 12°$?
answer: The complement: **78°**.

q: Find $x$ if $\sin(2x) = \cos(x)$ and both $2x$ and $x$ are sharp.
answer: They must be complements: $2x + x = 90$, so $x =$ **30°**.

q: Work out $\sin^2 15° + \sin^2 75°$.
answer: $\sin 75° = \cos 15°$. So it is $\sin^2 15° + \cos^2 15° =$ **1**.

q: Simplify $\sin(\pi - x) + \sin(\pi + x)$.
answer: $\sin x - \sin x =$ **0**.

q: Is $\cos(x - y) = \cos(y - x)$?
answer: $y - x$ is the opposite of $x - y$, and cosine is even. **Yes.**
:::
