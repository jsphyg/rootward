---
id: geo-sss
title: Side-side-side and side-angle-side
prereqs: [geo-congruent]
big: Two triangles are congruent if three sides match, or two sides and the angle between them.
recap: SSS: three pairs of equal sides. SAS: two pairs of equal sides and the equal angle between them. Either one proves two triangles congruent.
check:
  q: In SAS, where must the angle be?
  options: ["Between the two sides", "Opposite the longer side", "Anywhere in the triangle", "Opposite the shorter side"]
  answer: 0
  why: The angle must be formed by the two sides. An angle elsewhere can allow two different triangles.
---

## Three sticks

Bolt three sticks into a triangle. It cannot bend. Three lengths allow only one shape. That is why bridges are built from triangles.

- **SSS:** all three pairs of sides are equal.

## Two sticks and a hinge

Join two sticks and lock the hinge at one angle. The third side is now fixed.

- **SAS:** two pairs of sides and the {{included-angle|included angle}}.

:::widget geo
title: Lock the hinge
view: -5 7 -1 6
s: t | Angle between the sides | 20 | 160 | 5 | 60 | °
pt: A = 0, 0 ; s
pt: B = 6, 0 ; se
pt: C = 4 * cos(t), 4 * sin(t) ; n
poly: A B C
seg: A B
seg: A C
seg: B C ; sec
ang: B A C ; {t:0}°
read: Sides 6 and 4 with {t:0}° between them force the third side to be <b>{dist(B,C):2}</b>.
caption: Once the angle is chosen, there is no freedom left.
:::

SSS and SAS are accepted as postulates. In a proof, remember a shared side: it equals itself (the [[geo-deduct|reflexive property]]).

:::example
title: AB = AD and CB = CD. Prove triangle ABC ≅ triangle ADC.

1. AB = AD and CB = CD. *Given.*
   why: Two of the three side pairs.
   uses: []

2. AC = AC. *Reflexive property.*
   why: The two triangles share this side.
   uses: [geo-deduct]

3. **Triangle ABC ≅ triangle ADC** by SSS.
   why: All three pairs are equal.
   uses: []
:::

:::practice
q: M is the midpoint of both AC and BD, which cross there. Which test gives triangle AMB ≅ triangle CMD?
answer: Two halves of each segment and the vertical angles between them: **SAS**.
:::

:::problems
q: Sides 3, 5, 7 and sides 7, 3, 5. Congruent?
answer: **Yes, by SSS.**

q: Two sides 4 and 6 with 50° between them, in both triangles. Congruent?
answer: **Yes, by SAS.**

q: Two sides and an angle not between them. Is that SAS?
answer: **No.**

q: What reason says AC = AC?
answer: **Reflexive property.**

q: Can four sticks bolted in a square change shape?
answer: **Yes.** A four-sided frame folds. A diagonal brace makes two rigid triangles.

q: AB = DE, BC = EF. What else is needed for SAS?
answer: **Angle B = angle E.**

q: AB = DE, BC = EF. What else is needed for SSS?
answer: **AC = DF.**
:::
