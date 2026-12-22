---
id: geo-triangle
title: Kinds of triangles
prereqs: [geo-angles]
big: Triangles are sorted two ways: by how many sides match, and by their biggest angle.
recap: Equilateral means three equal sides, isosceles at least two, scalene none. Acute means all angles under 90°, right has one 90° angle, obtuse has one angle over 90°.
check:
  q: A triangle has angles 30°, 40° and 110°. What is it by its angles?
  options: ["Acute", "Right", "Obtuse", "Equilateral"]
  answer: 2
  why: One angle is more than 90°, so it is obtuse. The other two being small does not make it acute.
---

## Three sides, three corners

A triangle is three segments joined end to end. We write $\triangle ABC$.

| By sides | | By angles | |
|---|---|---|---|
| {{scalene|scalene}} | no sides equal | acute | all under 90° |
| {{isosceles|isosceles}} | two or more equal | right | one is 90° |
| {{equilateral|equilateral}} | all three equal | obtuse | one over 90° |

:::widget geo
title: Move the top corner
view: -1 11 -1 7
s: x | Left and right | 0 | 10 | 0.5 | 3
s: y | Height | 2 | 6 | 0.5 | 4
pt: A = 0, 0 ; sw
pt: B = 8, 0 ; se
pt: C = x, y ; n
poly: A B C
seg: A B
seg: B C
seg: C A
ang: C A B ; {angle(C,A,B):0}°
ang: A B C ; {angle(A,B,C):0}°
ang: B C A ; {angle(B,C,A):0}°
read: Sides: AB = {dist(A,B)}, BC = {dist(B,C)}, CA = {dist(C,A)}.
caption: Put the top above the middle to make two sides equal.
:::

An equilateral triangle is also isosceles, since it has at least two equal sides.

:::example
title: A triangle has sides 5, 5 and 8, and its largest angle is about 106°. Name it both ways.

1. Two sides are equal, so it is isosceles.
   why: Sort by sides first.
   uses: []

2. The largest angle is over 90°, so it is **obtuse and isosceles**.
   why: Sort by the biggest angle.
   uses: [geo-angles]
:::

:::practice
q: Sides 3, 4, 5 with a 90° angle. Name it.
answer: **Right and scalene.**
:::

:::problems
q: Sides 7, 7, 7. Name by sides.
answer: **Equilateral.**

q: Sides 4, 6, 9. Name by sides.
answer: **Scalene.**

q: Angles 60°, 70°, 50°. Name by angles.
answer: **Acute.**

q: Angles 90°, 45°, 45°. Name it both ways.
answer: **Right and isosceles.**

q: Can a triangle have two right angles?
answer: **No.** The two sides would be parallel and never meet.

q: An isosceles triangle has perimeter 20 and base 6. Find each equal side.
answer: $(20 - 6) \div 2 =$ **7**.

q: An equilateral triangle has perimeter 27. Find a side.
answer: $27 \div 3 =$ **9**.
:::
