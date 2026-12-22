---
id: pre-build
title: Building a function from a situation
prereqs: [algebra:alg-model, algebra:alg-compose]
big: To study a real situation, turn it into one function with one input.
recap: Name the quantity you want and the quantity you can choose. Write a formula for the first. If it has two unknowns, use a fact that links them to replace one. You end with one output that depends on one input, plus the inputs that make sense.
check:
  q: A rectangle has a perimeter of 20 and a width of $x$. What is its area?
  options: ["$x(10 - x)$", "$x(20 - x)$", "$20x$", "$x + (10 - x)$"]
  answer: 0
  why: Width plus length is half the perimeter, 10. So the length is $10 - x$ and the area is $x(10 - x)$. Using $20 - x$ forgets that a rectangle has two of each side.
---

## A fence with a limited budget

You have 40 meters of fence for a rectangular garden. How big can the garden be?

It depends on the shape. Try a few.

| width | length | area |
|---|---|---|
| 2 | 18 | 36 |
| 5 | 15 | 75 |
| 10 | 10 | 100 |
| 15 | 5 | 75 |

*Notice: the fence is always 40 meters, but the area changes with the width.*

So area is a *function of the width*. Once you have that function, you can graph it, find its top and answer the question for good.

## The recipe

1. **Draw it.** Label what you know.
2. **Name the output.** What do you want to know? Here, the area $A$.
3. **Write a formula for it.** $A = wl$. This has two unknowns.
4. **Find the link.** What fact ties the unknowns together? The fence: $2w + 2l = 40$.
5. **Replace.** From the link, $l = 20 - w$. So $A = w(20 - w)$.
6. **Say which inputs make sense.** Both sides must be positive, so $0 < w < 20$.

The fact in step 4 is called the {{constraint|constraint}}. It is the rule you are not allowed to break.

**Why get down to one input?** With two unknowns you cannot draw an ordinary graph. With one, everything you know about functions works.

:::widget graph
title: One garden for each width
x: 0 20
y: 0 110
fn: x * (20 - x) ; cv
s: a | Width w | 1 | 19 | 1 | 4 | m
dot: a, a * (20 - a)
read: Length = 20 − {a} = {20 - a} m. Area = <b>{a * (20 - a)}</b> square meters.
caption: Each point on the curve is one possible garden. The top is the square, 10 by 10.
:::

## Functions inside functions

Sometimes the output depends on one thing, and that thing depends on another. A balloon's radius grows with time: $r = 2t$. Its volume depends on the radius: $V = \tfrac{4}{3}\pi r^3$. Put one inside the other:

$$V = \tfrac{4}{3}\pi (2t)^3 = \tfrac{32}{3}\pi t^3$$

Now the volume is a function of time. That is composition at work.

## Where this leads

Finding the best value of a function like this is called [[calculus:optimization|optimization]]. In calculus, the calculus part of those problems is short. Building the function is where most people get stuck. So it is worth practicing now.

:::example
title: An open box is made from a 12 by 12 inch square of cardboard. You cut a square of side $x$ from each corner and fold up the sides. Write the volume as a function of $x$.

1. The output is the volume, $V = \text{length} \times \text{width} \times \text{height}$.
   why: Begin with what you want to know.
   uses: [algebra:alg-model]

2. The height is $x$.
   why: The flaps that fold up are as deep as the cut squares.
   uses: []

3. The base is a square with side $12 - 2x$.
   why: Each edge loses a square at *both* ends. This is the step people miss.
   uses: []

4. So **$V(x) = x(12 - 2x)^2$**.
   why: Everything now depends on the one choice, $x$.
   uses: [algebra:alg-compose]

5. The inputs that make sense are $0 < x < 6$.
   why: At $x = 6$ the cuts meet in the middle and there is no base left.
   uses: []

6. Test one value: $V(2) = 2 \times 8^2 = 128$ cubic inches.
   why: A quick number shows that the formula behaves.
   uses: []
:::

:::practice
q: Two numbers add to 30. Write their product as a function of one of them, $x$.
answer: The other number is $30 - x$. The product is **$P(x) = x(30 - x)$**.
:::

:::problems
q: A square has side $s$. Write its perimeter as a function of $s$.
answer: **$P(s) = 4s$**

q: A square has area $A$. Write its side as a function of $A$.
answer: $A = s^2$, so **$s = \sqrt{A}$**.

q: Write a square's perimeter as a function of its area $A$.
answer: Side $\sqrt{A}$, four of them: **$P = 4\sqrt{A}$**.

q: A rectangle's length is 3 more than its width $w$. Write its area as a function of $w$.
answer: **$A = w(w + 3)$**

q: A rectangle has perimeter 50 and width $w$. Write its area.
answer: The length is $25 - w$, so **$A = w(25 - w)$**.

q: A farmer has 60 m of fence and uses a straight river as one side of a rectangle. The two sides that touch the river have length $x$. Write the area.
answer: The fence makes only three sides: $x + x + l = 60$, so $l = 60 - 2x$. **$A = x(60 - 2x)$**.

q: A rectangle has area 100 and width $w$. Write its perimeter as a function of $w$.
answer: The length is $\dfrac{100}{w}$. **$P = 2w + \dfrac{200}{w}$**.

q: A circle has circumference $C$. Write its area as a function of $C$.
answer: $r = \dfrac{C}{2\pi}$, so $A = \pi r^2 =$ **$\dfrac{C^2}{4\pi}$**.

q: A point $(x, y)$ is on the line $y = 2x + 1$. Write its distance from the origin as a function of $x$.
answer: $\sqrt{x^2 + y^2} =$ **$\sqrt{x^2 + (2x + 1)^2}$**.

q: A ticket costs 10 dollars and 200 people come. Each 1 dollar rise loses 8 people. Write the money taken after $x$ rises.
answer: The price is $10 + x$ and the crowd is $200 - 8x$. **$R = (10 + x)(200 - 8x)$**.

q: A closed can holds 300 cubic centimeters and has radius $r$. Write its height as a function of $r$.
answer: $\pi r^2 h = 300$, so **$h = \dfrac{300}{\pi r^2}$**.

q: An oil spill is a circle whose radius grows 3 meters each hour. Write its area after $t$ hours.
answer: The radius is $3t$. $A = \pi (3t)^2 =$ **$9\pi t^2$**.
:::
