---
id: alg-ellipse
title: Ellipses and orbital foci
prereqs: [alg-circle]
big: An ellipse keeps the sum of distances to two fixed points constant.
recap: An ellipse keeps the sum of distances to two fixed points constant. For x²/a² + y²/b² = 1 with a greater than b, the semiaxes are a and b. At the top, a right triangle has hypotenuse a and leg b. The distance from center to focus is √(a² − b²).
check:
  q: Find the focal distance from the center of x²/625 + y²/400 = 1.
  options: ["15", "5", "25"]
  answer: 0
  why: Subtract the two denominators to get 225. Take its positive square root. That gives **15**.
---

## Unit 14 · Conic sections and synthesis

Pin the ends of a loose string to two points. Pull the string taut with a pencil and trace. Each pin is a focus. A planet in an ideal elliptical orbit has its star at one focus.

## How it works

{{alg-ellipse|Ellipses and orbital foci}} — For x²/a² + y²/b² = 1 with a greater than b, the semiaxes are a and b. At the top, a right triangle has hypotenuse a and leg b. The distance from center to focus is √(a² − b²).

:::widget algebra-plot
ellipse
caption: Changing the long half-axis moves both foci.
:::

:::example
title: Find the focal distance from the center of x²/225 + y²/144 = 1.

1. Subtract the two denominators to get 81. Take its positive square root.
   why: For x²/a² + y²/b² = 1 with a greater than b, the semiaxes are a and b. At the top, a right triangle has hypotenuse a and leg b. The distance from center to focus is √(a² − b²).
   uses: [alg-circle]

2. **9**
   why: An ellipse keeps the sum of distances to two fixed points constant.
   uses: []
:::

:::practice
q: Find the focal distance from the center of x²/400 + y²/256 = 1.
answer: Subtract the two denominators to get 144. Take its positive square root. **12**
:::

:::problems
q: Find the focal distance from the center of x²/100 + y²/64 = 1.
answer: Subtract the two denominators to get 36. Take its positive square root. **6**

q: Find the focal distance from the center of x²/900 + y²/576 = 1.
answer: Subtract the two denominators to get 324. Take its positive square root. **18**

q: Find the focal distance from the center of x²/1225 + y²/784 = 1.
answer: Subtract the two denominators to get 441. Take its positive square root. **21**

q: Find the focal distance from the center of x²/1600 + y²/1024 = 1.
answer: Subtract the two denominators to get 576. Take its positive square root. **24**

q: Find the focal distance from the center of x²/2025 + y²/1296 = 1.
answer: Subtract the two denominators to get 729. Take its positive square root. **27**

q: Find the focal distance from the center of x²/2500 + y²/1600 = 1.
answer: Subtract the two denominators to get 900. Take its positive square root. **30**

q: Find the focal distance from the center of x²/3025 + y²/1936 = 1.
answer: Subtract the two denominators to get 1089. Take its positive square root. **33**

q: Find the focal distance from the center of x²/3600 + y²/2304 = 1.
answer: Subtract the two denominators to get 1296. Take its positive square root. **36**

q: Find the focal distance from the center of x²/4225 + y²/2704 = 1.
answer: Subtract the two denominators to get 1521. Take its positive square root. **39**

q: Find the focal distance from the center of x²/4900 + y²/3136 = 1.
answer: Subtract the two denominators to get 1764. Take its positive square root. **42**

q: Find the focal distance from the center of x²/5625 + y²/3600 = 1.
answer: Subtract the two denominators to get 2025. Take its positive square root. **45**

q: Find the focal distance from the center of x²/6400 + y²/4096 = 1.
answer: Subtract the two denominators to get 2304. Take its positive square root. **48**

q: Where are the foci of x²/9 + y²/25 = 1?
answer: The longer axis is vertical. The focal distance is √16, giving **(0, ±4)**.
:::
