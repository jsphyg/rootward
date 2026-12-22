---
id: geo-construct
title: Compass and straightedge
prereqs: [geo-bisect]
big: With only a compass and an unmarked straight edge, you can copy and halve lengths and angles exactly.
recap: A compass marks all the points at one distance from a center. Arcs of equal size from both ends of a segment cross on the line that cuts it in half at a right angle.
check:
  q: What does a compass let you keep the same?
  options: ["A slope", "A number of degrees read off a scale", "The area of a shape", "A distance from a center point"]
  answer: 3
  why: The two arms stay a fixed distance apart, so every point you draw is that far from the center. It has no degree scale.
---

## The two tools

- A **compass** draws circles and arcs. It holds one distance.
- A {{straightedge|straightedge}} draws straight lines. It has no numbers on it.

No measuring is allowed. That is the point: the result is exact because of *why* it works, not because you read a ruler well.

## Cut a segment in half

1. Put the compass on $A$. Open it more than half of $AB$. Draw arcs above and below.
2. Keep the same opening. Do the same from $B$.
3. Join the two places where the arcs cross.

:::widget geo
title: Two arcs find the middle
view: -5 5 -3.6 3.6
s: r | Compass opening | 2.2 | 3.6 | 0.2 | 2.8
pt: A = -2, 0 ; w
pt: B = 2, 0 ; e
pt: P = 0, sqrt(r^2 - 4) ; ne
pt: Q = 0, -sqrt(r^2 - 4) ; se
pt: M = 0, 0 ; ne
seg: A B
circle: A r ; dim
circle: B r ; dim
line: P Q ; sec
right: B M P
read: PA = {dist(P,A)} and PB = {dist(P,B)}. AM = {dist(A,M)} and MB = {dist(M,B)}.
caption: Any opening larger than half of AB gives the same middle point.
:::

**Why it works.** Each crossing point is the same distance from $A$ and from $B$. The line through all such points crosses $AB$ at its middle, at a right angle. This is proved in [[geo-perpbis]].

## Cut an angle in half

1. From the vertex, draw an arc that crosses both sides.
2. From each crossing, draw equal arcs that meet inside the angle.
3. Draw a ray from the vertex to where they meet.

:::example
title: Make a 60° angle with only the two tools.

1. Draw a segment AB. Set the compass to its length.
   why: One distance will be used three times.
   uses: []

2. Draw an arc from A and another from B. Call the crossing C.
   why: C is exactly that distance from both ends.
   uses: []

3. Join A to C. **Angle CAB is 60°.**
   why: All three sides are equal, and such a triangle has three equal angles of 60°.
   uses: []
:::

:::practice
q: How can you make a 30° angle with these tools?
answer: Make a 60° angle, then **bisect it**.
:::

:::problems
q: May you read a length off the straightedge?
answer: **No.** It has no marks.

q: How do you copy a segment?
answer: Set the compass to its length, then **mark that distance** on a new line.

q: How can you make a 90° angle?
answer: **Bisect a segment.** The new line meets it at a right angle.

q: How can you make a 45° angle?
answer: Make a right angle and **bisect it**: $90 \div 2 =$ **45°**.

q: In bisecting a segment, why must the opening be more than half the length?
answer: Otherwise the two arcs **never cross**.

q: How can you cut a segment into four equal parts?
answer: **Bisect it, then bisect each half.**
:::
