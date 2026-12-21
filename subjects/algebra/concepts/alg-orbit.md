---
id: alg-orbit
title: Kepler’s third law
prereqs: [alg-fracpower, alg-formula, alg-ellipse]
big: For planets around the same star, the square of the period scales with the cube of the orbital size.
recap: For planets around the same star, the square of the period scales with the cube of the orbital size. With planet masses negligible compared with the Sun, use T² = a³ in these units. Take the positive square root because a period measures elapsed time. For different stars the mass factor changes.
check:
  q: A small body orbits the Sun with semimajor axis 25 AU. Estimate its period in years.
  options: ["125 years", "25 years", "15625 years"]
  answer: 0
  why: Use T = a^(3/2). Take the square root of 25 for 5, then cube it. That gives **125 years**.
---

## Unit 14 · Conic sections and synthesis

For a small body orbiting the Sun, measure the long half-axis in Earth–Sun distances and the period in Earth years. The long half-axis is the {{vocab-semimajor-axis|semimajor axis}}. One astronomical unit (AU) is roughly the average Earth–Sun distance. Earth sets both scales to one.

## How it works

{{alg-orbit|Kepler’s third law}} — With planet masses negligible compared with the Sun, use T² = a³ in these units. Take the positive square root because a period measures elapsed time. For different stars the mass {{vocab-factor|factor}} changes.

:::example
title: A small body orbits the Sun with semimajor axis 9 AU. Estimate its period in years.

1. Use T = a^(3/2). Take the square root of 9 for 3, then cube it.
   why: With planet masses negligible compared with the Sun, use T² = a³ in these units. Take the positive square root because a period measures elapsed time. For different stars the mass factor changes.
   uses: [alg-fracpower, alg-formula, alg-ellipse]

2. **27 years**
   why: For planets around the same star, the square of the period scales with the cube of the orbital size.
   uses: []
:::

:::practice
q: A small body orbits the Sun with semimajor axis 16 AU. Estimate its period in years.
answer: Use T = a^(3/2). Take the square root of 16 for 4, then cube it. **64 years**
:::

:::problems
q: A small body orbits the Sun with semimajor axis 4 AU. Estimate its period in years.
answer: Use T = a^(3/2). Take the square root of 4 for 2, then cube it. **8 years**

q: A small body orbits the Sun with semimajor axis 36 AU. Estimate its period in years.
answer: Use T = a^(3/2). Take the square root of 36 for 6, then cube it. **216 years**

q: A small body orbits the Sun with semimajor axis 49 AU. Estimate its period in years.
answer: Use T = a^(3/2). Take the square root of 49 for 7, then cube it. **343 years**

q: A small body orbits the Sun with semimajor axis 64 AU. Estimate its period in years.
answer: Use T = a^(3/2). Take the square root of 64 for 8, then cube it. **512 years**

q: A small body orbits the Sun with semimajor axis 81 AU. Estimate its period in years.
answer: Use T = a^(3/2). Take the square root of 81 for 9, then cube it. **729 years**

q: A small body orbits the Sun with semimajor axis 100 AU. Estimate its period in years.
answer: Use T = a^(3/2). Take the square root of 100 for 10, then cube it. **1000 years**

q: A small body orbits the Sun with semimajor axis 121 AU. Estimate its period in years.
answer: Use T = a^(3/2). Take the square root of 121 for 11, then cube it. **1331 years**

q: A small body orbits the Sun with semimajor axis 144 AU. Estimate its period in years.
answer: Use T = a^(3/2). Take the square root of 144 for 12, then cube it. **1728 years**

q: A small body orbits the Sun with semimajor axis 169 AU. Estimate its period in years.
answer: Use T = a^(3/2). Take the square root of 169 for 13, then cube it. **2197 years**

q: A small body orbits the Sun with semimajor axis 196 AU. Estimate its period in years.
answer: Use T = a^(3/2). Take the square root of 196 for 14, then cube it. **2744 years**

q: A small body orbits the Sun with semimajor axis 225 AU. Estimate its period in years.
answer: Use T = a^(3/2). Take the square root of 225 for 15, then cube it. **3375 years**

q: A small body orbits the Sun with semimajor axis 256 AU. Estimate its period in years.
answer: Use T = a^(3/2). Take the square root of 256 for 16, then cube it. **4096 years**

q: A comet takes 64 years to orbit the Sun. Find its semimajor axis.
answer: Use a = T raised to 2/3. Cube root 64 to get 4, then square it for **16 AU**.
:::
