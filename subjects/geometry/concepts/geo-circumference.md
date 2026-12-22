---
id: geo-circumference
title: The distance around a circle
prereqs: [geo-circle]
big: The distance around any circle is a little more than three times its width, a number called π.
recap: Circumference $C = \pi d = 2 \pi r$. π is about 3.14159.
check:
  q: What is the circumference of a circle with radius 5?
  options: ["$10\pi$", "$5\pi$", "$25\pi$", "$2.5\pi$"]
  answer: 0
  why: C = 2πr = 10π. 25π is the area.
---

## Measure any lid

Wrap a string around a jar lid, then lay it across the lid. It goes across a bit more than three times. This happens for **every** circle, because all circles are similar.

The number is called {{pi|π}}:

$$\pi = \frac{C}{d} \approx 3.14159$$

So $C = \pi d = 2 \pi r$.

:::widget geo
title: Unroll the rim
view: -1 21 -0.8 7
s: r | Radius | 0.5 | 3 | 0.5 | 1.5
pt: O = 3, r ; -
circle: O r
pt: A = 0, -0.3 ; -
pt: B = 2 * pi * r, -0.3 ; -
pt: C = 3 - r, r ; -
pt: D = 3 + r, r ; -
seg: C D ; sec
seg: A B ; sec
read: Width {2 * r}. Around {2 * pi * r:2}. Around ÷ width = <b>{pi:5}</b>
caption: The bottom line is the rim laid flat: always a bit over three widths.
:::

π never ends and never repeats. Leave it as π for an exact answer. Use 3.14 for an estimate.

:::example
title: A wheel is 70 cm across. How far does it travel in 100 turns?

1. One turn covers $\pi d = 70\pi$ cm.
   why: A rolling wheel lays down its rim.
   uses: [geo-circle]

2. 100 turns: $7000\pi \approx 21991$ cm.
   why: Multiply.
   uses: []

3. **About 220 m.**
   why: 100 cm make a meter.
   uses: []
:::

:::practice
q: A circle's circumference is $18\pi$. Radius?
answer: $2\pi r = 18\pi$, so **r = 9**.
:::

:::problems
q: Diameter 10. Circumference?
answer: **$10\pi$**.

q: Radius 3. Circumference?
answer: **$6\pi$**.

q: Radius 7, using 3.14.
answer: $2 \times 3.14 \times 7 =$ **43.96**.

q: Circumference $40\pi$. Diameter?
answer: **40**.

q: Double the radius. What happens to the circumference?
answer: It **doubles**.

q: Distance around a half circle of diameter 8, including the straight edge?
answer: **$4\pi + 8$**, about 20.57.

q: A track has circumference 400 m. Diameter?
answer: $400 \div \pi \approx$ **127.3 m**.
:::
