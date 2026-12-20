---
id: pao
title: Person, action and object
prereqs: [group, link]
big: Compress three codes into a scene by taking a different role from each.
recap: Compress three codes into a scene by taking a different role from each. A fixed role for each position makes the scene reversible.
check:
  q: Which part of the scene gives the middle code?
  options: ["Person", "Action", "Object"]
  answer: 1
  why: A fixed role for each position makes the scene reversible.
---

## Give each position a role

Start with three rows for {{pao|PAO}}. Read down a column to see the choices for each role.

| Code | Person | Action | Object |
|---|---|---|---|
| A | Chef | Chops | Carrot |
| B | Pilot | Folds | Map |
| C | Drummer | Strikes | Drum |

For any triple, take the person from the first row, action from the second and object from the third. Keep assignments stable. Expand only after you can decode the small table.

:::example
title: Encode A C B

1. Take the chef from A and strikes from C.
   why: The first two positions choose who acts and what happens.
   uses: [group]

2. Take the map from B. The chef strikes a map.
   why: Each role identifies a different source row.
   uses: [link]
:::

:::practice
q: Encode B A C with the same table.
answer: The pilot chops a drum. Decode pilot as B, chops as A and drum as C.
:::
