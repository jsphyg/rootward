---
id: pre-lawcos
title: The law of cosines
prereqs: [pre-findangle, pre-exact]
big: The Pythagorean theorem works for every triangle once you add a correction for the angle.
recap: $c^2 = a^2 + b^2 - 2ab\cos C$, where $C$ is the angle between $a$ and $b$, and $c$ is across from it. If $C$ is 90°, the last part is zero. To find an angle from three sides, use $\cos C = \dfrac{a^2 + b^2 - c^2}{2ab}$.
check:
  q: Two sides are 5 and 8 with 60° between them. How long is the third side?
  options: ["$\sqrt{89}$", "3", "7", "$\sqrt{129}$"]
  answer: 2
  why: 25 + 64 − 2 × 5 × 8 × ½ = 49, and the root is 7. $\sqrt{89}$ leaves out the correction. $\sqrt{129}$ adds it instead of taking it away.
see: [geometry:geo-pythconv]
---

## Closing the gap

Open a drawing compass with legs of 6 and 8. How far apart are the tips?

- If the angle is 90°, it is $\sqrt{36 + 64} = 10$.
- If the angle is **smaller**, the tips are closer than 10.
- If the angle is **bigger**, they are farther than 10.

So the Pythagorean theorem needs a correction that depends on the angle.

$$c^2 = a^2 + b^2 - 2ab\cos C$$

:::widget anytri
mode: cos
caption: Set the angle to 90° and the correction vanishes. Below 90° it takes some away. Above 90° it adds, because the cosine is negative.
:::

Everything is in the last part.

- $C < 90°$: the cosine is positive, so you subtract. The side is shorter.
- $C = 90°$: the cosine is 0. It is plain Pythagoras.
- $C > 90°$: the cosine is negative. Subtracting a negative adds. The side is longer.

## Why it is true

Put corner $C$ at the origin, with side $a$ along the x-axis. Its end is at $(a, 0)$. The end of side $b$ is at $(b\cos C, b\sin C)$, by the unit circle.

The third side joins those two points. Its square is

$$(b\cos C - a)^2 + (b\sin C)^2$$

Multiply out: $b^2\cos^2 C - 2ab\cos C + a^2 + b^2\sin^2 C$. Since $\cos^2 C + \sin^2 C = 1$, the two $b^2$ parts join, and you have the law.

## When to use it

- **Two sides and the angle between them:** find the third side.
- **Three sides:** find any angle. Solve the law for the cosine:

$$\cos C = \frac{a^2 + b^2 - c^2}{2ab}$$

The side being *subtracted* is the one across from the angle you want.

These are just the two cases that the law of sines cannot start. And here nothing is ambiguous. A negative cosine tells you by itself that the angle is wide.

:::example
title: A triangle has sides 7, 9 and 13. Find its biggest angle.

1. The biggest angle is across from the longest side, 13.
   why: So call that side $c$.
   uses: []

2. $\cos C = \dfrac{7^2 + 9^2 - 13^2}{2 \times 7 \times 9} = \dfrac{49 + 81 - 169}{126} = \dfrac{-39}{126} \approx -0.3095$.
   why: The side across from the angle is the one subtracted.
   uses: []

3. $C = \cos^{-1}(-0.3095) \approx 108.0°$.
   why: Arccosine handles wide angles directly.
   uses: [pre-findangle]

4. The biggest angle is **about 108.0°**.
   why: The cosine is negative, so the angle must be more than 90°. It fits.
   uses: [pre-exact]
:::

:::practice
q: Two sides are 10 and 6 with 120° between them. Find the third side.
answer: $100 + 36 - 120 \times \left(-\tfrac{1}{2}\right) = 196$, and $\sqrt{196} =$ **14**.
:::

:::problems
q: Sides 3 and 4 with 90° between them. Find the third side.
answer: The cosine is 0: **5**.

q: Sides 8 and 3 with 60° between them. Find the third side.
answer: $64 + 9 - 48 \times \tfrac{1}{2} = 49$: **7**.

q: Sides 7 and 8 with 120° between them. Find the third side.
answer: $49 + 64 + 56 = 169$: **13**.

q: Sides 12 and 9 with 40° between them. Find the third side.
answer: $144 + 81 - 216\cos 40° \approx 59.5$, so **about 7.7**.

q: Sides 5, 7 and 8. Find the angle across from the 7.
answer: $\dfrac{25 + 64 - 49}{80} = \dfrac{1}{2}$: **60°**.

q: Sides 3, 5 and 7. Find the angle across from the 7.
answer: $\dfrac{9 + 25 - 49}{30} = -\dfrac{1}{2}$: **120°**.

q: Sides 6, 7 and 8. Find the smallest angle.
answer: Across from the 6: $\dfrac{49 + 64 - 36}{112} = 0.6875$, so **about 46.6°**.

q: Two ships leave a port. After an hour one is 20 km away and the other 15 km. The angle between their paths is 70°. How far apart are they?
answer: $400 + 225 - 600\cos 70° \approx 419.8$, so **about 20.5 km**.

q: A triangle has sides 4, 5 and 10. Find its angles.
answer: $4 + 5$ is less than 10, so the sides cannot meet. **There is no such triangle.**

q: A clock has a 10 cm hour hand and a 14 cm minute hand. How far apart are the tips at 4:00?
answer: The angle is 120°: $100 + 196 + 140 = 436$, so **about 20.9 cm**.

q: A triangle has $a^2 + b^2 - c^2 < 0$. Is $C$ sharp or wide?
answer: Its cosine is negative: **wide**, more than 90°.

q: A baseball diamond is a square with sides of 90 feet. The pitcher stands 60.5 feet from home, on the line to second base. How far is the pitcher from first base?
answer: The angle at home is 45°: $90^2 + 60.5^2 - 2 \times 90 \times 60.5 \times \cos 45° \approx 4060$, so **about 63.7 feet**.
:::
