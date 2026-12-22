---
id: pre-near
title: Getting close: the idea of a limit
prereqs: [pre-holes]
big: A limit is the height a graph is heading for, whether or not it ever gets there.
recap: $\displaystyle\lim_{x \to a} f(x) = L$ means that $f(x)$ gets as close to $L$ as you like when $x$ gets close to $a$, from both sides. The value at $a$ itself does not matter. If the two sides head for different heights, there is no limit.
check:
  q: A graph heads for height 4 from both sides as $x$ nears 2, but there is a dot at $(2, 7)$ instead. What is the limit at 2?
  options: ["7", "4", "5.5", "There is no limit"]
  answer: 1
  why: The limit asks where the graph is heading, not what happens at the point. Both sides head for 4. The value at 2 is 7, and that is a separate fact.
---

## Heading for a place

You are walking to a friend's door. Even if the door is locked, anyone watching can tell where you are going.

A **limit** is that kind of statement. It is about where the graph is *heading*, not about arriving.

Take the fraction with a [[pre-holes|hole]] from earlier, $\dfrac{x^2 - 4}{x - 2}$. At $x = 2$ it has no value. But close by it is 3.99, 3.999, 4.001. It is plainly heading for 4. We write

$$\lim_{x \to 2} \frac{x^2 - 4}{x - 2} = 4$$

Read it: "The limit, as $x$ goes to 2, is 4."

:::widget graph
title: Closing in from both sides
x: -1 5
y: -1 7
s: a | Distance from 2 | 0.01 | 2 | 0.01 | 2
fn: (x^2 - 4)/(x - 2) ; cv
hole: 2, 4
dot: 2 - a, 4 - a
dot: 2 + a, 4 + a
read: From the left the height is <b>{4 - a:2}</b>. From the right it is <b>{4 + a:2}</b>.
caption: Shrink the distance. Both points slide toward the hole, but neither is ever in it.
:::

## Three ways to find one

1. **Put the number in.** If you get an ordinary number and the graph has no break there, that is the limit.
2. **Tidy first.** If you get $\frac{0}{0}$, there is something to cancel. Factor, or multiply by the conjugate, then put the number in.
3. **Make a table.** Try values closer and closer, from both sides.

$\frac{0}{0}$ does not mean "no answer". It means **"not finished yet"**.

## When there is no limit

- **The sides disagree.** The graph jumps. From the left it heads for 1 and from the right for 3. Then you can still give each {{onesided|one-sided limit}}.
- **It runs off.** Near a wall the heights grow without end.
- **It never settles.** $\sin\left(\frac{1}{x}\right)$ near 0 swings faster and faster.

## Why bother?

Because of one particular $\frac{0}{0}$. Speed is distance over time. Your speed *at an instant* is no distance over no time: $\frac{0}{0}$. A limit gives that a meaning. All of calculus rests on it, starting with [[calculus:limits|its own first page on limits]].

:::example
title: Find $\displaystyle\lim_{x \to 0} \frac{\sqrt{x + 9} - 3}{x}$.

1. Put in 0: $\dfrac{3 - 3}{0} = \dfrac{0}{0}$.
   why: Not finished yet. Something has to cancel.
   uses: [pre-holes]

2. Multiply the top and bottom by $\sqrt{x + 9} + 3$. The top becomes $(x + 9) - 9 = x$.
   why: The same two terms with the opposite sign clear the root.
   uses: []

3. $\dfrac{x}{x\left(\sqrt{x + 9} + 3\right)} = \dfrac{1}{\sqrt{x + 9} + 3}$.
   why: The $x$ that caused the trouble cancels.
   uses: [pre-holes]

4. Put in 0 now: $\dfrac{1}{3 + 3} =$ **$\dfrac{1}{6}$**.
   why: Check with a table: at $x = 0.01$ the original gives about 0.16662. That is close to $\frac{1}{6} \approx 0.16667$.
   uses: []
:::

:::practice
q: Find $\displaystyle\lim_{x \to 5} \frac{x^2 - 25}{x - 5}$.
answer: Cancel $x - 5$ to get $x + 5$, then put in 5: **10**.
:::

:::problems
q: $\displaystyle\lim_{x \to 3} (2x + 1)$
answer: No trouble: **7**.

q: $\displaystyle\lim_{x \to -1} (x^2 - 4)$
answer: **$-3$**

q: $\displaystyle\lim_{x \to 0} \frac{x^2 + 6x}{x}$
answer: Cancel to get $x + 6$: **6**.

q: $\displaystyle\lim_{x \to 1} \frac{x^2 + x - 2}{x - 1}$
answer: Factor and cancel to get $x + 2$: **3**.

q: $\displaystyle\lim_{x \to -3} \frac{x + 3}{x^2 - 9}$
answer: Cancel to get $\dfrac{1}{x - 3}$: **$-\dfrac{1}{6}$**.

q: $\displaystyle\lim_{h \to 0} \frac{(3 + h)^2 - 9}{h}$
answer: The top is $6h + h^2$. Cancel $h$: $6 + h \to$ **6**.

q: $\displaystyle\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$
answer: $x - 4 = (\sqrt{x} - 2)(\sqrt{x} + 2)$, so it is $\dfrac{1}{\sqrt{x} + 2}$: **$\dfrac{1}{4}$**.

q: Does $\displaystyle\lim_{x \to 0} \frac{|x|}{x}$ exist?
answer: From the right it is 1 and from the left it is $-1$. **No.**

q: Does $\displaystyle\lim_{x \to 2} \frac{1}{x - 2}$ exist?
answer: The heights run off, up on one side and down on the other. **No.**

q: A parking garage charges 3 dollars up to 1 hour and 5 dollars for anything longer, up to 2 hours. What does the price head for as the time nears 1 hour from above?
answer: **5 dollars**

q: For the same garage, is there a limit at 1 hour?
answer: From below it is 3 and from above it is 5. **No.**

q: $f(x) = x + 1$ for $x \ne 2$, and $f(2) = 10$. Find $\displaystyle\lim_{x \to 2} f(x)$.
answer: The graph heads for **3**. The 10 does not matter.

q: A table gives $f(0.9) = 4.81$, $f(0.99) = 4.98$, $f(1.01) = 5.02$ and $f(1.1) = 5.21$. What is your best guess for the limit at 1?
answer: Both sides close in on **5**.
:::
