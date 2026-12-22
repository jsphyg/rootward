---
id: pre-rect
title: Area from thin rectangles
prereqs: [pre-sigma]
big: Fill the space under a curve with thin rectangles, add them up, and let them get thinner.
recap: Cut the interval into $n$ strips of equal width. In each strip, draw a rectangle as high as the curve. Add all the areas. More strips give a better answer. The number that the sums close in on is the exact area. Calculus calls it the integral.
check:
  q: You estimate the area under a rising curve with rectangles as high as the curve's right end in each strip. Is the estimate too big or too small?
  options: ["Too big", "Too small", "Exactly right", "It depends on the number of strips"]
  answer: 0
  why: On a rising curve, the right end is the highest place in each strip. So each rectangle sticks out above the curve. More strips make the error smaller, but it is still too big.
---

## How big is a pond?

You know the area of a rectangle, a triangle and a circle. What is the area of a pond, or of the space under the curve $y = x^2$?

There is no ready formula. But rectangles are easy. So fill the space with rectangles.

:::widget rects
caption: The curve is y = x² from 0 to 3. Each rectangle is as high as the curve at its right end. Add more, and watch the total settle.
:::

With 6 rectangles the total is about 11.4. With 60 it is about 9.2. It is heading for 9.

## Setting it up

For the area under $f$ from $a$ to $b$ with $n$ rectangles:

1. **Width:** $w = \dfrac{b - a}{n}$. All are the same.
2. **Right ends:** $x_k = a + kw$ for $k = 1, 2, \dots, n$.
3. **Heights:** $f(x_k)$.
4. **Total:**

$$\sum_{k=1}^{n} f(x_k)\, w$$

It is height times width, added up. That is all it says. These totals have a name in calculus, [[calculus:riemann-sums|Riemann sums]].

## Too big and too small

On a curve that rises, the right ends give too much. The *left* ends give too little. The truth is in between.

For $y = x^2$ from 0 to 3 with 6 strips, the right ends give 11.375 and the left ends give 6.875. So the true area is trapped between them. With more strips, the trap closes.

## Getting it exactly

For $y = x^2$ from 0 to 3, the width is $\dfrac{3}{n}$ and the right ends are $\dfrac{3k}{n}$. So

$$\sum_{k=1}^{n} \left(\frac{3k}{n}\right)^2 \times \frac{3}{n} = \frac{27}{n^3}\sum_{k=1}^{n} k^2 = \frac{27}{n^3} \times \frac{n(n + 1)(2n + 1)}{6}$$

For large $n$, only the leading part counts: $\dfrac{27 \times 2n^3}{6n^3} = 9$.

**The area is exactly 9.** You have now done by hand what the second half of calculus does with a one-line shortcut.

## Area is not only area

If the curve is your *speed*, then height times width is speed times time, and that is distance. So the area under a speed graph is how far you went. In the same way it can be water from a tap, or money from a flow of sales.

:::example
title: Estimate the area under $y = x^2 + 1$ from 0 to 2 with 4 rectangles, using right ends.

1. Width: $\dfrac{2 - 0}{4} = 0.5$.
   why: Four equal strips across a distance of 2.
   uses: []

2. Right ends: 0.5, 1, 1.5 and 2.
   why: Start at 0 and step by 0.5. The first right end is 0.5.
   uses: [pre-sigma]

3. Heights: 1.25, 2, 3.25 and 5.
   why: Put each one into $x^2 + 1$.
   uses: []

4. Total: $0.5 \times (1.25 + 2 + 3.25 + 5) = 0.5 \times 11.5 =$ **5.75**.
   why: The width is the same in every term, so take it out in front.
   uses: [pre-sigma]

5. The curve rises, so this is too big. The exact area is $4\tfrac{2}{3}$, about 4.67.
   why: Left ends would give 3.75. The true value is between the two.
   uses: []
:::

:::practice
q: Estimate the area under $y = x^2$ from 0 to 4 with 4 rectangles, using right ends.
answer: The width is 1 and the heights are 1, 4, 9 and 16. Total: **30**.
:::

:::problems
q: You cut the interval from 2 to 10 into 16 strips. How wide is each?
answer: $8 \div 16 =$ **0.5**.

q: You cut the interval from 0 to 3 into 6 strips. What are the first and the last right ends?
answer: **0.5 and 3**

q: Estimate the area under $y = x$ from 0 to 4 with 4 rectangles and right ends.
answer: $1 + 2 + 3 + 4 =$ **10**.

q: What is the exact area under $y = x$ from 0 to 4?
answer: It is a triangle: $\tfrac{1}{2} \times 4 \times 4 =$ **8**.

q: Estimate the area under $y = x$ from 0 to 4 with 4 rectangles and left ends.
answer: $0 + 1 + 2 + 3 =$ **6**.

q: Estimate the area under $y = \dfrac{1}{x}$ from 1 to 3 with 2 rectangles and right ends.
answer: $\dfrac{1}{2} + \dfrac{1}{3} =$ **$\dfrac{5}{6}$**.

q: Is that estimate too big or too small?
answer: $\dfrac{1}{x}$ falls, so the right end is the lowest place: **too small**.

q: Estimate the area under $y = 10 - x^2$ from 0 to 3 with 3 rectangles and right ends.
answer: Heights 9, 6 and 1: **16**.

q: Estimate the area under $y = \sin x$ from 0 to $\pi$ with 4 rectangles and right ends.
answer: $\dfrac{\pi}{4}\left(\dfrac{\sqrt{2}}{2} + 1 + \dfrac{\sqrt{2}}{2} + 0\right) \approx$ **1.896**. The exact area is 2.

q: A runner's speed is 3, 4, 5 and 4 meters per second in four 10-second stretches. About how far do they run?
answer: $10 \times (3 + 4 + 5 + 4) =$ **160 meters**.

q: Water runs from a tap at 6 liters a minute for 5 minutes. What is the area under the graph of the flow, and what does it mean?
answer: $6 \times 5 =$ **30**. It is the number of liters.

q: With $n$ rectangles, the area under $y = x^2$ from 0 to 1 is $\dfrac{(n + 1)(2n + 1)}{6n^2}$. What is the exact area?
answer: Far out, the leading parts give $\dfrac{2n^2}{6n^2} =$ **$\dfrac{1}{3}$**.

q: What does that formula give for $n = 10$?
answer: $\dfrac{11 \times 21}{600} =$ **0.385**.
:::
