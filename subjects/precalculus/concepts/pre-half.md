---
id: pre-half
title: Half angles and lowering powers
prereqs: [pre-double]
big: Turn the double-angle rule around, and a squared sine or cosine becomes a plain wave.
recap: $\sin^2 x = \dfrac{1 - \cos 2x}{2}$ and $\cos^2 x = \dfrac{1 + \cos 2x}{2}$. These trade a square for a doubled angle. Taking the square root gives the sine and cosine of half an angle.
check:
  q: Which equals $\cos^2 x$?
  options: ["$\tfrac{1}{2}(1 - \cos 2x)$", "$\tfrac{1}{2}(1 + \cos 2x)$", "$\cos 2x + 1$", "$2\cos 2x - 1$"]
  answer: 1
  why: Start from $\cos 2x = 2\cos^2 x - 1$, add 1 and halve. The version with a minus is $\sin^2 x$. Test with x = 0: $\cos^2 0 = 1$, and only the right choice gives 1.
---

## What does a squared wave look like?

Square the cosine wave. No square is negative, so the bottoms flip up. The result bounces between 0 and 1.

:::widget graph
title: A square is a faster wave
x: -0.3 6.6
y: -1.3 1.3
pi: yes
fn: cos(x) ; tan
fn: cos(x)^2 ; cv
fn: 0.5 ; dim
s: a | Angle x | 0 | 6.3 | 0.1 | 0.5
dot: a, cos(a)^2
read: cos² = <b>{cos(a)^2:3}</b> and ½ + ½ cos 2x = <b>{0.5 + 0.5 * cos(2 * a):3}</b>
caption: The teal curve, cos² x, is a plain wave again. Its middle is ½, its amplitude is ½ and it repeats twice as often.
:::

*Notice: it is a perfect cosine wave with half the height, half as long, and lifted.* In symbols:

$$\cos^2 x = \frac{1 + \cos 2x}{2}$$

## Where the rules come from

Take $\cos 2x = 2\cos^2 x - 1$. Add 1 and divide by 2. That is it.

Take $\cos 2x = 1 - 2\sin^2 x$ and solve for the square:

$$\sin^2 x = \frac{1 - \cos 2x}{2}$$

They are called the {{power-reduce|power-reducing}} rules, because the square is gone. In calculus, a square is hard to work with and a plain wave is easy. So people use these all the time.

**Which has the minus?** Test $x = 0$. $\sin^2 0 = 0$, so sine needs $1 - 1$. $\cos^2 0 = 1$, so cosine needs $1 + 1$.

## Half angles

In the same rules, let the doubled angle be $\theta$. Then $x$ is $\tfrac{\theta}{2}$. Take square roots:

$$\sin\frac{\theta}{2} = \pm\sqrt{\frac{1 - \cos\theta}{2}} \qquad \cos\frac{\theta}{2} = \pm\sqrt{\frac{1 + \cos\theta}{2}}$$

The $\pm$ does not mean both. The quadrant of the *half* angle decides which.

For tangent there is a form with no root and no sign to choose: $\tan\dfrac{\theta}{2} = \dfrac{1 - \cos\theta}{\sin\theta}$.

:::example
title: Rewrite $\sin^4 x$ without any powers.

1. $\sin^4 x = (\sin^2 x)^2 = \left(\dfrac{1 - \cos 2x}{2}\right)^2$.
   why: A fourth power is a square of a square. Lower the inner one first.
   uses: [pre-double]

2. $= \dfrac{1 - 2\cos 2x + \cos^2 2x}{4}$.
   why: Multiply out the square.
   uses: []

3. There is still a square. $\cos^2 2x = \dfrac{1 + \cos 4x}{2}$.
   why: Use the rule again. The angle $2x$ doubles to $4x$.
   uses: []

4. $\sin^4 x = \dfrac{1}{4} - \dfrac{1}{2}\cos 2x + \dfrac{1}{8} + \dfrac{1}{8}\cos 4x$.
   why: Divide each piece by 4.
   uses: []

5. So **$\sin^4 x = \tfrac{3}{8} - \tfrac{1}{2}\cos 2x + \tfrac{1}{8}\cos 4x$**.
   why: Add the two plain numbers. At $x = 0$ it gives $\frac{3}{8} - \frac{4}{8} + \frac{1}{8} = 0$, as it should.
   uses: []
:::

:::practice
q: Find $\sin 22.5°$ exactly.
answer: It is half of 45°, and positive. $\sqrt{\dfrac{1 - \frac{\sqrt{2}}{2}}{2}} =$ **$\dfrac{\sqrt{2 - \sqrt{2}}}{2}$**, about 0.383.
:::

:::problems
q: Write $\sin^2 x$ without a square.
answer: **$\dfrac{1 - \cos 2x}{2}$**

q: Write $\cos^2 3x$ without a square.
answer: **$\dfrac{1 + \cos 6x}{2}$**

q: Write $4\sin^2 5x$ without a square.
answer: $4 \times \dfrac{1 - \cos 10x}{2} =$ **$2 - 2\cos 10x$**.

q: $\cos 2x = 0.2$. Find $\cos^2 x$.
answer: $\dfrac{1.2}{2} =$ **0.6**.

q: $\cos 2x = 0.2$. Find $\sin^2 x$.
answer: $\dfrac{0.8}{2} =$ **0.4**.

q: Find $\cos 22.5°$ exactly.
answer: **$\dfrac{\sqrt{2 + \sqrt{2}}}{2}$**

q: Find $\cos 15°$ exactly as half of 30°.
answer: $\sqrt{\dfrac{1 + \frac{\sqrt{3}}{2}}{2}} =$ **$\dfrac{\sqrt{2 + \sqrt{3}}}{2}$**, about 0.966.

q: Find $\tan 22.5°$ exactly.
answer: $\dfrac{1 - \frac{\sqrt{2}}{2}}{\frac{\sqrt{2}}{2}} = \dfrac{2 - \sqrt{2}}{\sqrt{2}} =$ **$\sqrt{2} - 1$**.

q: $\cos\theta = \tfrac{7}{25}$ and $\theta$ is sharp. Find $\sin\tfrac{\theta}{2}$.
answer: $\sqrt{\dfrac{18/25}{2}} = \sqrt{\dfrac{9}{25}} =$ **$\tfrac{3}{5}$**.

q: $\cos\theta = -\tfrac{1}{8}$ and $\theta$ is between 180° and 270°. Find $\cos\tfrac{\theta}{2}$.
answer: The half angle is between 90° and 135°, where cosine is negative. $-\sqrt{\dfrac{7/8}{2}} =$ **$-\tfrac{\sqrt{7}}{4}$**.

q: What is the average height of the curve $y = \sin^2 x$?
answer: Its midline: **$\tfrac{1}{2}$**.

q: What is the period of $y = \cos^2 x$?
answer: It is a wave in $2x$: **$\pi$**.

q: Write $\sin^2 x\cos^2 x$ without squares.
answer: It is $\left(\tfrac{1}{2}\sin 2x\right)^2 = \tfrac{1}{4}\sin^2 2x =$ **$\dfrac{1 - \cos 4x}{8}$**.
:::
