---
id: pre-spin
title: Spinning speed and edge speed
prereqs: [pre-arc]
big: Everything on a spinning wheel turns at the same rate, but points farther out move faster.
recap: Angular speed says how fast an angle grows, in radians per second. Linear speed says how fast a point moves along its circle. They are linked by $v = r\omega$: radius times angular speed. One turn is $2\pi$ radians.
check:
  q: A wheel of radius 0.5 meters spins at 6 radians per second. How fast does a point on its rim move?
  options: ["12 meters per second", "3 meters per second", "6 meters per second", "6.5 meters per second"]
  answer: 1
  why: Each second, the point covers an arc of radius times angle: 0.5 × 6 = 3 meters. 12 comes from dividing by the radius.
---

## The outside horse goes faster

Two children ride a merry-go-round. One is near the middle, 2 meters out. The other is at the edge, 5 meters out. They go around together, once every 10 seconds. Who is moving faster?

They *turn* at the same rate. But the outside child covers a bigger circle in the same 10 seconds.

| child | radius | distance in one turn | speed |
|---|---|---|---|
| inside | 2 m | 12.6 m | 1.26 m per second |
| outside | 5 m | 31.4 m | 3.14 m per second |

*Notice: 2.5 times as far out means 2.5 times as fast.*

So a spinning object has two kinds of speed.

- **{{angular-speed|Angular speed}}**: how fast the angle grows. It is written $\omega$, the Greek letter omega, and measured in radians per second. It is the same for every point.
- **{{linear-speed|Linear speed}}**: how fast a point travels along its circle. It is written $v$. It grows with the distance from the center.

## The link between them

Arc length is $s = r\theta$. In one second the angle grows by $\omega$. So in one second the point travels $r\omega$:

$$v = r\omega$$

**The angular speed must be in radians.** That is because $s = r\theta$ needs radians.

## Turns per minute

Machines are often rated in *revolutions per minute*, or rpm. One revolution is a full turn, $2\pi$ radians. One minute is 60 seconds. So

$$\omega = \text{rpm} \times \frac{2\pi}{60}$$

A washing machine at 1,200 rpm spins at $1200 \times \frac{2\pi}{60} = 40\pi \approx 126$ radians per second.

## Belts and gears

When a belt joins two wheels, the *belt* moves at one linear speed. So both rims move at the same $v$. The small wheel must then spin faster. That is how the gears of a bicycle work.

:::example
title: A car's tires have a radius of 0.32 meters. The car goes 25 meters per second. How fast do the wheels spin, in rpm?

1. The rim moves along the road at the car's speed, so $v = 25$.
   why: The tire rolls without slipping. Each meter of road uses one meter of rim.
   uses: []

2. $\omega = \dfrac{v}{r} = \dfrac{25}{0.32} = 78.125$ radians per second.
   why: Solve $v = r\omega$ for $\omega$.
   uses: [pre-arc]

3. In turns per second: $\dfrac{78.125}{2\pi} \approx 12.43$.
   why: Each turn is $2\pi$ radians.
   uses: []

4. In turns per minute: $12.434 \times 60 \approx 746$. **About 746 rpm.**
   why: There are 60 seconds in a minute.
   uses: []
:::

:::practice
q: A fan makes 90 turns per minute. Its blades are 0.6 meters long. How fast do the tips move?
answer: $\omega = 90 \times \tfrac{2\pi}{60} = 3\pi$ radians per second. $v = 0.6 \times 3\pi = 1.8\pi \approx$ **5.7 meters per second**.
:::

:::problems
q: A point turns through 12 radians in 4 seconds. Find its angular speed.
answer: $12 \div 4 =$ **3 radians per second**.

q: A wheel makes one turn every 2 seconds. Find its angular speed.
answer: $2\pi \div 2 =$ **$\pi$ radians per second**.

q: Radius 3 meters, angular speed 4 radians per second. Find the linear speed.
answer: **12 meters per second**

q: A point 10 cm from the center moves at 50 cm per second. Find the angular speed.
answer: $50 \div 10 =$ **5 radians per second**.

q: Change 30 rpm to radians per second.
answer: $30 \times \tfrac{2\pi}{60} =$ **$\pi$**.

q: Change $10\pi$ radians per second to rpm.
answer: $\dfrac{10\pi}{2\pi} = 5$ turns per second, and $5 \times 60 =$ **300 rpm**.

q: A record turns at 45 rpm. How fast does a point 8 cm from the center move?
answer: $\omega = 1.5\pi$. $v = 8 \times 1.5\pi = 12\pi \approx$ **37.7 cm per second**.

q: The Earth turns once in about 24 hours. Its radius at the equator is about 6,378 km. How fast does a person there move?
answer: $\dfrac{2\pi \times 6378}{24} \approx$ **1,670 km per hour**.

q: A bicycle wheel of radius 0.35 meters turns at 20 radians per second. How fast is the bike going?
answer: $0.35 \times 20 =$ **7 meters per second**.

q: A belt joins a wheel of radius 12 cm to one of radius 4 cm. The big one turns at 100 rpm. How fast does the small one turn?
answer: The rims move equally fast, and the small one has a third of the radius. It turns 3 times as fast: **300 rpm**.

q: Two people stand on a spinning platform, one 1 meter from the center and one 4 meters. Compare their angular speeds and their linear speeds.
answer: **The angular speeds are equal. The outside person's linear speed is 4 times as big.**

q: A Ferris wheel has a radius of 25 meters and takes 5 minutes to go around once. How fast do the riders move, in meters per second?
answer: $\dfrac{2\pi \times 25}{300} \approx$ **0.52 meters per second**.
:::
